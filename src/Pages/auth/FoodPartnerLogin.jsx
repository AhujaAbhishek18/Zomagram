import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/auth.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const FoodPartnerLogin = () => {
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
    axios.post("http://localhost:3000/api/auth/food-partner/login", data, {
      withCredentials: true,
    })
    .then((response) => {
      console.log("Login successful:", response.data);
      navigate("/create-food");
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
            <div className="auth-badge">Food Partner</div>
            <h1 className="auth-title">Partner Login</h1>
            <p className="auth-subtitle">Access your food business dashboard</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-input"
                placeholder="Enter your business email"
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
            New to our platform?{" "}
            <Link to="/food-partner/register">Register your business</Link>
          </div>

          <div
            className="auth-footer"
            style={{ marginTop: "var(--spacing-md)", fontSize: "12px" }}
          >
            <Link to="/user/login">Are you a regular user?</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodPartnerLogin;
