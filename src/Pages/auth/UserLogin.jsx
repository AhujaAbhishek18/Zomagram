import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../../styles/auth.css";
import { useNavigate } from "react-router-dom";

const UserLogin = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      email: formData.get("email"),
      password: formData.get("password"),
    };
    console.log("Form submitted with data:", data);
    // You can add your API call or logic here
    axios
      .post("http://localhost:3000/api/auth/user/login", data, {
        withCredentials: true,
      })
      .then((response) => {
        console.log("Login successful:", response.data);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        navigate("/");
      })
      .catch((error) => {
        console.error("Login failed:", error);
        // Handle login error (e.g., show error message)
      });
  };

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-badge">User</div>
            <h1 className="auth-title">Welcome back</h1>
            <p className="auth-subtitle">Sign in to your account to continue</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-input"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="password-input-group">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  className="form-input"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "👁️" : "👁️‍🗨️"}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary">
              Sign In
            </button>
          </form>

          <p className="divider">or</p>

          <button type="button" className="btn btn-secondary">
            Continue with Google
          </button>

          <div className="auth-footer">
            Don't have an account? <Link to="/user/register">Sign up here</Link>
          </div>

          <div
            className="auth-footer"
            style={{ marginTop: "var(--spacing-md)", fontSize: "12px" }}
          >
            <Link to="/food-partner/login">Are you a food partner?</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;
