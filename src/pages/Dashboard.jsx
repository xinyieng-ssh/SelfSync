import React, { useEffect, useState } from "react";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { House, Book, ClipboardList, Users, LogOut, Info } from "lucide-react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    totalBooks: 0,
    borrowers: 0,
    borrowedBooks: 0,
    totalUsers: 0,
  });

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const fetchStats = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/dashboard-stats", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStats(res.data);
    } catch (err) {
      console.error("Failed to load dashboard stats:", err);
    }
  };

  useEffect(() => {
    if (location.pathname === "/dashboard") fetchStats();
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const isMainDashboard = location.pathname === "/dashboard";

  return (
    <div
      className="d-flex"
      style={{
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
        background: "linear-gradient(135deg, #1a73e8, #00bcd4)",
      }}
    >
      {/* Sidebar */}
      <div
        className="d-flex flex-column text-white p-3"
        style={{
          width: "250px",
          background: "rgba(0,0,0,0.3)",
          backdropFilter: "blur(10px)",
          borderRight: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <h4 className="fw-bold mb-4 text-center">📚 ShelfSync</h4>

        <ul className="nav nav-pills flex-column mb-auto">
          <li className="nav-item mb-2">
            <Link to="/dashboard" className="nav-link text-white">
              <House size={18} className="me-2" /> Home
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="/dashboard/books" className="nav-link text-white">
              <Book size={18} className="me-2" /> Books
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="/dashboard/borrowings" className="nav-link text-white">
              <ClipboardList size={18} className="me-2" /> Borrowings
            </Link>
          </li>
          {user?.role === "admin" && (
            <li className="nav-item mb-2">
              <Link to="/dashboard/users" className="nav-link text-white">
                <Users size={18} className="me-2" /> Users
              </Link>
            </li>
          )}
        </ul>

        <div className="mt-auto">
          <button
            onClick={handleLogout}
            className="btn btn-danger w-100 d-flex align-items-center justify-content-center"
          >
            <LogOut size={18} className="me-2" /> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div
        className="flex-grow-1"
        style={{
          background:
            "linear-gradient(120deg, #e3f2fd 0%, #ffffff 40%, #e0f7fa 100%)",
          overflowY: "auto",
        }}
      >
        <div className="container-fluid py-4 px-5">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold text-primary mb-0">
              {isMainDashboard ? "📊 Dashboard Overview" : "Library System"}
            </h2>
            <p className="text-muted mb-0">
              Welcome back{" "}
              {user ? <strong className="text-dark">{user.name}</strong> : ""}
            </p>
          </div>

          <div
            className="p-4 rounded"
            style={{
              minHeight: "80vh",
              backgroundColor: "rgba(255,255,255,0.9)",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
            }}
          >
            {isMainDashboard ? (
              <div className="container-fluid">
                <div className="row g-4">
                  {/* Total Books */}
                  <div className="col-md-3">
                    <div
                      className="card text-center border-0 shadow-sm text-white"
                      style={{
                        background: "linear-gradient(135deg, #42a5f5, #478ed1)",
                        borderRadius: "15px",
                      }}
                    >
                      <div className="card-body">
                        <h6 className="fw-bold mb-2">📘 Total Books</h6>
                        <h2 className="fw-bold">{stats.totalBooks}</h2>
                        <p className="small mb-0 opacity-75">
                          +27% vs previous year
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Borrowers */}
                  <div className="col-md-3">
                    <div
                      className="card text-center border-0 shadow-sm text-white"
                      style={{
                        background: "linear-gradient(135deg, #26c6da, #00acc1)",
                        borderRadius: "15px",
                      }}
                    >
                      <div className="card-body">
                        <h6 className="fw-bold mb-2">🙋 Borrowers</h6>
                        <h2 className="fw-bold">{stats.borrowers}</h2>
                        <p className="small mb-0 opacity-75">
                          +15% new members
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Borrowed Books */}
                  <div className="col-md-3">
                    <div
                      className="card text-center border-0 shadow-sm text-white"
                      style={{
                        background: "linear-gradient(135deg, #fbc02d, #fdd835)",
                        borderRadius: "15px",
                      }}
                    >
                      <div className="card-body">
                        <h6 className="fw-bold mb-2">📖 Borrowed Books</h6>
                        <h2 className="fw-bold">{stats.borrowedBooks}</h2>
                        <p className="small mb-0 opacity-75">
                          Active borrow records
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Users */}
                  <div className="col-md-3">
                    <div
                      className="card text-center border-0 shadow-sm text-white"
                      style={{
                        background: "linear-gradient(135deg, #ef5350, #e53935)",
                        borderRadius: "15px",
                      }}
                    >
                      <div className="card-body">
                        <h6 className="fw-bold mb-2">👥 Users</h6>
                        <h2 className="fw-bold">{stats.totalUsers}</h2>
                        <p className="small mb-0 opacity-75">
                          Registered accounts
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Motivational / Info Section */}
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
                      <h5 className="fw-bold text-primary mb-3">
                        🌟 Today's Inspiration
                      </h5>
                      <p className="fs-5 fst-italic text-dark mb-0">
                        “A room without books is like a body without a soul.”
                      </p>
                      <p className="text-muted text-end mb-0">– Marcus Tullius Cicero</p>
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
                      <h5 className="fw-bold text-warning mb-3">
                        📢 Library Announcements
                      </h5>
                      <ul className="list-unstyled mb-0 text-dark">
                        <li>📚 New books arriving next week!</li>
                        <li>💡 Library closed on Nov 15 for maintenance.</li>
                        <li>🕒 Extended hours during exam week.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Outlet />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
