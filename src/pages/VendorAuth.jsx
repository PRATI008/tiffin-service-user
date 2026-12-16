import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaStore } from "react-icons/fa";
import { supplierAPI } from "../services/api";
import { useCart } from "../context/CartContext";
import "./Vendor.css";

const VendorAuth = ({ mode = "login" }) => {
  const navigate = useNavigate();
  const { showToast } = useCart();
  const isSignup = mode === "signup";

  const [form, setForm] = useState({
    name: "",
    kitchenName: "",
    phone: "",
    email: "",
    address: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.phone || (isSignup && !form.name)) {
      showToast?.("Please fill required fields", "error");
      return;
    }
    try {
      setLoading(true);
      const res = isSignup
        ? await supplierAPI.signup(form)
        : await supplierAPI.login({ phone: form.phone, password: form.password });

      if (res.data?.success) {
        localStorage.setItem("shripra_vendor", JSON.stringify(res.data.data));
        showToast?.(res.data.message || "Success!", "success");
        navigate(isSignup ? "/vendor/profile" : "/vendor/dashboard");
      }
    } catch (err) {
      showToast?.(err.response?.data?.message || "Authentication failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="vendor-auth-page">
      <div className="vendor-auth-card">
        <div className="vendor-auth-header">
          <div className="vendor-auth-icon">
            <FaStore />
          </div>
          <h1 className="vendor-auth-title">
            {isSignup ? "Register Your Kitchen" : "Vendor Login"}
          </h1>
          <p className="vendor-auth-subtitle">
            {isSignup
              ? "Join SHRIPRA & start delivering fresh tiffins"
              : "Sign in to manage your tiffins & orders"}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <>
              <div className="vendor-field">
                <label className="vendor-label">Owner Name *</label>
                <input
                  className="vendor-input"
                  placeholder="e.g. Rajesh Sharma"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="vendor-field">
                <label className="vendor-label">Kitchen / Shop Name *</label>
                <input
                  className="vendor-input"
                  placeholder="e.g. Shripra Home Kitchen"
                  value={form.kitchenName}
                  onChange={(e) => setForm({ ...form, kitchenName: e.target.value })}
                />
              </div>
            </>
          )}

          <div className="vendor-field">
            <label className="vendor-label">Phone Number *</label>
            <input
              className="vendor-input"
              placeholder="+91 98765 43210"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>

          {isSignup && (
            <>
              <div className="vendor-field">
                <label className="vendor-label">Email</label>
                <input
                  className="vendor-input"
                  type="email"
                  placeholder="kitchen@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="vendor-field">
                <label className="vendor-label">Kitchen Address</label>
                <input
                  className="vendor-input"
                  placeholder="Vijay Nagar, Indore"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                />
              </div>
            </>
          )}

          <div className="vendor-field">
            <label className="vendor-label">Password</label>
            <input
              className="vendor-input"
              type="password"
              placeholder="Enter password (default: 1234)"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>

          <button type="submit" className="vendor-submit-btn" disabled={loading}>
            {loading ? "Please wait..." : isSignup ? "Create Vendor Account" : "Login to Kitchen"}
          </button>
        </form>

        <div className="vendor-auth-footer">
          {isSignup ? (
            <>
              Already registered?
              <button
                type="button"
                className="vendor-link-btn"
                onClick={() => navigate("/vendor/login")}
              >
                Login here
              </button>
            </>
          ) : (
            <>
              New kitchen partner?
              <button
                type="button"
                className="vendor-link-btn"
                onClick={() => navigate("/vendor/signup")}
              >
                Sign up now
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default VendorAuth;

