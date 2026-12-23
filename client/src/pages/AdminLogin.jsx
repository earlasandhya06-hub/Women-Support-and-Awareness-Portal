
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await API.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem("adminToken", response.data.token);

      setMessage("Login successful!");

      navigate("/admin-dashboard");

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-container">

      <h1>Admin Login</h1>

      <p>Welcome back! Login to manage resources.</p>

      <form onSubmit={handleLogin}>

        <label>Email Address</label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>

      </form>

      <p>{message}</p>

      <button
        type="button"
        onClick={() => navigate("/")}
      >
        Back to Home
      </button>

    </div>
  );
}

export default AdminLogin;
