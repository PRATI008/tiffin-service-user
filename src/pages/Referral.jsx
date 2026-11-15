import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Footer from "../component/Footer";
import {
  FaArrowLeft,
  FaCopy,
  FaCheckCircle,
  FaWhatsapp,
  FaGift,
  FaUsers,
  FaRupeeSign,
  FaShareAlt,
  FaHourglassHalf,
} from "react-icons/fa";

const mockReferrals = [
  {
    id: 1,
    name: "Priya Sharma",
    date: "10 Nov 2024",
    status: "Rewarded",
    amount: "₹100",
  },
  {
    id: 2,
    name: "Rahul Verma",
    date: "5 Nov 2024",
    status: "Rewarded",
    amount: "₹100",
  },
  {
    id: 3,
    name: "Anjali Mehta",
    date: "1 Nov 2024",
    status: "Pending",
    amount: "₹100",
  },
];

const steps = [
  {
    icon: "📤",
    title: "Share Your Code",
    desc: "Send your unique referral code to friends & family",
  },
  {
    icon: "🛒",
    title: "Friend Places Order",
    desc: "Your friend signs up and places their first tiffin order",
  },
  {
    icon: "💰",
    title: "Both Get ₹100",
    desc: "You and your friend each get ₹100 wallet cash instantly",
  },
];

export default function Referral() {
  const navigate = useNavigate();
  const { userProfile, showToast } = useCart();
  const [codeCopied, setCodeCopied] = useState(false);

  const referralCode =
    (userProfile && userProfile.referralCode) || "SHRIPRA100";

  const handleCopyCode = () => {
    navigator.clipboard.writeText(referralCode).catch(() => {});
    showToast(`Code ${referralCode} copied! 🎉`, "success");
    setCodeCopied(true);
    setTimeout(() => setCodeCopied(false), 2500);
  };

  const handleWhatsAppShare = () => {
    const msg = encodeURIComponent(
      `🍱 Hey! I'm using SHRIPRA for delicious home-style tiffin delivery. Use my referral code *${referralCode}* on your first order and we both get ₹100 off! Download & order now 👉 https://shripra.app`
    );
    window.open(`https://wa.me/?text=${msg}`, "_blank");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f7f7f7",
        fontFamily: "'Segoe UI', sans-serif",
        paddingBottom: "80px",
      }}
    >
      {/* Header */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: "#ff5a00",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          padding: "14px 16px",
          boxShadow: "0 2px 8px rgba(255,90,0,0.18)",
        }}
      >
        <button
          onClick={() => navigate(-1)}
          style={{
            background: "rgba(255,255,255,0.2)",
            border: "none",
            borderRadius: "50%",
            width: "36px",
            height: "36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "#fff",
            fontSize: "16px",
          }}
        >
          <FaArrowLeft />
        </button>
        <h1
          style={{
            margin: 0,
            fontSize: "18px",
            fontWeight: 700,
            color: "#fff",
          }}
        >
          Refer &amp; Earn
        </h1>
      </div>

      {/* Hero Section */}
      <div
        style={{
          margin: "16px",
          borderRadius: "18px",
          background: "linear-gradient(135deg, #ff5a00 0%, #ff8c42 100%)",
          padding: "28px 20px",
          textAlign: "center",
          color: "#fff",
          boxShadow: "0 4px 18px rgba(255,90,0,0.25)",
        }}
      >
        <div
          style={{
            fontSize: "52px",
            marginBottom: "10px",
          }}
        >
          🎁
        </div>
        <div
          style={{
            display: "inline-block",
            background: "rgba(255,255,255,0.18)",
            borderRadius: "50px",
            padding: "6px 20px",
            marginBottom: "10px",
          }}
        >
          <span style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "1px", textTransform: "uppercase" }}>
            Earn Per Referral
          </span>
        </div>
        <div
          style={{
            fontSize: "52px",
            fontWeight: 900,
            lineHeight: 1,
            marginBottom: "6px",
          }}
        >
          ₹100
        </div>
        <div style={{ fontSize: "14px", opacity: 0.9 }}>
          For you &amp; your friend — every single time!
        </div>
        {/* WhatsApp Share Hero Button */}
        <button
          onClick={handleWhatsAppShare}
          style={{
            marginTop: "18px",
            background: "#25D366",
            color: "#fff",
            border: "none",
            borderRadius: "50px",
            padding: "11px 28px",
            fontSize: "15px",
            fontWeight: 700,
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            boxShadow: "0 4px 12px rgba(37,211,102,0.4)",
          }}
        >
          <FaWhatsapp style={{ fontSize: "18px" }} />
          Share via WhatsApp
        </button>
      </div>

      {/* Stats Card */}
      <div
        style={{
          margin: "0 16px 16px",
          backgroundColor: "#fff",
          borderRadius: "14px",
          padding: "16px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.07)",
        }}
      >
        <h3
          style={{
            margin: "0 0 14px",
            fontSize: "15px",
            fontWeight: 700,
            color: "#222",
          }}
        >
          Your Referral Stats
        </h3>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "10px",
          }}
        >
          {[
            { icon: <FaUsers />, label: "Total Referred", value: "3 Friends", color: "#6366f1" },
            { icon: <FaGift />, label: "Total Earned", value: "₹300", color: "#22c55e" },
            { icon: <FaHourglassHalf />, label: "Pending", value: "₹100", color: "#f59e0b" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                flex: 1,
                textAlign: "center",
                padding: "12px 8px",
                borderRadius: "10px",
                backgroundColor: "#f9f9f9",
              }}
            >
              <div
                style={{
                  color: stat.color,
                  fontSize: "20px",
                  marginBottom: "6px",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                {stat.icon}
              </div>
              <div
                style={{
                  fontWeight: 800,
                  fontSize: "16px",
                  color: "#222",
                  marginBottom: "2px",
                }}
              >
                {stat.value}
              </div>
              <div style={{ fontSize: "11px", color: "#888" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Referral Code Card */}
      <div
        style={{
          margin: "0 16px 16px",
          backgroundColor: "#fff",
          borderRadius: "14px",
          padding: "16px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.07)",
        }}
      >
        <h3
          style={{
            margin: "0 0 12px",
            fontSize: "15px",
            fontWeight: 700,
            color: "#222",
          }}
        >
          Your Referral Code
        </h3>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            background: "#fff4f0",
            borderRadius: "10px",
            padding: "12px 14px",
            border: "2px dashed #ff5a00",
          }}
        >
          <span
            style={{
              flex: 1,
              fontWeight: 800,
              fontSize: "20px",
              color: "#ff5a00",
              letterSpacing: "2px",
            }}
          >
            {referralCode}
          </span>
          <button
            onClick={handleCopyCode}
            style={{
              background: codeCopied ? "#22c55e" : "#ff5a00",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              padding: "8px 14px",
              fontSize: "13px",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              transition: "background 0.2s",
            }}
          >
            {codeCopied ? <FaCheckCircle /> : <FaCopy />}
            {codeCopied ? "Copied!" : "Copy"}
          </button>
          <button
            onClick={handleWhatsAppShare}
            style={{
              background: "#25D366",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              padding: "8px 14px",
              fontSize: "13px",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <FaShareAlt />
            Share
          </button>
        </div>
      </div>

      {/* How It Works */}
      <div
        style={{
          margin: "0 16px 16px",
          backgroundColor: "#fff",
          borderRadius: "14px",
          padding: "16px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.07)",
        }}
      >
        <h3
          style={{
            margin: "0 0 16px",
            fontSize: "15px",
            fontWeight: 700,
            color: "#222",
          }}
        >
          How It Works
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {steps.map((step, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "14px",
              }}
            >
              <div
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  background: "#fff4f0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "20px",
                  flexShrink: 0,
                  border: "2px solid #ffe0d0",
                }}
              >
                {step.icon}
              </div>
              <div style={{ paddingTop: "4px" }}>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: "14px",
                    color: "#222",
                    marginBottom: "2px",
                  }}
                >
                  Step {i + 1}: {step.title}
                </div>
                <div style={{ fontSize: "12px", color: "#666", lineHeight: 1.4 }}>
                  {step.desc}
                </div>
              </div>
              {i < steps.length - 1 && (
                <div
                  style={{
                    position: "absolute",
                    left: "36px",
                    width: "2px",
                    height: "14px",
                    background: "#ffe0d0",
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Recent Referrals */}
      <div
        style={{
          margin: "0 16px 16px",
          backgroundColor: "#fff",
          borderRadius: "14px",
          padding: "16px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.07)",
        }}
      >
        <h3
          style={{
            margin: "0 0 14px",
            fontSize: "15px",
            fontWeight: 700,
            color: "#222",
          }}
        >
          Recent Referrals
        </h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {mockReferrals.map((ref) => (
            <div
              key={ref.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "10px 12px",
                borderRadius: "10px",
                backgroundColor: "#f9f9f9",
                border: "1px solid #f0f0f0",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "50%",
                    background: ref.status === "Rewarded" ? "#dcfce7" : "#fef3c7",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "16px",
                  }}
                >
                  {ref.status === "Rewarded" ? "✅" : "⏳"}
                </div>
                <div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: "14px",
                      color: "#222",
                    }}
                  >
                    {ref.name}
                  </div>
                  <div style={{ fontSize: "11px", color: "#888" }}>
                    {ref.date}
                  </div>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: "15px",
                    color: ref.status === "Rewarded" ? "#22c55e" : "#f59e0b",
                  }}
                >
                  {ref.amount}
                </div>
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: 600,
                    color: "#fff",
                    background: ref.status === "Rewarded" ? "#22c55e" : "#f59e0b",
                    padding: "2px 8px",
                    borderRadius: "20px",
                  }}
                >
                  {ref.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
