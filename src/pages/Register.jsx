import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [yearLevel, setYearLevel] = useState("");
  const [gender, setGender] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  axios.defaults.withCredentials = true;

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axios.get("http://127.0.0.1:8000/sanctum/csrf-cookie");
      await axios.post("http://127.0.0.1:8000/api/register", {
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
      });
      alert("Registration successful!");
      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Registration failed. Please check your inputs."
      );
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        height: "100vh",
        width: "100vw",
        background: "linear-gradient(135deg, #8EC5FC 0%, #E0C3FC 100%)",
        backgroundAttachment: "fixed",
      }}
    >
      <div
        className="shadow-lg"
        style={{
          width: "380px",
          borderRadius: "20px",
          padding: "2.5rem 2rem",
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          backdropFilter: "blur(10px)",
        }}
      >
        {/* Icon */}
        <div className="text-center mb-3">
          <div
            style={{
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              backgroundColor: "#007bff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto",
            }}
          >
            <i className="bi bi-person-plus text-white fs-3"></i>
          </div>
        </div>

        {/* Title */}
        <h4 className="text-center fw-bold mb-4 text-primary">
          Create Account
        </h4>

        {error && (
          <div className="alert alert-danger text-center py-2">{error}</div>
        )}

        <form onSubmit={handleRegister}>
          <input
            type="text"
            className="form-control mb-3 rounded-pill"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            className="form-control mb-3 rounded-pill"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            className="form-control mb-3 rounded-pill"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <input
            type="password"
            className="form-control mb-3 rounded-pill"
            placeholder="Confirm Password"
            value={passwordConfirmation}
            onChange={(e) => setPasswordConfirmation(e.target.value)}
            required
          />

          <select
            className="form-control mb-3 rounded-pill"
            value={yearLevel}
            onChange={(e) => setYearLevel(e.target.value)}
          >
            <option value="">Select Year Level</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
          </select>

          <select
            className="form-control mb-4 rounded-pill"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          <button
            type="submit"
            className="btn btn-primary w-100 rounded-pill fw-semibold"
            style={{
              padding: "10px 0",
              fontSize: "1rem",
              background: "linear-gradient(90deg, #00C6FB, #005BEA)",
              border: "none",
            }}
          >
            Register
          </button>
        </form>

        <p
          className="text-center text-muted mt-3 mb-0"
          style={{ fontSize: "0.9rem" }}
        >
          Already have an account?{" "}
          <a
            href="/login"
            className="text-decoration-none fw-semibold"
            style={{ color: "#005BEA" }}
          >
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
