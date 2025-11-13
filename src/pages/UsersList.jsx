import { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  const token = localStorage.getItem("token");

  const fetchUsers = async (pageNum = 1) => {
    try {
      setLoading(true);
      const res = await axios.get(
        `http://127.0.0.1:8000/api/users?page=${pageNum}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.data.data) {
        setUsers(res.data.data);
        if (res.data.meta) setLastPage(res.data.meta.last_page);
      } else {
        setUsers(res.data);
      }

      setError(null);
    } catch (err) {
      console.error(err);
      setError("Failed to load users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(page);
  }, [page]);

  const handleNext = () => {
    if (page < lastPage) setPage(page + 1);
  };

  const handlePrev = () => {
    if (page > 1) setPage(page - 1);
  };

  return (
    <div
      className="container-fluid py-4 px-4"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(120deg, #e3f2fd 0%, #ffffff 40%, #e0f7fa 100%)",
      }}
    >
      {/* Header */}
      <div
        className="p-4 mb-4 rounded shadow-sm text-white"
        style={{
          background: "linear-gradient(135deg, #42a5f5, #478ed1)",
          borderRadius: "15px",
        }}
      >
        <div className="d-flex justify-content-between align-items-center">
          <h2 className="fw-bold mb-0">👥 Users Management</h2>
          <p className="mb-0 small opacity-75">
            Manage and view registered users
          </p>
        </div>
      </div>

      {/* Loading & Error States */}
      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-3 text-dark fw-semibold">Loading users...</p>
        </div>
      )}

      {error && (
        <div
          className="alert text-center fw-semibold"
          style={{
            background: "rgba(255, 82, 82, 0.9)",
            color: "white",
            borderRadius: "10px",
          }}
        >
          {error}
        </div>
      )}

      {/* Table Section */}
      {!loading && users.length > 0 && (
        <div
          className="bg-white shadow-sm p-3 rounded"
          style={{
            borderRadius: "15px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          }}
        >
          <div
            className="table-responsive"
            style={{
              maxHeight: "60vh",
              overflowY: "auto",
              borderRadius: "10px",
            }}
          >
            <table className="table table-hover align-middle mb-0">
              <thead
                style={{
                  background: "linear-gradient(135deg, #42a5f5, #00bcd4)",
                  color: "white",
                  position: "sticky",
                  top: 0,
                  zIndex: 2,
                }}
              >
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role(s)</th>
                  <th>Created At</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id} style={{ verticalAlign: "middle" }}>
                    <td className="fw-semibold text-secondary">{u.id}</td>
                    <td className="fw-semibold">{u.name}</td>
                    <td className="text-muted">{u.email}</td>
                    <td>
                      {u.roles && u.roles.length > 0 ? (
                        u.roles.map((r, index) => (
                          <span
                            key={index}
                            className="badge bg-info text-dark me-1"
                          >
                            {r.name}
                          </span>
                        ))
                      ) : (
                        <span className="text-muted">—</span>
                      )}
                    </td>
                    <td>
                      {u.created_at
                        ? new Date(u.created_at).toLocaleDateString()
                        : "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* No Data */}
      {!loading && users.length === 0 && !error && (
        <div
          className="text-center p-5 rounded text-dark fw-semibold"
          style={{
            background: "rgba(255,255,255,0.7)",
            borderRadius: "15px",
          }}
        >
          No users found.
        </div>
      )}

      {/* Pagination */}
      {!loading && (
        <div
          className="d-flex justify-content-center align-items-center gap-3 mt-4 py-3 rounded shadow-sm"
          style={{
            background: "rgba(255,255,255,0.9)",
            border: "1px solid rgba(0,0,0,0.05)",
            borderRadius: "15px",
          }}
        >
          <button
            className="btn btn-outline-primary btn-sm px-4 fw-semibold"
            disabled={page === 1}
            onClick={handlePrev}
          >
            ‹ Prev
          </button>
          <span className="fw-semibold text-dark">
            Page <strong>{page}</strong> of {lastPage}
          </span>
          <button
            className="btn btn-outline-primary btn-sm px-4 fw-semibold"
            disabled={page === lastPage}
            onClick={handleNext}
          >
            Next ›
          </button>
        </div>
      )}

      {/* Motivational & Info Section */}
      <div className="row mt-5 g-4">
        <div className="col-md-8">
          <div
            className="p-4 rounded shadow-sm"
            style={{
              background:
                "linear-gradient(135deg, #90caf9, #e3f2fd, #b3e5fc)",
              borderLeft: "5px solid #1e88e5",
            }}
          >
            <h5 className="fw-bold text-primary mb-3">🌟 Today's Inspiration</h5>
            <p className="fs-5 fst-italic text-dark mb-0">
              “The only thing that you absolutely have to know, is the location of the library.”
            </p>
            <p className="text-muted text-end mb-0">– Albert Einstein</p>
          </div>
        </div>

        <div className="col-md-4">
          <div
            className="p-4 rounded shadow-sm"
            style={{
              background:
                "linear-gradient(135deg, #fff8e1, #ffecb3, #ffe082)",
              borderLeft: "5px solid #fbc02d",
            }}
          >
            <h5 className="fw-bold text-warning mb-3">📢 Library Updates</h5>
            <ul className="list-unstyled mb-0 text-dark">
              <li>🧾 Admins can now assign multiple roles.</li>
              <li>📚 Weekly user reports now available.</li>
              <li>🚀 New staff accounts added this week!</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
