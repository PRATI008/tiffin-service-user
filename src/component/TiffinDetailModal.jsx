import React, { useState } from "react";
import { FaTimes, FaStar, FaHeart, FaRegHeart, FaFire } from "react-icons/fa";
import { useCart } from "../context/CartContext";

const TiffinDetailModal = ({ tiffin, onClose }) => {
  const { addToCart, isFavorite, toggleFavorite } = useCart();

  const [rotiChoice, setRotiChoice] = useState("Butter Phulka (4 pcs)");
  const [riceChoice, setRiceChoice] = useState("Jeera Basmati Rice");
  const [spiceLevel, setSpiceLevel] = useState("Medium");
  const [chefNote, setChefNote] = useState("");

  if (!tiffin) return null;

  const favorited = isFavorite(tiffin.id);

  // Nutrition estimates based on meal category
  const nutrition = {
    calories: tiffin.price > 130 ? "580 kcal" : "480 kcal",
    protein: tiffin.category === "Healthy" || tiffin.name.includes("Paneer") ? "22g" : "16g",
    carbs: "68g",
    fat: tiffin.category === "Healthy" ? "9g" : "14g",
  };

  const handleAddCustomized = () => {
    addToCart(tiffin, {
      roti: rotiChoice,
      rice: riceChoice,
      spice: spiceLevel,
      note: chefNote.trim() || undefined,
    });
    onClose();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0, 0, 0, 0.6)",
        zIndex: 10000,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "520px",
          maxHeight: "88vh",
          overflowY: "auto",
          background: "#ffffff",
          borderRadius: "24px 24px 0 0",
          boxSizing: "border-box",
          padding: "20px",
          animation: "slideUp 0.3s ease",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with image */}
        <div style={{ position: "relative", marginBottom: "16px" }}>
          <img
            src={tiffin.image}
            alt={tiffin.name}
            style={{
              width: "100%",
              height: "190px",
              objectFit: "cover",
              borderRadius: "16px",
            }}
          />

          <button
            type="button"
            onClick={onClose}
            style={{
              position: "absolute",
              top: "12px",
              right: "12px",
              background: "white",
              border: "none",
              borderRadius: "50%",
              width: "36px",
              height: "36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
            }}
          >
            <FaTimes />
          </button>

          <button
            type="button"
            onClick={() => toggleFavorite(tiffin.id)}
            style={{
              position: "absolute",
              top: "12px",
              left: "12px",
              background: "white",
              border: "none",
              borderRadius: "50%",
              width: "36px",
              height: "36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
              color: favorited ? "red" : "#888",
              fontSize: "16px",
            }}
          >
            {favorited ? <FaHeart /> : <FaRegHeart />}
          </button>
        </div>

        {/* Title, Badge & Price */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "19px", color: "#222" }}>{tiffin.name}</h2>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", margin: "6px 0" }}>
              <span style={{ color: "#2e7d32", fontWeight: 700, fontSize: "12px" }}>
                ● {tiffin.type} • {tiffin.category}
              </span>
              <span style={{ fontSize: "12px", color: "#666", display: "flex", alignItems: "center", gap: "2px" }}>
                <FaStar style={{ color: "#f59e0b" }} /> {tiffin.rating} ({tiffin.reviews} reviews)
              </span>
            </div>
          </div>

          <div style={{ textAlign: "right" }}>
            <h3 style={{ margin: 0, fontSize: "20px", color: "orangered", fontWeight: 800 }}>
              ₹{tiffin.price}
            </h3>
            {tiffin.originalPrice && (
              <del style={{ fontSize: "12px", color: "#999" }}>₹{tiffin.originalPrice}</del>
            )}
          </div>
        </div>

        {/* Description */}
        <p style={{ fontSize: "13px", color: "#555", lineHeight: 1.5, margin: "10px 0 16px" }}>
          {tiffin.description}
        </p>

        {/* Nutrition Info Cards */}
        <div
          style={{
            background: "#fffaf5",
            border: "1px solid #ffe8db",
            borderRadius: "14px",
            padding: "12px",
            marginBottom: "18px",
          }}
        >
          <div style={{ fontSize: "12px", fontWeight: 800, color: "orangered", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
            <FaFire /> NUTRITIONAL FACTS (PER SERVING)
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px", textAlign: "center" }}>
            <div style={{ background: "white", padding: "6px", borderRadius: "8px" }}>
              <small style={{ fontSize: "10px", color: "#888", display: "block" }}>CALORIES</small>
              <strong style={{ fontSize: "12px", color: "#222" }}>{nutrition.calories}</strong>
            </div>
            <div style={{ background: "white", padding: "6px", borderRadius: "8px" }}>
              <small style={{ fontSize: "10px", color: "#888", display: "block" }}>PROTEIN</small>
              <strong style={{ fontSize: "12px", color: "#222" }}>{nutrition.protein}</strong>
            </div>
            <div style={{ background: "white", padding: "6px", borderRadius: "8px" }}>
              <small style={{ fontSize: "10px", color: "#888", display: "block" }}>CARBS</small>
              <strong style={{ fontSize: "12px", color: "#222" }}>{nutrition.carbs}</strong>
            </div>
            <div style={{ background: "white", padding: "6px", borderRadius: "8px" }}>
              <small style={{ fontSize: "10px", color: "#888", display: "block" }}>HEALTHY FAT</small>
              <strong style={{ fontSize: "12px", color: "#222" }}>{nutrition.fat}</strong>
            </div>
          </div>
        </div>

        {/* Customization 1: Choice of Roti */}
        <div style={{ marginBottom: "16px" }}>
          <h4 style={{ margin: "0 0 8px", fontSize: "13px", color: "#222" }}>Choice of Bread / Roti:</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {["Butter Phulka (4 pcs)", "Plain Tawa Roti (4 pcs)", "Multigrain Paratha (2 pcs)"].map((opt) => (
              <label
                key={opt}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "13px",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  background: rotiChoice === opt ? "#fff3ec" : "#f9f9f9",
                  border: rotiChoice === opt ? "1px solid orangered" : "1px solid #eee",
                  cursor: "pointer",
                }}
              >
                <input
                  type="radio"
                  name="roti"
                  checked={rotiChoice === opt}
                  onChange={() => setRotiChoice(opt)}
                  style={{ accentColor: "orangered" }}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Customization 2: Choice of Rice */}
        <div style={{ marginBottom: "16px" }}>
          <h4 style={{ margin: "0 0 8px", fontSize: "13px", color: "#222" }}>Choice of Rice:</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {["Jeera Basmati Rice", "Steamed Plain Rice", "Healthy Brown Rice"].map((opt) => (
              <label
                key={opt}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  fontSize: "13px",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  background: riceChoice === opt ? "#fff3ec" : "#f9f9f9",
                  border: riceChoice === opt ? "1px solid orangered" : "1px solid #eee",
                  cursor: "pointer",
                }}
              >
                <input
                  type="radio"
                  name="rice"
                  checked={riceChoice === opt}
                  onChange={() => setRiceChoice(opt)}
                  style={{ accentColor: "orangered" }}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Customization 3: Spice Level */}
        <div style={{ marginBottom: "16px" }}>
          <h4 style={{ margin: "0 0 8px", fontSize: "13px", color: "#222" }}>Spice Level:</h4>
          <div style={{ display: "flex", gap: "8px" }}>
            {["Mild 🟢", "Medium 🟡", "Spicy 🔴"].map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => setSpiceLevel(sp)}
                style={{
                  flex: 1,
                  padding: "8px",
                  borderRadius: "8px",
                  border: spiceLevel === sp ? "1.5px solid orangered" : "1px solid #ddd",
                  background: spiceLevel === sp ? "#fff0e8" : "white",
                  color: spiceLevel === sp ? "orangered" : "#444",
                  fontWeight: 700,
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                {sp}
              </button>
            ))}
          </div>
        </div>

        {/* Special Instructions Note */}
        <div style={{ marginBottom: "20px" }}>
          <h4 style={{ margin: "0 0 6px", fontSize: "13px", color: "#222" }}>Chef Instructions (Optional):</h4>
          <input
            type="text"
            placeholder="e.g. less salt, soft rotis, no green chilies..."
            value={chefNote}
            onChange={(e) => setChefNote(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "10px",
              border: "1px solid #ddd",
              fontSize: "13px",
              boxSizing: "border-box",
            }}
          />
        </div>

        {/* Add to Cart Button */}
        <button
          type="button"
          onClick={handleAddCustomized}
          style={{
            width: "100%",
            padding: "14px",
            background: "orangered",
            color: "white",
            border: "none",
            borderRadius: "14px",
            fontSize: "15px",
            fontWeight: 800,
            cursor: "pointer",
            boxShadow: "0 4px 15px rgba(255, 69, 0, 0.35)",
          }}
        >
          Add to Cart • ₹{tiffin.price}
        </button>
      </div>
    </div>
  );
};

export default TiffinDetailModal;
