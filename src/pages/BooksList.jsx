import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { Modal } from "bootstrap";

export default function BooksList() {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [user, setUser] = useState(null); 

  const token = localStorage.getItem("token");

  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    quantity: "",
    isbn: "",
    description: "",
    publisher: "",
    published_year: "",
  });

  const [editBook, setEditBook] = useState({
    id: null,
    title: "",
    author: "",
    quantity: "",
    isbn: "",
    description: "",
    publisher: "",
    published_year: "",
  });

  const [deleteBookId, setDeleteBookId] = useState(null);

  // Load user info from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  useEffect(() => {
    fetchBooks(1);
  }, [search]);

  const fetchBooks = async (page = 1) => {
    try {
      const response = await axios.get(
        `http://127.0.0.1:8000/api/books?page=${page}&per_page=10&search=${search}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setBooks(response.data.data || []);
      setCurrentPage(response.data.current_page);
      setLastPage(response.data.last_page);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to load books. Please check if you're logged in.");
    }
  };

  // Add Book
  const handleAddBook = async (e) => {
    e.preventDefault();
    try {
      const bookData = {
        ...newBook,
        quantity: parseInt(newBook.quantity, 10) || 1,
        published_year:
          newBook.published_year === ""
            ? null
            : parseInt(newBook.published_year),
      };

      await axios.post("http://127.0.0.1:8000/api/books", bookData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const modal = Modal.getInstance(document.getElementById("addBookModal"));
      modal.hide();
      cleanupModal();

      setNewBook({
        title: "",
        author: "",
        quantity: "",
        isbn: "",
        description: "",
        publisher: "",
        published_year: "",
      });

      fetchBooks(currentPage);
    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.message ||
          "Failed to add book. Please check inputs or permissions."
      );
    }
  };

  // Edit Book Modal
  const openEditModal = (book) => {
    setEditBook({ ...book });
    new Modal(document.getElementById("editBookModal")).show();
  };

  // Update Book
  const handleEditBook = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://127.0.0.1:8000/api/books/${editBook.id}`,
        {
          ...editBook,
          quantity: parseInt(editBook.quantity, 10),
          published_year:
            editBook.published_year === ""
              ? null
              : parseInt(editBook.published_year),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      Modal.getInstance(document.getElementById("editBookModal")).hide();
      cleanupModal();
      fetchBooks(currentPage);
    } catch (err) {
      console.error(err);
      alert("Failed to update book. Please check your permissions.");
    }
  };

  // Delete Confirmation
  const openDeleteModal = (id) => {
    setDeleteBookId(id);
    new Modal(document.getElementById("deleteConfirmModal")).show();
  };

  const confirmDeleteBook = async () => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/books/${deleteBookId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      Modal.getInstance(document.getElementById("deleteConfirmModal")).hide();
      setDeleteBookId(null);
      setSuccessMessage("Book deleted successfully!");
      fetchBooks(currentPage);
      setTimeout(() => setSuccessMessage(""), 2000);
    } catch (err) {
      console.error(err);
      alert("Failed to delete book. Please check your permissions.");
    }
  };

  // Cleanup modals
  const cleanupModal = () => {
    document.querySelectorAll(".modal-backdrop").forEach((el) => el.remove());
    document.body.classList.remove("modal-open");
    document.body.style.overflow = "";
  };

  // Determine if user is student
  const isStudent =
    user && user.role && user.role.toLowerCase() === "student";

  return (
    <div className="container-fluid py-3" style={{ minHeight: "100vh" }}>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-primary mb-0">Books Management</h2>
        {!isStudent && ( // Hide Add button for students
          <button
            className="btn btn-primary"
            data-bs-toggle="modal"
            data-bs-target="#addBookModal"
          >
            + Add Book
          </button>
        )}
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="alert alert-success text-center py-2">
          {successMessage}
        </div>
      )}

      {/* Search Bar */}
      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search books..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && fetchBooks(1)}
        />
      </div>

      {/* Books Table */}
      <div
        className="table-responsive"
        style={{
          maxHeight: "60vh",
          overflowY: "auto",
          overflowX: "auto",
          border: "1px solid #dee2e6",
          borderRadius: "8px",
        }}
      >
        <table className="table table-bordered table-striped align-middle">
          <thead className="table-primary">
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Quantity</th>
              <th>ISBN</th>
              <th>Publisher</th>
              <th>Published Year</th>
              {!isStudent && <th style={{ width: "150px" }}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {error ? (
              <tr>
                <td colSpan="7" className="text-danger text-center">
                  {error}
                </td>
              </tr>
            ) : books.length > 0 ? (
              books.map((book) => (
                <tr key={book.id}>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.quantity}</td>
                  <td>{book.isbn || "-"}</td>
                  <td>{book.publisher || "-"}</td>
                  <td>{book.published_year || "-"}</td>
                  {!isStudent && (
                    <td>
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => openEditModal(book)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => openDeleteModal(book.id)}
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center">
                  No books found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div
        className="d-flex justify-content-center align-items-center gap-2 position-sticky bottom-0 bg-white py-3"
        style={{
          zIndex: 10,
          borderTop: "1px solid #dee2e6",
        }}
      >
        <button
          className="btn btn-outline-primary btn-sm px-3"
          disabled={currentPage === 1}
          onClick={() => fetchBooks(currentPage - 1)}
        >
          ‹ Prev
        </button>
        <span className="mx-2">
          Page <strong>{currentPage}</strong> of {lastPage}
        </span>
        <button
          className="btn btn-outline-primary btn-sm px-3"
          disabled={currentPage === lastPage}
          onClick={() => fetchBooks(currentPage + 1)}
        >
          Next ›
        </button>
      </div>

      {/* Add/Edit/Delete Modals */}
      {!isStudent && (
        <>
          <ModalForm
            id="addBookModal"
            title="Add New Book"
            book={newBook}
            setBook={setNewBook}
            onSubmit={handleAddBook}
            actionText="Save Book"
            color="primary"
          />

          <ModalForm
            id="editBookModal"
            title="Edit Book"
            book={editBook}
            setBook={setEditBook}
            onSubmit={handleEditBook}
            actionText="Update Book"
            color="warning"
          />

          <div className="modal fade" id="deleteConfirmModal" tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow">
                <div className="modal-header bg-danger text-white">
                  <h5 className="modal-title">Confirm Delete</h5>
                  <button
                    type="button"
                    className="btn-close btn-close-white"
                    data-bs-dismiss="modal"
                  ></button>
                </div>
                <div className="modal-body text-center">
                  <p>
                    Are you sure you want to delete this book? This cannot be
                    undone.
                  </p>
                </div>
                <div className="modal-footer justify-content-center">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    data-bs-dismiss="modal"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={confirmDeleteBook}
                  >
                    Yes, Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* Reusable Add/Edit Modal Component */
function ModalForm({ id, title, book, setBook, onSubmit, actionText, color }) {
  return (
    <div className="modal fade" id={id} tabIndex="-1" aria-hidden="true">
      <div className="modal-dialog modal-lg">
        <div className="modal-content border-0 shadow-sm">
          <div className={`modal-header bg-${color} text-white`}>
            <h5 className="modal-title">{title}</h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              data-bs-dismiss="modal"
            ></button>
          </div>

          <form onSubmit={onSubmit}>
            <div className="modal-body">
              <div className="row g-3">
                <InputField
                  label="Title"
                  value={book.title}
                  required
                  onChange={(v) => setBook({ ...book, title: v })}
                />
                <InputField
                  label="Author"
                  value={book.author}
                  required
                  onChange={(v) => setBook({ ...book, author: v })}
                />
                <InputField
                  label="Quantity"
                  type="number"
                  min="1"
                  value={book.quantity}
                  required
                  onChange={(v) => setBook({ ...book, quantity: v })}
                />
                <InputField
                  label="ISBN"
                  value={book.isbn || ""}
                  onChange={(v) => setBook({ ...book, isbn: v })}
                />
                <InputField
                  label="Publisher"
                  value={book.publisher || ""}
                  onChange={(v) => setBook({ ...book, publisher: v })}
                />
                <InputField
                  label="Published Year"
                  type="number"
                  value={book.published_year || ""}
                  onChange={(v) => setBook({ ...book, published_year: v })}
                />
                <div className="col-12">
                  <label className="form-label fw-bold">Description</label>
                  <textarea
                    className="form-control"
                    value={book.description || ""}
                    onChange={(e) =>
                      setBook({ ...book, description: e.target.value })
                    }
                    rows="3"
                  ></textarea>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>
              <button type="submit" className={`btn btn-${color}`}>
                {actionText}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function InputField({ label, value, onChange, type = "text", ...rest }) {
  return (
    <div className="col-md-6">
      <label className="form-label fw-bold">{label}</label>
      <input
        type={type}
        className="form-control"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        {...rest}
      />
    </div>
  );
}
