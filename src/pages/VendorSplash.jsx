import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaUtensils } from "react-icons/fa";
import "./Vendor.css";

const VendorSplash = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      const saved = localStorage.getItem("shripra_vendor");
      navigate(saved ? "/vendor/dashboard" : "/vendor/login");
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="vendor-splash">
      <div className="vendor-splash-logo">
        <FaUtensils />
      </div>
      <h1 className="vendor-splash-title">SHRIPRA Vendor</h1>
      <p className="vendor-splash-sub">
        Serve homemade happiness. Manage your kitchen, meals & daily tiffin orders.
      </p>
      <button
        type="button"
        className="vendor-splash-btn"
        onClick={() => navigate("/vendor/login")}
      >
        Get Started
      </button>
    </div>
  );
};

export default VendorSplash;

