import React, { useState } from "react";
import { FaTimes, FaStar } from "react-icons/fa";
import { useCart } from "../context/CartContext";

const TAGS = [
  "Hot & Fresh",
  "Ghar Jaisa Taste",
  "On Time Delivery",
  "Clean & Hygienic",
  "Generous Portions",
  "Less Oily",
];

const RateOrderModal = ({ order, onClose }) => {
  const { rateOrder } = useCart();
  const [rating, setRating] = useState(order?.ratingGiven || 5);
  const [selectedTags, setSelectedTags] = useState([]);
  const [comment, setComment] = useState(order?.reviewGiven || "");

  if (!order) return null;

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const fullReview = [
      selectedTags.join(", "),
      comment.trim(),
    ]
      .filter(Boolean)
      .join(" - ");

    rateOrder(order.id, rating, fullReview || "Great homemade meal!");
    onClose();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        zIndex: 10000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#ffffff",
          borderRadius: "20px",
          maxWidth: "400px",
          width: "100%",
          padding: "24px",
          boxSizing: "border-box",
          animation: "scaleIn 0.2s ease",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <h3 style={{ margin: 0, fontSize: "18px", color: "#222" }}>Rate Your Meal</h3>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: "#f0f0f0",
              border: "none",
              borderRadius: "50%",
              width: "32px",
              height: "32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <FaTimes />
          </button>
        </div>

        <p style={{ margin: "0 0 16px", fontSize: "13px", color: "#666" }}>
          How was your <strong>{order.itemsSummary || "Tiffin Order"}</strong> from #{order.id}?
        </p>

        {/* 5-Star Selector */}
        <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginBottom: "20px" }}>
          {[1, 2, 3, 4, 5].map((star) => (
            <FaStar
              key={star}
              onClick={() => setRating(star)}
              style={{
                fontSize: "32px",
                color: star <= rating ? "#ff9800" : "#e0e0e0",
                cursor: "pointer",
                transition: "transform 0.1s",
              }}
            />
          ))}
        </div>

        {/* Quick Tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "16px" }}>
          {TAGS.map((tag) => {
            const isSel = selectedTags.includes(tag);
            return (
              <span
                key={tag}
                onClick={() => toggleTag(tag)}
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  padding: "5px 10px",
                  borderRadius: "16px",
                  border: isSel ? "1px solid orangered" : "1px solid #ddd",
                  background: isSel ? "#fff0e8" : "#f7f7f7",
                  color: isSel ? "orangered" : "#555",
                  cursor: "pointer",
                }}
              >
                {isSel ? "✓ " : "+ "}
                {tag}
              </span>
            );
          })}
        </div>

        {/* Comment Box */}
        <textarea
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Write your feedback for our home chefs..."
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "10px",
            border: "1px solid #ddd",
            fontSize: "13px",
            boxSizing: "border-box",
            marginBottom: "16px",
          }}
        />

        <button
          type="button"
          onClick={handleSubmit}
          style={{
            width: "100%",
            padding: "12px",
            background: "orangered",
            color: "white",
            border: "none",
            borderRadius: "12px",
            fontWeight: 800,
            fontSize: "14px",
            cursor: "pointer",
          }}
        >
          Submit Review ⭐
        </button>
      </div>
    </div>
  );
};

export default RateOrderModal;
