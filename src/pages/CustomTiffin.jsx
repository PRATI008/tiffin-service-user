import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaCheck, FaShoppingBag, FaFire, FaLeaf } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import Footer from "../component/Footer";

const SABZIS = [
  { name: "Paneer Butter Masala", price: 30, image: "./paneer-delux-tiffin.jpg", tag: "Most Popular" },
  { name: "Mix Veggie Handi", price: 15, image: "./mix-veg-thali.jpg", tag: "Healthy" },
  { name: "Punjabi Rajma Masala", price: 10, image: "./rajma-chawal.jpg", tag: "Homestyle" },
  { name: "Shahi Malai Kofta", price: 35, image: "./special.jpg", tag: "Chef Special" },
  { name: "Aloo Gobi Matar", price: 0, image: "./veg-thali.jpg", tag: "Classic" },
];

const DALS = [
  { name: "Yellow Dal Tadka with Desi Ghee", price: 0, tag: "Standard" },
  { name: "Slow Cooked Dal Makhani", price: 20, tag: "Creamy" },
  { name: "Gujarati Sweet Kadhi", price: 10, tag: "Traditional" },
  { name: "South Indian Sambar", price: 10, tag: "Tangy" },
];

const ROTIS = [
  { name: "4x Soft Butter Tawa Phulkas", price: 0 },
  { name: "4x Plain Dry Rotis (Low Calorie)", price: 0 },
  { name: "3x Multigrain Wheat Rotis", price: 15 },
  { name: "2x Crispy Laccha Parathas", price: 25 },
];

const RICES = [
  { name: "Steamed Basmati Rice", price: 0 },
  { name: "Fragrant Jeera Rice", price: 10 },
  { name: "Healthy Brown Rice", price: 20 },
  { name: "Desi Veggie Pulao", price: 25 },
];

const ADDONS = [
  { name: "Gulab Jamun (2 pcs)", price: 25 },
  { name: "Boondi Raita (100ml)", price: 20 },
  { name: "Roasted Papad & Lemon Salad", price: 15 },
  { name: "Mango Pickle & Green Chutney", price: 10 },
];

const CustomTiffin = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [sabzi, setSabzi] = useState(SABZIS[0]);
  const [dal, setDal] = useState(DALS[0]);
  const [roti, setRoti] = useState(ROTIS[0]);
  const [rice, setRice] = useState(RICES[0]);
  const [selectedAddons, setSelectedAddons] = useState([ADDONS[0]]);

  const basePrice = 119;
  const addonTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const totalPrice = basePrice + sabzi.price + dal.price + roti.price + rice.price + addonTotal;

  const toggleAddon = (item) => {
    setSelectedAddons((prev) =>
      prev.some((a) => a.name === item.name)
        ? prev.filter((a) => a.name !== item.name)
        : [...prev, item]
    );
  };

  const handleAddToCart = () => {
    const customDish = {
      id: Date.now(),
      name: `Custom Thali (${sabzi.name.split(" ")[0]})`,
      price: totalPrice,
      image: sabzi.image || "./veg-thali.jpg",
      category: "Thali",
      type: "Veg",
      description: `${sabzi.name} + ${dal.name} + ${roti.name} + ${rice.name} + ${selectedAddons.map((a) => a.name).join(", ")}`,
    };

    addToCart(customDish);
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
            Build Your Own Tiffin
          </h2>
          <small style={{ color: "#777", fontSize: "11px" }}>Customize your daily homemade box</small>
        </div>
      </header>

      {/* Main Container */}
      <div style={{ padding: "16px", maxWidth: "560px", margin: "0 auto" }}>
        {/* Banner */}
        <div
          style={{
            background: "linear-gradient(135deg, #fff2e6, #ffe5d0)",
            border: "1px solid #ffd2b3",
            borderRadius: "16px",
            padding: "14px",
            marginBottom: "18px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <span style={{ fontSize: "32px" }}>👨‍🍳</span>
          <div>
            <strong style={{ fontSize: "14px", color: "#c2410c", display: "block" }}>
              Ghar Jaisa Swad, Aapki Choice Ka!
            </strong>
            <small style={{ fontSize: "12px", color: "#7c2d12" }}>
              Select your favorite sabzi, dal, roti, rice and sweet below.
            </small>
          </div>
        </div>

        {/* STEP 1: Sabzi */}
        <div style={{ background: "white", borderRadius: "16px", padding: "16px", marginBottom: "16px", border: "1px solid #eee" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
            <h3 style={{ margin: 0, fontSize: "15px", color: "#222" }}>
              1. Choose Main Sabzi
            </h3>
            <span style={{ fontSize: "11px", color: "orangered", fontWeight: 700 }}>Required</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {SABZIS.map((s) => {
              const isSelected = sabzi.name === s.name;
              return (
                <div
                  key={s.name}
                  onClick={() => setSabzi(s)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 14px",
                    borderRadius: "12px",
                    border: isSelected ? "1.5px solid orangered" : "1px solid #eee",
                    background: isSelected ? "#fff5ee" : "#fafafa",
                    cursor: "pointer",
                  }}
                >
                  <div>
                    <strong style={{ fontSize: "13px", color: "#222", display: "block" }}>
                      {s.name}
                    </strong>
                    <small style={{ fontSize: "11px", color: "#28a745" }}>{s.tag}</small>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontSize: "12px", fontWeight: 700, color: "#555" }}>
                      {s.price === 0 ? "Included" : `+₹${s.price}`}
                    </span>
                    <input
                      type="radio"
                      name="sabzi"
                      checked={isSelected}
                      onChange={() => setSabzi(s)}
                      style={{ accentColor: "orangered" }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* STEP 2: Dal */}
        <div style={{ background: "white", borderRadius: "16px", padding: "16px", marginBottom: "16px", border: "1px solid #eee" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
            <h3 style={{ margin: 0, fontSize: "15px", color: "#222" }}>
              2. Choose Dal / Lentil
            </h3>
            <span style={{ fontSize: "11px", color: "orangered", fontWeight: 700 }}>Required</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {DALS.map((d) => {
              const isSelected = dal.name === d.name;
              return (
                <div
                  key={d.name}
                  onClick={() => setDal(d)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 14px",
                    borderRadius: "12px",
                    border: isSelected ? "1.5px solid orangered" : "1px solid #eee",
                    background: isSelected ? "#fff5ee" : "#fafafa",
                    cursor: "pointer",
                  }}
                >
                  <strong style={{ fontSize: "13px", color: "#222" }}>{d.name}</strong>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontSize: "12px", fontWeight: 700, color: "#555" }}>
                      {d.price === 0 ? "Included" : `+₹${d.price}`}
                    </span>
                    <input
                      type="radio"
                      name="dal"
                      checked={isSelected}
                      onChange={() => setDal(d)}
                      style={{ accentColor: "orangered" }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* STEP 3: Roti */}
        <div style={{ background: "white", borderRadius: "16px", padding: "16px", marginBottom: "16px", border: "1px solid #eee" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
            <h3 style={{ margin: 0, fontSize: "15px", color: "#222" }}>
              3. Choose Bread / Rotis
            </h3>
            <span style={{ fontSize: "11px", color: "orangered", fontWeight: 700 }}>Required</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {ROTIS.map((r) => {
              const isSelected = roti.name === r.name;
              return (
                <div
                  key={r.name}
                  onClick={() => setRoti(r)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 14px",
                    borderRadius: "12px",
                    border: isSelected ? "1.5px solid orangered" : "1px solid #eee",
                    background: isSelected ? "#fff5ee" : "#fafafa",
                    cursor: "pointer",
                  }}
                >
                  <strong style={{ fontSize: "13px", color: "#222" }}>{r.name}</strong>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontSize: "12px", fontWeight: 700, color: "#555" }}>
                      {r.price === 0 ? "Included" : `+₹${r.price}`}
                    </span>
                    <input
                      type="radio"
                      name="roti"
                      checked={isSelected}
                      onChange={() => setRoti(r)}
                      style={{ accentColor: "orangered" }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* STEP 4: Rice */}
        <div style={{ background: "white", borderRadius: "16px", padding: "16px", marginBottom: "16px", border: "1px solid #eee" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
            <h3 style={{ margin: 0, fontSize: "15px", color: "#222" }}>
              4. Choose Rice Portion
            </h3>
            <span style={{ fontSize: "11px", color: "orangered", fontWeight: 700 }}>Required</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {RICES.map((rc) => {
              const isSelected = rice.name === rc.name;
              return (
                <div
                  key={rc.name}
                  onClick={() => setRice(rc)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 14px",
                    borderRadius: "12px",
                    border: isSelected ? "1.5px solid orangered" : "1px solid #eee",
                    background: isSelected ? "#fff5ee" : "#fafafa",
                    cursor: "pointer",
                  }}
                >
                  <strong style={{ fontSize: "13px", color: "#222" }}>{rc.name}</strong>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontSize: "12px", fontWeight: 700, color: "#555" }}>
                      {rc.price === 0 ? "Included" : `+₹${rc.price}`}
                    </span>
                    <input
                      type="radio"
                      name="rice"
                      checked={isSelected}
                      onChange={() => setRice(rc)}
                      style={{ accentColor: "orangered" }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* STEP 5: Add-ons & Sweets */}
        <div style={{ background: "white", borderRadius: "16px", padding: "16px", marginBottom: "16px", border: "1px solid #eee" }}>
          <h3 style={{ margin: "0 0 12px", fontSize: "15px", color: "#222" }}>
            5. Add Sweets & Sides (Optional)
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {ADDONS.map((ad) => {
              const isSelected = selectedAddons.some((a) => a.name === ad.name);
              return (
                <div
                  key={ad.name}
                  onClick={() => toggleAddon(ad)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 14px",
                    borderRadius: "12px",
                    border: isSelected ? "1.5px solid orangered" : "1px solid #eee",
                    background: isSelected ? "#fff5ee" : "#fafafa",
                    cursor: "pointer",
                  }}
                >
                  <strong style={{ fontSize: "13px", color: "#222" }}>{ad.name}</strong>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontSize: "12px", fontWeight: 700, color: "#c2410c" }}>
                      +₹{ad.price}
                    </span>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleAddon(ad)}
                      style={{ accentColor: "orangered" }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div
        style={{
          position: "fixed",
          bottom: "64px",
          left: 0,
          right: 0,
          background: "#ffffff",
          padding: "12px 16px",
          boxShadow: "0 -4px 15px rgba(0,0,0,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          zIndex: 99,
        }}
      >
        <div>
          <small style={{ fontSize: "10px", color: "#888", display: "block" }}>CUSTOM THALI PRICE</small>
          <strong style={{ fontSize: "18px", color: "#222" }}>₹{totalPrice}</strong>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          style={{
            background: "orangered",
            color: "white",
            border: "none",
            padding: "12px 24px",
            borderRadius: "12px",
            fontSize: "14px",
            fontWeight: 800,
            cursor: "pointer",
            boxShadow: "0 4px 15px rgba(255, 69, 0, 0.35)",
          }}
        >
          Add Custom Tiffin 🍱
        </button>
      </div>

      <Footer />
    </div>
  );
};

export default CustomTiffin;

