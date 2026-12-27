import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import "../App.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("training@jalaacademy.com");
  const [password, setPassword] = useState("jobprogram");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await api.post("/api/auth/login", { email, password });
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/home");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="login-container">

        <div className="login-header">
          <h1>JALA Academy</h1>

          <p>Use the below details to login</p>

          <p className="credentials">
            Email : training@jalaacademy.com
          </p>

          <p className="credentials">
            Password : jobprogram
          </p>

          <div className="announcement">
            Learn everything on Real-Time Scenarios. FREE for all.
          </div>
        </div>

        <div className="login-card">

          <p className="sign-in-heading">Sign in</p>

          <form onSubmit={handleSubmit}>

            <div className="input-container">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                required
              />
              <span className="input-icon">✉</span>
            </div>

            <div className="input-container">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
              />
              <span className="input-icon">🔒</span>
            </div>

            {error && <p style={{ color: "red", marginTop: "8px" }}>{error}</p>}

            <div className="login-options">

              <label className="remember-me">
                <input type="checkbox" />
                <span>Remember Me</span>
              </label>

              <button
                type="submit"
                className="sign-in-button"
                disabled={loading}
              >
                {loading ? "Signing In..." : "Sign In"}
              </button>

            </div>

            <p className="or-text">- OR -</p>

            <button type="button" className="forgot-button">
              Forgot Password
            </button>

            <a href="#" className="admin-login">
              Admin Login
            </a>

          </form>

        </div>

      </div>

      <div className="footer-banner">
        JALA Academy offers Job Guaranteed Programs for Freshers to
        12 years’ experience on Full Stack Development / Automation
        Testing / Dev-Ops / QA SDET/Cyber Security / RPA / Cloud
        Technologies. Training would be completely on live Project
        scenarios Read our website JALA Academy for more details :
        https://jalaacademy.com/
      </div>

    </div>
  );
}

export default Login;
