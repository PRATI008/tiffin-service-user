import React from "react";
import { useCart } from "../context/CartContext";

const Toast = () => {
  const { toast } = useCart();

  if (!toast.visible) return null;

  const bgColor =
    toast.type === "success"
      ? "#2e7d32"
      : toast.type === "error"
      ? "#d32f2f"
      : "#212121";

  return (
    <div
      style={{
        position: "fixed",
        top: "18px",
        left: "50%",
        transform: "translateX(-50%)",
        background: bgColor,
        color: "#ffffff",
        padding: "10px 20px",
        borderRadius: "30px",
        boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
        fontSize: "13px",
        fontWeight: "700",
        zIndex: 99999,
        display: "flex",
        alignItems: "center",
        gap: "8px",
        pointerEvents: "none",
        animation: "toastSlideDown 0.25s ease-out",
        maxWidth: "90%",
        textAlign: "center",
      }}
    >
      <span>{toast.message}</span>
    </div>
  );
};

export default Toast;
