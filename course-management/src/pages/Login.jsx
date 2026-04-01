import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Login() {
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("adminpassword123");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await API.post("/auth/login", { email, password });
      const accessToken = res.data.accessToken || res.data.token;

      if (!accessToken) {
        throw new Error("No access token returned from login.");
      }

      localStorage.setItem("token", accessToken);
      localStorage.setItem("accessToken", accessToken);

      if (res.data.refreshToken) {
        localStorage.setItem("refreshToken", res.data.refreshToken);
      }

      navigate("/dashboard");
    } catch (loginError) {
      setError(
        loginError.response?.data?.error ||
          loginError.response?.data?.message ||
          "Login failed. Please check your supervisor credentials."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <section className="auth-card">
        <div className="section-heading">
          <p className="eyebrow">Supervisor Access</p>
          <h1>Manage courses from one secure dashboard</h1>
          <p>
            Sign in to create courses, view all records, search course details,
            update content, and delete courses safely.
          </p>
        </div>

        <form className="course-form" onSubmit={handleLogin}>
          <label className="field">
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>

          <label className="field">
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>

          {error ? <p className="status-message error">{error}</p> : null}

          <button
            type="submit"
            className="primary-button"
            disabled={submitting}
          >
            {submitting ? "Signing In..." : "Login"}
          </button>
        </form>
      </section>
    </div>
  );
}
