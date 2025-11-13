import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axios.get("http://127.0.0.1:8000/sanctum/csrf-cookie", {
        withCredentials: true,
      });

      const res = await axios.post(
        "http://127.0.0.1:8000/api/login",
        { email, password },
        { withCredentials: true }
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Invalid email or password");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        height: "100vh",
        width: "100vw",
        background: "linear-gradient(135deg, #b3e5fc, #d1c4e9)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
      }}
    >
      {/* Optional soft overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(255, 255, 255, 0.2)",
          backdropFilter: "blur(8px)",
        }}
      ></div>

      {/* Login Card */}
      <div
        className="card p-4 shadow-lg border-0 text-center"
        style={{
          width: "380px",
          borderRadius: "20px",
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          zIndex: 2,
        }}
      >
        <div className="text-center mb-3">
          <div
            style={{
              width: "60px",
              height: "60px",
              background: "linear-gradient(135deg, #2196f3, #3f51b5)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 10px",
              boxShadow: "0 4px 10px rgba(63,81,181,0.3)",
            }}
          >
            <i
              className="bi bi-book-half text-white"
              style={{ fontSize: "30px" }}
            ></i>
          </div>
          <h4
            className="fw-bold"
            style={{
              color: "#3f51b5",
              textShadow: "0 1px 3px rgba(63,81,181,0.2)",
            }}
          >
            Library Login
          </h4>
        </div>

        {error && (
          <div className="alert alert-danger text-center py-2">{error}</div>
        )}

        <form onSubmit={handleLogin}>
          <div className="mb-3 text-start">
            <input
              type="email"
              className="form-control rounded-pill py-2"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                border: "1px solid #c5cae9",
                backgroundColor: "#ffffff",
              }}
            />
          </div>

          <div className="mb-3 text-start">
            <input
              type="password"
              className="form-control rounded-pill py-2"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                border: "1px solid #c5cae9",
                backgroundColor: "#ffffff",
              }}
            />
          </div>

          {/* Forgot Password */}
          <div className="text-center mb-3">
            <a
              href="/forgot-password"
              className="text-decoration-none small fw-semibold"
              style={{ color: "#3f51b5" }}
            >
              Forgot Password?
            </a>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="btn w-100 text-white fw-semibold py-2 rounded-pill"
            style={{
              background: "linear-gradient(135deg, #2196f3, #3f51b5)",
              border: "none",
              fontSize: "16px",
              transition: "0.3s",
            }}
            onMouseOver={(e) =>
              (e.target.style.background = "linear-gradient(135deg, #1976d2, #283593)")
            }
            onMouseOut={(e) =>
              (e.target.style.background = "linear-gradient(135deg, #2196f3, #3f51b5)")
            }
          >
            Login
          </button>
        </form>

        {/* Register Link */}
        <div className="text-center mt-3">
          <p className="text-muted mb-0 small">
            Don’t have an account?{" "}
            <a href="/register" className="fw-semibold" style={{ color: "#3f51b5" }}>
              Register
            </a>
          </p>
        </div>

        {/* Tagline */}
        <div
          className="mt-4 text-muted small"
          style={{ fontStyle: "italic", opacity: 0.7 }}
        >
          <i className="bi bi-journal-bookmark"></i> Empowering Readers, One Page at a Time
        </div>
      </div>
    </div>
  );
}
