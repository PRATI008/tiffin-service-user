import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaCalendarAlt, FaStar, FaPlus } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import Footer from "../component/Footer";

const WEEK_DAYS = [
  {
    day: "Monday",
    date: "Lunch & Dinner",
    special: "Shahi Paneer Special",
    tag: "Most Loved",
    items: ["Shahi Paneer", "Dal Makhani", "4 Butter Phulka", "Jeera Rice", "Rice Kheer", "Green Salad"],
    price: 149,
    image: "./paneer-delux-tiffin.jpg",
  },
  {
    day: "Tuesday",
    date: "Lunch & Dinner",
    special: "Punjabi Rajma Feast",
    tag: "Homestyle",
    items: ["Punjabi Rajma", "Aloo Gobi Adraki", "4 Phulkas", "Basmati Rice", "Boondi Raita", "Sirka Onion"],
    price: 129,
    image: "./rajma-chawal.jpg",
  },
  {
    day: "Wednesday",
    date: "Lunch & Dinner",
    special: "Amritsari Chole & Pulao",
    tag: "Traditional",
    items: ["Pindi Chole", "Yellow Dal Tadka", "4 Soft Rotis", "Veggie Pulao", "Gulab Jamun", "Pickle"],
    price: 139,
    image: "./combo.png",
  },
  {
    day: "Thursday",
    date: "Lunch & Dinner",
    special: "Palak Paneer & Kadhi",
    tag: "Healthy & Light",
    items: ["Lasooni Palak Paneer", "Gujarati Kadhi", "4 Phulkas", "Steamed Basmati Rice", "Roasted Papad"],
    price: 135,
    image: "./veg-thali.jpg",
  },
  {
    day: "Friday",
    date: "Lunch & Dinner",
    special: "Dal Makhani & Mix Handi",
    tag: "Friday Special",
    items: ["Mix Veg Handi", "Dal Makhani", "4 Butter Rotis", "Jeera Rice", "Spongy Rasgulla", "Fresh Salad"],
    price: 145,
    image: "./dal-fry-rice.jpg",
  },
  {
    day: "Saturday",
    date: "Lunch & Dinner",
    special: "Matar Paneer & Pulao",
    tag: "Weekend Starter",
    items: ["Matar Paneer", "Dal Bukhara", "2 Laccha Paratha", "Matar Pulao", "Veg Raita", "Salad"],
    price: 159,
    image: "./special.jpg",
  },
  {
    day: "Sunday",
    date: "Lunch & Dinner",
    special: "Royal Sunday Feast",
    tag: "Bumper Thali",
    items: ["Kaju Paneer Masala", "Dal Tadka", "3 Butter Naan / Paratha", "Dum Biryani Rice", "Gulab Jamun", "Papad"],
    price: 179,
    image: "./premium.jpg",
  },
];

const WeeklyMenu = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);

  const currentMenu = WEEK_DAYS[selectedDayIndex];

  const handleOrderDayMeal = () => {
    addToCart({
      id: 200 + selectedDayIndex,
      name: `${currentMenu.day} Special: ${currentMenu.special}`,
      price: currentMenu.price,
      image: currentMenu.image,
      category: "Thali",
      type: "Veg",
      description: currentMenu.items.join(" • "),
    });
    navigate("/cart");
  };

  return (
    <div style={{ minHeight: "100vh", background: "#fffaf5", paddingBottom: "90px" }}>
      {/* Header */}
      <header
        style={{
          height: "60px",
          background: "white",
          borderBottom: "1px solid #eee",
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          gap: "14px",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <button
          type="button"
          onClick={() => navigate(-1)}
          style={{
            border: "none",
            background: "#fff5ef",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "15px",
            cursor: "pointer",
          }}
        >
          <FaArrowLeft />
        </button>
        <div>
          <h2 style={{ margin: 0, fontSize: "17px", fontWeight: 800, color: "#222" }}>
            Weekly Kitchen Schedule
          </h2>
          <small style={{ color: "#777", fontSize: "11px" }}>See what our chefs are cooking daily</small>
        </div>
      </header>

      {/* Week Days Horizontal Scroll */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          padding: "14px",
          overflowX: "auto",
          background: "white",
          borderBottom: "1px solid #eee",
        }}
      >
        {WEEK_DAYS.map((d, index) => {
          const isSelected = selectedDayIndex === index;
          return (
            <button
              key={d.day}
              type="button"
              onClick={() => setSelectedDayIndex(index)}
              style={{
                padding: "8px 16px",
                borderRadius: "20px",
                border: isSelected ? "1.5px solid orangered" : "1px solid #e2e8f0",
                background: isSelected ? "orangered" : "#f8fafc",
                color: isSelected ? "white" : "#334155",
                fontWeight: 700,
                fontSize: "13px",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 0.2s",
              }}
            >
              {d.day}
            </button>
          );
        })}
      </div>

      {/* Selected Day Menu Card */}
      <div style={{ padding: "16px", maxWidth: "560px", margin: "0 auto" }}>
        <div
          style={{
            background: "white",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
            border: "1px solid #eee",
          }}
        >
          {/* Day Hero Image */}
          <div style={{ position: "relative", height: "180px" }}>
            <img
              src={currentMenu.image}
              alt={currentMenu.special}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            <div
              style={{
                position: "absolute",
                top: "12px",
                left: "12px",
                background: "orangered",
                color: "white",
                padding: "4px 10px",
                borderRadius: "8px",
                fontSize: "11px",
                fontWeight: 800,
              }}
            >
              {currentMenu.day.toUpperCase()} SPECIAL
            </div>
            <div
              style={{
                position: "absolute",
                bottom: "12px",
                right: "12px",
                background: "rgba(0,0,0,0.75)",
                color: "white",
                padding: "4px 10px",
                borderRadius: "8px",
                fontSize: "12px",
                fontWeight: 700,
              }}
            >
              ₹{currentMenu.price}
            </div>
          </div>

          {/* Menu Details */}
          <div style={{ padding: "18px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
              <div>
                <h3 style={{ margin: "0 0 4px", fontSize: "18px", color: "#222" }}>
                  {currentMenu.special}
                </h3>
                <span style={{ fontSize: "12px", color: "#28a745", fontWeight: 700 }}>
                  ● 100% Homemade Pure Veg
                </span>
              </div>
            </div>

            <h4 style={{ margin: "16px 0 8px", fontSize: "13px", color: "#555" }}>
              THALI INCLUDES:
            </h4>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "20px" }}>
              {currentMenu.items.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    background: "#fffaf5",
                    border: "1px solid #ffe8db",
                    padding: "8px 12px",
                    borderRadius: "10px",
                    fontSize: "12px",
                    color: "#333",
                    fontWeight: 600,
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <span style={{ color: "orangered" }}>✓</span> {item}
                </div>
              ))}
            </div>

            {/* Order / Pre-order button */}
            <button
              type="button"
              onClick={handleOrderDayMeal}
              style={{
                width: "100%",
                padding: "14px",
                background: "orangered",
                color: "white",
                border: "none",
                borderRadius: "14px",
                fontWeight: 800,
                fontSize: "15px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                boxShadow: "0 4px 15px rgba(255, 69, 0, 0.35)",
              }}
            >
              <FaPlus /> Order {currentMenu.day} Tiffin • ₹{currentMenu.price}
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default WeeklyMenu;

