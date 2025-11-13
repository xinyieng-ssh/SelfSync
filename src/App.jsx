import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx"; // 👈 added
import Dashboard from "./pages/Dashboard.jsx";
import BooksList from "./pages/BooksList.jsx";
import BorrowingsList from "./pages/BorrowingsList.jsx";
import UsersList from "./pages/UsersList.jsx";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} /> {/* 👈 added */}

        {/* Dashboard Layout (with sidebar always visible) */}
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="books" element={<BooksList />} />
          <Route path="borrowings" element={<BorrowingsList />} />
          <Route path="users" element={<UsersList />} />
        </Route>
      </Routes>
    </Router>
  );
}
