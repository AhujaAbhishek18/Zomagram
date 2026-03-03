import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/auth.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const FoodPartnerRegister = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {
      name: formData.get("businessName"),
      contactName: formData.get("ownerName"),
      phone: formData.get("phoneNumber"),
      email: formData.get("businessEmail"),
      address: formData.get("businessAddress"),
      password: formData.get("password"),
      
    };
    console.log("Form submitted with data:", data);
    // You can add your API call or logic here
    axios.post("http://localhost:3000/api/auth/food-partner/register", data, {
      withCredentials: true,
    })
    .then((response) => {
      console.log("Registration successful:", response.data);
      navigate("/create-food");
    })
    .catch((error) => {
      console.error("Registration failed:", error);
      // Handle registration error (e.g., show error message)
    });
  };

  return (
    <div className="auth-container">
      <div className="auth-wrapper">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-badge">Food Partner</div>
            <h1 className="auth-title">Register Business</h1>
            <p className="auth-subtitle">
              Start selling your food on our platform
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Business Name</label>
              <input
                type="text"
                id="businessName"
                name="businessName"
                className="form-input"
                placeholder="Enter your business name"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Owner Name</label>
                <input
                  type="text"
                  id="ownerName"
                  name="ownerName"
                  className="form-input"
                  placeholder="Full name"
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  className="form-input"
                  placeholder="Phone"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Business Email</label>
              <input
                type="email"
                id="businessEmail"
                name="businessEmail"
                className="form-input"
                placeholder="Enter your business email"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Business Address</label>
              <input
                type="text"
                id="businessAddress"
                name="businessAddress"
                className="form-input"
                placeholder="Enter your business address"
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
                  placeholder="Create a password"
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

            <div className="checkbox-group">
              <input
                type="checkbox"
                id="partner-terms"
                name="agreedToTerms"
                className="checkbox-input"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
              />
              <label htmlFor="partner-terms" className="checkbox-label">
                I agree to the <Link to="#">Partner Agreement</Link>
              </label>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={!agreedToTerms}
              style={{ opacity: agreedToTerms ? 1 : 0.6 }}
            >
              Register Business
            </button>
          </form>

          <p className="divider">or</p>

          <button type="button" className="btn btn-secondary">
            Continue with Google
          </button>

          <div className="auth-footer">
            Already registered? <Link to="/food-partner/login">Sign in</Link>
          </div>

          <div
            className="auth-footer"
            style={{ marginTop: "var(--spacing-md)", fontSize: "12px" }}
          >
            <Link to="/user/register">Are you a regular user?</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodPartnerRegister;
