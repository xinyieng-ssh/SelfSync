import "bootstrap/dist/css/bootstrap.min.css";

export default function Landing() {
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        height: "100vh",
        width: "100vw",
        background: "linear-gradient(135deg, #c7e2ff, #d7c9f7)", // same gradient style
      }}
    >
      <div
        className="shadow-lg p-5 text-center"
        style={{
          backgroundColor: "white",
          borderRadius: "1.5rem",
          maxWidth: "420px",
          width: "100%",
        }}
      >
        <div
          className="d-flex justify-content-center align-items-center mb-3"
          style={{
            width: "70px",
            height: "70px",
            background: "linear-gradient(135deg, #4a90e2, #3549b0)",
            borderRadius: "50%",
            margin: "0 auto",
          }}
        >
          <i className="bi bi-book text-white fs-2"></i>
        </div>

        <h2 className="fw-bold text-primary mb-3">Library Management</h2>

        <p className="text-muted mb-4">
          Manage books, track borrowings, and handle users efficiently.
          <br />
          Login or register to get started.
        </p>

        <div className="d-flex flex-column gap-3">
          <a
            href="/login"
            className="btn fw-semibold"
            style={{
              background: "linear-gradient(135deg, #4a90e2, #3549b0)",
              color: "white",
              borderRadius: "2rem",
              padding: "0.75rem",
            }}
          >
            Login
          </a>
          <a
            href="/register"
            className="btn btn-outline-primary fw-semibold"
            style={{
              borderRadius: "2rem",
              padding: "0.75rem",
            }}
          >
            Register
          </a>
        </div>

        <footer className="mt-4 text-muted small">
          <i className="bi bi-journal-bookmark me-1"></i>
          Empowering Readers, One Page at a Time
        </footer>
      </div>
    </div>
  );
}
