import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../../styles/auth.css";
import { useNavigate } from "react-router-dom";

const UserRegister = () => {
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const fullName = e.target.fullName.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
   const response = await axios.post("http://localhost:3000/api/auth/user/register", {
      fullName, email, password

    },{
      withCredentials: true
    })
    console.log(response.data);
    navigate("/");
  };
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-badge">User</div>
            <h1 className="auth-title">Create account</h1>
            <p className="auth-subtitle">Join us to get started</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter your full name"
                id="fullName"
                name="fullName"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                placeholder="Enter your email"
                id="email"
                name="email"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="password-input-group">
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-input"
                  placeholder="Create a password"
                  id="password"
                  name="password"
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

            <div className="checkbox-group">
              <input
                type="checkbox"
                id="terms"
                className="checkbox-input"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
              />
              <label htmlFor="terms" className="checkbox-label">
                I agree to the <Link to="#">Terms & Conditions</Link>
              </label>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={!agreedToTerms}
              style={{ opacity: agreedToTerms ? 1 : 0.6 }}
            >
              Create Account
            </button>
          </form>

          <p className="divider">or</p>

          <button type="button" className="btn btn-secondary">
            Continue with Google
          </button>

          <div className="auth-footer">
            Already have an account? <Link to="/user/login">Sign in</Link>
          </div>

          <div
            className="auth-footer"
            style={{ marginTop: "var(--spacing-md)", fontSize: "12px" }}
          >
            <Link to="/food-partner/register">Are you a food partner?</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserRegister;
