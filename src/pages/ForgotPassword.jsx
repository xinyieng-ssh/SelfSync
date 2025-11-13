import { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      // Get CSRF cookie (Laravel Sanctum)
      await axios.get("http://127.0.0.1:8000/sanctum/csrf-cookie");

      // Send forgot password request
      const res = await axios.post("http://127.0.0.1:8000/api/forgot-password", { email });
      setMessage(res.data.message || "Password reset link sent!");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        width: "100vw",
        margin: 0,
        padding: 0,
        background: "linear-gradient(135deg, #a3d8f4, #d6b8ff)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        overflow: "hidden",
      }}
    >
      <div
        className="card text-center shadow-lg border-0"
        style={{
          width: "400px",
          maxWidth: "90%",
          borderRadius: "20px",
          padding: "40px 30px",
          backgroundColor: "white",
        }}
      >
        {/* Icon */}
        <div className="mb-3">
          <div
            style={{
              backgroundColor: "#007bff",
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              margin: "0 auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <i className="bi bi-envelope-fill text-white" style={{ fontSize: "28px" }}></i>
          </div>
          <h4 className="fw-bold text-primary mt-3">Forgot Password</h4>
        </div>

        <p className="text-muted mb-4">
          Enter your email address to receive a password reset link.
        </p>

        {error && <div className="alert alert-danger py-2">{error}</div>}
        {message && <div className="alert alert-success py-2">{message}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <input
              type="email"
              className="form-control rounded-pill"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                padding: "12px 15px",
                border: "1px solid #ddd",
              }}
            />
          </div>

          <button
            type="submit"
            className="btn w-100 rounded-pill fw-semibold text-white"
            style={{
              background: "linear-gradient(90deg, #00c6ff, #007bff)",
              padding: "12px",
            }}
          >
            Send Reset Link
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="mb-0">
            Remembered your password?{" "}
            <a href="/login" className="text-primary fw-semibold text-decoration-none">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
