import React, { useState } from "react";
import { FaTimes, FaCalendarAlt, FaCheckCircle, FaPercent } from "react-icons/fa";
import { useCart } from "../context/CartContext";

const SubscriptionModal = ({ isOpen, onClose }) => {
  const { createSubscription, userProfile } = useCart();

  const [duration, setDuration] = useState("30 Days"); // 7 Days, 15 Days, 30 Days
  const [mealTiming, setMealTiming] = useState("Lunch Only"); // Lunch Only, Dinner Only, Both
  const [diet, setDiet] = useState(userProfile.dietPreference || "Pure Veg");
  const [slot, setSlot] = useState("12:30 PM - 01:15 PM");
  const [selectedAddress, setSelectedAddress] = useState(
    userProfile.addresses?.[0]?.address || "Home Address"
  );

  if (!isOpen) return null;

  // Pricing calculations
  const perMealRate = diet === "Pure Veg" ? 110 : 135;
  const days = duration === "7 Days" ? 7 : duration === "15 Days" ? 15 : 30;
  const multiplier = mealTiming === "Both (Lunch + Dinner)" ? 2 : 1;
  const rawTotal = perMealRate * days * multiplier;
  const discountPercent = duration === "30 Days" ? 25 : duration === "15 Days" ? 15 : 5;
  const discountAmount = Math.round((rawTotal * discountPercent) / 100);
  const finalPrice = rawTotal - discountAmount;

  const handleSubscribe = () => {
    createSubscription({
      planName: `SHRIPRA ${duration} Meal Plan`,
      duration,
      mealType: `${diet} (${mealTiming})`,
      slot,
      price: finalPrice,
      address: selectedAddress,
    });
    onClose();
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.65)",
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
          borderRadius: "24px",
          maxWidth: "460px",
          width: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
          padding: "24px",
          boxSizing: "border-box",
          animation: "scaleIn 0.25s ease",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <div>
            <span style={{ fontSize: "11px", fontWeight: 800, color: "orangered", letterSpacing: "1px" }}>
              SAVE UP TO 25%
            </span>
            <h2 style={{ margin: 0, fontSize: "20px", color: "#222" }}>Customize Tiffin Plan</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: "#f2f2f2",
              border: "none",
              borderRadius: "50%",
              width: "34px",
              height: "34px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <FaTimes />
          </button>
        </div>

        {/* 1. Duration Selector */}
        <div style={{ marginBottom: "16px" }}>
          <label style={{ fontSize: "12px", fontWeight: 700, color: "#666", display: "block", marginBottom: "8px" }}>
            SELECT DURATION:
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
            {[
              { id: "7 Days", tag: "Trial (5% OFF)" },
              { id: "15 Days", tag: "Bi-Weekly (15% OFF)" },
              { id: "30 Days", tag: "Monthly (25% OFF)" },
            ].map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDuration(d.id)}
                style={{
                  padding: "10px 4px",
                  borderRadius: "12px",
                  border: duration === d.id ? "2px solid orangered" : "1px solid #ddd",
                  background: duration === d.id ? "#fff0e8" : "#fff",
                  color: duration === d.id ? "orangered" : "#333",
                  fontWeight: 800,
                  fontSize: "12px",
                  cursor: "pointer",
                  textAlign: "center",
                }}
              >
                <div>{d.id}</div>
                <small style={{ fontSize: "9px", display: "block", color: duration === d.id ? "orangered" : "#888", marginTop: "2px" }}>
                  {d.tag}
                </small>
              </button>
            ))}
          </div>
        </div>

        {/* 2. Meal Timing */}
        <div style={{ marginBottom: "16px" }}>
          <label style={{ fontSize: "12px", fontWeight: 700, color: "#666", display: "block", marginBottom: "8px" }}>
            MEAL SCHEDULE:
          </label>
          <div style={{ display: "flex", gap: "8px" }}>
            {["Lunch Only", "Dinner Only", "Both (Lunch + Dinner)"].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMealTiming(m)}
                style={{
                  flex: 1,
                  padding: "9px 6px",
                  borderRadius: "10px",
                  border: mealTiming === m ? "1.5px solid orangered" : "1px solid #ddd",
                  background: mealTiming === m ? "#fff0e8" : "#fff",
                  color: mealTiming === m ? "orangered" : "#444",
                  fontWeight: 700,
                  fontSize: "11px",
                  cursor: "pointer",
                }}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Diet Preference */}
        <div style={{ marginBottom: "16px" }}>
          <label style={{ fontSize: "12px", fontWeight: 700, color: "#666", display: "block", marginBottom: "8px" }}>
            DIET PREFERENCE:
          </label>
          <div style={{ display: "flex", gap: "8px" }}>
            {["Pure Veg", "Jain Food", "Veg & Non-Veg"].map((dt) => (
              <button
                key={dt}
                type="button"
                onClick={() => setDiet(dt)}
                style={{
                  flex: 1,
                  padding: "8px",
                  borderRadius: "10px",
                  border: diet === dt ? "1.5px solid orangered" : "1px solid #ddd",
                  background: diet === dt ? "#fff0e8" : "#fff",
                  color: diet === dt ? "orangered" : "#444",
                  fontWeight: 700,
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                {dt}
              </button>
            ))}
          </div>
        </div>

        {/* 4. Delivery Slot */}
        <div style={{ marginBottom: "16px" }}>
          <label style={{ fontSize: "12px", fontWeight: 700, color: "#666", display: "block", marginBottom: "6px" }}>
            PREFERRED DELIVERY TIME:
          </label>
          <select
            value={slot}
            onChange={(e) => setSlot(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "10px",
              border: "1px solid #ddd",
              fontSize: "13px",
              outline: "none",
            }}
          >
            <option value="12:30 PM - 01:15 PM">Lunch Slot: 12:30 PM - 01:15 PM</option>
            <option value="01:15 PM - 02:00 PM">Lunch Slot: 01:15 PM - 02:00 PM</option>
            <option value="07:45 PM - 08:30 PM">Dinner Slot: 07:45 PM - 08:30 PM</option>
            <option value="08:30 PM - 09:15 PM">Dinner Slot: 08:30 PM - 09:15 PM</option>
          </select>
        </div>

        {/* Price & Savings Summary Box */}
        <div
          style={{
            background: "#f6fff6",
            border: "1px solid #c3e6cb",
            borderRadius: "14px",
            padding: "12px 14px",
            marginBottom: "20px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#555" }}>
            <span>Standard Price:</span>
            <del>₹{rawTotal}</del>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#28a745", fontWeight: 700, margin: "4px 0" }}>
            <span>Discount ({discountPercent}%):</span>
            <span>- ₹{discountAmount}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "16px", color: "#155724", fontWeight: 800, borderTop: "1px dashed #c3e6cb", paddingTop: "8px" }}>
            <span>Subscription Amount:</span>
            <span>₹{finalPrice}</span>
          </div>
          <small style={{ fontSize: "11px", color: "#28a745", display: "block", marginTop: "4px" }}>
            ✨ Includes Free Daily Express Delivery to your doorstep
          </small>
        </div>

        {/* Activate Button */}
        <button
          type="button"
          onClick={handleSubscribe}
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
            boxShadow: "0 4px 15px rgba(255, 69, 0, 0.3)",
          }}
        >
          Activate Plan • ₹{finalPrice}
        </button>
      </div>
    </div>
  );
};

export default SubscriptionModal;
