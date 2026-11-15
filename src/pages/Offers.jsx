import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaTag,
  FaCopy,
  FaCheck,
  FaShoppingBag,
} from "react-icons/fa";
import { useCart } from "../context/CartContext";
import Footer from "../component/Footer";

const OFFERS = [
  {
    code: "SHRIPRA20",
    title: "20% OFF on All Orders",
    desc: "Get flat 20% off (up to ₹60) on all tiffin orders above ₹100",
    discount: "20% OFF",
    maxDiscount: "Save up to ₹60",
    validTill: "30 Nov 2026",
    color: "#fff0e6",
    borderColor: "#ffd4b8",
    badge: "🔥 Most Popular",
    badgeColor: "orangered",
  },
  {
    code: "WELCOME50",
    title: "₹50 OFF for New Users",
    desc: "New user special discount on your first order. No minimum order required.",
    discount: "₹50 OFF",
    maxDiscount: "No minimum order",
    validTill: "31 Dec 2026",
    color: "#f0fdf4",
    borderColor: "#bbf7d0",
    badge: "🎉 New User",
    badgeColor: "#16a34a",
  },
  {
    code: "MONTHLY25",
    title: "25% OFF on Monthly Plans",
    desc: "Subscribe to any 30-day meal plan and save 25%. Includes free daily delivery.",
    discount: "25% OFF",
    maxDiscount: "Save up to ₹825",
    validTill: "31 Dec 2026",
    color: "#eff6ff",
    borderColor: "#bfdbfe",
    badge: "📦 Subscription",
    badgeColor: "#1d4ed8",
  },
  {
    code: "LUNCH15",
    title: "15% OFF on Lunch Orders",
    desc: "Order any lunch between 11AM - 2PM and get 15% off. Fresh piping hot delivery!",
    discount: "15% OFF",
    maxDiscount: "Valid 11AM-2PM only",
    validTill: "30 Nov 2026",
    color: "#fffbeb",
    borderColor: "#fde68a",
    badge: "☀️ Lunch Special",
    badgeColor: "#d97706",
  },
  {
    code: "REFER100",
    title: "₹100 Referral Bonus",
    desc: "Refer a friend using your code. Both of you get ₹100 wallet cash on their first order.",
    discount: "₹100 Each",
    maxDiscount: "Unlimited referrals",
    validTill: "Ongoing",
    color: "#fdf4ff",
    borderColor: "#e9d5ff",
    badge: "🤝 Referral",
    badgeColor: "#7c3aed",
  },
  {
    code: "TIFFIN10",
    title: "₹10 OFF on Small Orders",
    desc: "Get ₹10 off on any order above ₹80. Perfect for quick daily tiffin orders.",
    discount: "₹10 OFF",
    maxDiscount: "Min order ₹80",
    validTill: "30 Nov 2026",
    color: "#fff9f0",
    borderColor: "#fed7aa",
    badge: "🍱 Daily Deal",
    badgeColor: "#ea580c",
  },
];

const Offers = () => {
  const navigate = useNavigate();
  const { showToast } = useCart();
  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopy = (code) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopiedCode(code);
    showToast(`Code ${code} copied! 🎉`, "success");
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#fffaf5", paddingBottom: "80px" }}>
      <header
        style={{
          position: "sticky", top: 0, zIndex: 100,
          background: "#ffffff", borderBottom: "1px solid #eee",
          height: "62px", display: "flex", alignItems: "center",
          padding: "0 16px", gap: "12px",
          boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
        }}
      >
        <button
          type="button" onClick={() => navigate(-1)}
          style={{
            background: "#f5f5f5", border: "none", borderRadius: "50%",
            width: "36px", height: "36px", display: "flex",
            alignItems: "center", justifyContent: "center", cursor: "pointer",
          }}
        >
          <FaArrowLeft />
        </button>
        <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 800, color: "#222" }}>
          Offers & Deals
        </h2>
        <span style={{ marginLeft: "auto", background: "#fff0e6", color: "orangered", fontSize: "11px", fontWeight: 800, padding: "4px 10px", borderRadius: "20px" }}>
          {OFFERS.length} Active
        </span>
      </header>

      {/* Hero Banner */}
      <div style={{ margin: "14px 16px", background: "linear-gradient(135deg, #ff5722, #ff8c00)", borderRadius: "16px", padding: "20px", color: "#fff", position: "relative", overflow: "hidden" }}>
        <span style={{ fontSize: "12px", fontWeight: 700, opacity: 0.85 }}>🎁 EXCLUSIVE DEALS</span>
        <h2 style={{ margin: "4px 0 6px", fontSize: "22px", fontWeight: 900 }}>Save More on Every Meal!</h2>
        <p style={{ margin: 0, fontSize: "13px", opacity: 0.9 }}>Use these coupons at checkout for extra savings.</p>
        <div style={{ position: "absolute", right: "-10px", bottom: "-10px", fontSize: "80px", opacity: 0.15 }}>🍱</div>
      </div>

      {/* Offers List */}
      <div style={{ padding: "0 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
        {OFFERS.map((offer) => (
          <div key={offer.code} style={{ background: offer.color, borderRadius: "16px", border: `1.5px dashed ${offer.borderColor}`, padding: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
              <span style={{ background: "rgba(255,255,255,0.7)", color: offer.badgeColor, fontSize: "10px", fontWeight: 800, padding: "3px 8px", borderRadius: "20px" }}>
                {offer.badge}
              </span>
              <span style={{ fontSize: "22px", fontWeight: 900, color: offer.badgeColor }}>{offer.discount}</span>
            </div>

            <h3 style={{ margin: "0 0 4px", fontSize: "15px", fontWeight: 800, color: "#222" }}>{offer.title}</h3>
            <p style={{ margin: "0 0 10px", fontSize: "12px", color: "#555", lineHeight: 1.5 }}>{offer.desc}</p>

            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#777", marginBottom: "14px" }}>
              <span>✨ {offer.maxDiscount}</span>
              <span>Valid till: {offer.validTill}</span>
            </div>

            <div style={{ background: "rgba(255,255,255,0.8)", borderRadius: "10px", padding: "10px 14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <small style={{ color: "#888", fontSize: "10px", display: "block" }}>COUPON CODE</small>
                <strong style={{ fontSize: "15px", letterSpacing: "1px", color: "#222" }}>{offer.code}</strong>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  type="button" onClick={() => handleCopy(offer.code)}
                  style={{ padding: "7px 12px", borderRadius: "8px", background: copiedCode === offer.code ? "#16a34a" : "white", color: copiedCode === offer.code ? "white" : "#555", border: "1px solid #ddd", fontWeight: 700, fontSize: "12px", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}
                >
                  {copiedCode === offer.code ? <FaCheck /> : <FaCopy />}
                  {copiedCode === offer.code ? "Copied!" : "Copy"}
                </button>
                <button
                  type="button" onClick={() => navigate("/cart")}
                  style={{ padding: "7px 12px", borderRadius: "8px", background: "orangered", color: "white", border: "none", fontWeight: 700, fontSize: "12px", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}
                >
                  <FaShoppingBag /> Apply
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default Offers;
