import { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

export default function BorrowingsList() {
  const [borrowings, setBorrowings] = useState([]);
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  // Fetch only current student's borrowings, others see all
  const fetchBorrowings = async (pageNum = 1) => {
    try {
      setLoading(true);

      let url = `http://127.0.0.1:8000/api/borrowings?page=${pageNum}`;
      if (user?.role?.toLowerCase() === "student") {
        url += `&user_id=${user.id}`;
      }

      const res = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setBorrowings(res.data.data || res.data);
      if (res.data.meta) setLastPage(res.data.meta.last_page);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Failed to load borrowings.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch available books
  const fetchBooks = async () => {
    try {
      const res = await axios.get(
        "http://127.0.0.1:8000/api/books?per_page=1000",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const available = res.data.data
        ? res.data.data.filter((b) => b.quantity > 0)
        : res.data.filter((b) => b.quantity > 0);
      setBooks(available);
    } catch (err) {
      console.error("Failed to load books", err);
    }
  };

  // Borrow book handler
  const handleBorrow = async (e) => {
    e.preventDefault();
    if (!selectedBook) return;

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/borrowings",
        { book_id: selectedBook },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage(res.data.message || "Book borrowed successfully!");
      setSelectedBook("");
      setShowModal(false);
      fetchBorrowings(page);
      fetchBooks();
    } catch (err) {
      console.error(err);
      setMessage(
        err.response?.data?.message || "Failed to borrow book. Try again."
      );
    }
  };

  // Return book handler
  const handleReturn = async (borrowingId) => {
    if (!window.confirm("Are you sure you want to return this book?")) return;

    try {
      const res = await axios.put(
        `http://127.0.0.1:8000/api/borrowings/${borrowingId}/return`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage(res.data.message || "Book returned successfully!");
      fetchBorrowings(page);
      fetchBooks();
    } catch (err) {
      console.error(err);
      setMessage(
        err.response?.data?.message || "Failed to return the book. Try again."
      );
    }
  };

  // Auto dismiss alert after 4 seconds
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 4000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  useEffect(() => {
    fetchBorrowings(page);
    fetchBooks();
  }, [page]);

  const handleNext = () => page < lastPage && setPage(page + 1);
  const handlePrev = () => page > 1 && setPage(page - 1);

  const isStudent = user?.role?.toLowerCase() === "student";
  const isAdminOrLibrarian = ["admin", "librarian"].includes(
    user?.role?.toLowerCase()
  );

  return (
    <div className="container-fluid py-3" style={{ minHeight: "100vh" }}>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-primary mb-0">Borrowings Management</h2>
        {(isStudent || isAdminOrLibrarian) && (
          <button
            className="btn btn-primary btn-sm"
            onClick={() => setShowModal(true)}
          >
            + Borrow a Book
          </button>
        )}
      </div>

      {/* Auto-Dismiss Alert */}
      {message && (
        <div className="alert alert-info text-center" role="alert">
          {message}
        </div>
      )}

      {/* Loading & Error */}
      {loading && (
        <div className="text-center py-3">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-2">Loading borrowings...</p>
        </div>
      )}
      {error && (
        <div className="alert alert-danger text-center" role="alert">
          {error}
        </div>
      )}

      {/* Borrowings Table */}
      {!loading && borrowings.length > 0 && (
        <div
          className="table-responsive"
          style={{
            maxHeight: "65vh",
            overflowY: "auto",
            border: "1px solid #dee2e6",
            borderRadius: "8px",
          }}
        >
          <table className="table table-bordered table-striped align-middle">
            <thead className="table-primary sticky-top">
              <tr>
                <th>ID</th>
                <th>Student</th>
                <th>Book</th>
                <th>Borrowed At</th>
                <th>Due At</th>
                <th>Returned At</th>
                <th>Status</th>
                {(isStudent || isAdminOrLibrarian) && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {borrowings.map((b) => (
                <tr key={b.id}>
                  <td>{b.id}</td>
                  <td>{b.user?.name || "N/A"}</td>
                  <td>{b.book?.title || "N/A"}</td>
                  <td>{b.borrowed_at || "-"}</td>
                  <td>{b.due_at || "-"}</td>
                  <td>{b.returned_at || "-"}</td>
                  <td>
                    <span
                      className={`badge ${
                        b.status === "returned"
                          ? "bg-success"
                          : b.status === "overdue"
                          ? "bg-danger"
                          : "bg-warning text-dark"
                      }`}
                    >
                      {b.status || "pending"}
                    </span>
                  </td>

                  {/* Return Button (admin, librarian, or student) */}
                  {(isStudent || isAdminOrLibrarian) && (
                    <td>
                      {b.status !== "returned" ? (
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => handleReturn(b.id)}
                        >
                          Return
                        </button>
                      ) : (
                        <span className="text-muted">Returned</span>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && borrowings.length === 0 && !error && (
        <div className="text-center py-4 text-muted">No borrowings found.</div>
      )}

      {/* Pagination */}
      {!loading && (
        <div className="d-flex justify-content-center align-items-center gap-2 mt-4">
          <button
            className="btn btn-outline-primary btn-sm px-3"
            disabled={page === 1}
            onClick={handlePrev}
          >
            ‹ Prev
          </button>
          <span>
            Page <strong>{page}</strong> of {lastPage}
          </span>
          <button
            className="btn btn-outline-primary btn-sm px-3"
            disabled={page === lastPage}
            onClick={handleNext}
          >
            Next ›
          </button>
        </div>
      )}

      {/* Borrow Book Modal */}
      {showModal && (
        <div
          className="modal fade show"
          style={{
            display: "block",
            backgroundColor: "rgba(0,0,0,0.5)",
          }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <form onSubmit={handleBorrow}>
                <div className="modal-header">
                  <h5 className="modal-title">Borrow a Book</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowModal(false)}
                  ></button>
                </div>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Select Book</label>
                    <select
                      className="form-select"
                      value={selectedBook}
                      onChange={(e) => setSelectedBook(e.target.value)}
                      required
                    >
                      <option value="">-- Select Book --</option>
                      {books.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.title} ({b.quantity} available)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Borrow
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
