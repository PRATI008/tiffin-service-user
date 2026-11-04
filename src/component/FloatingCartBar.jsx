import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaShoppingBag, FaArrowRight } from "react-icons/fa";
import { useCart } from "../context/CartContext";

const FloatingCartBar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartCount, cartSubtotal } = useCart();

  // Do not show on /cart page
  if (cartCount === 0 || location.pathname === "/cart") return null;

  return (
    <div
      onClick={() => navigate("/cart")}
      style={{
        position: "fixed",
        bottom: "74px",
        left: "50%",
        transform: "translateX(-50%)",
        width: "calc(100% - 28px)",
        maxWidth: "500px",
        background: "linear-gradient(135deg, #ff5722, #f4511e)",
        color: "#ffffff",
        padding: "12px 18px",
        borderRadius: "16px",
        boxShadow: "0 6px 20px rgba(244, 81, 30, 0.45)",
        zIndex: 999,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        cursor: "pointer",
        transition: "transform 0.2s ease",
        animation: "slideUpFloating 0.3s ease-out",
        boxSizing: "border-box",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div
          style={{
            background: "rgba(255, 255, 255, 0.25)",
            width: "32px",
            height: "32px",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "14px",
          }}
        >
          <FaShoppingBag />
        </div>
        <div>
          <strong style={{ fontSize: "14px", display: "block", lineHeight: "1.2" }}>
            {cartCount} Item{cartCount > 1 ? "s" : ""} added
          </strong>
          <small style={{ fontSize: "11px", opacity: 0.9 }}>
            Total: ₹{cartSubtotal} + taxes
          </small>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          fontWeight: "800",
          fontSize: "13px",
        }}
      >
        <span>View Cart</span>
        <FaArrowRight />
      </div>
    </div>
  );
};

export default FloatingCartBar;
