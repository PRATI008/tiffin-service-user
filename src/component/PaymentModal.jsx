import React, { useState } from "react";
import {
  FaTimes,
  FaShieldAlt,
  FaCreditCard,
  FaMoneyBillWave,
  FaCheckCircle,
  FaSpinner,
  FaLock,
} from "react-icons/fa";
import api from "../services/api";

const loadRazorpayScript = () =>
  new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

const PaymentModal = ({ isOpen, amount, onClose, onPaymentSuccess }) => {
  const [activeTab, setActiveTab] = useState("ONLINE"); // ONLINE | COD
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [txnId, setTxnId] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const completeSuccess = (methodLabel, transactionId) => {
    setTxnId(transactionId);
    setIsProcessing(false);
    setIsSuccess(true);
    setTimeout(() => {
      onPaymentSuccess(methodLabel, transactionId);
      setIsSuccess(false);
    }, 1200);
  };

  const handlePay = async () => {
    setErrorMsg("");
    setIsProcessing(true);

    if (activeTab === "COD") {
      setTimeout(() => {
        completeSuccess("Cash on Delivery", `COD_${Date.now()}`);
      }, 600);
      return;
    }

    try {
      const { data } = await api.post("/payment/create-order", { amount });
      if (!data?.success) throw new Error(data?.message || "Could not initiate payment");

      if (data.testMode || !data.keyId) {
        const verifyRes = await api.post("/payment/verify", { testMode: true });
        completeSuccess("Online Payment (Razorpay)", verifyRes.data.transactionId);
        return;
      }

      const loaded = await loadRazorpayScript();
      if (!loaded) throw new Error("Failed to load Razorpay Checkout");

      const user = JSON.parse(localStorage.getItem("shripra_user") || "{}");
      const options = {
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: "SHRIPRA Tiffin Service",
        description: "Fresh Homemade Tiffin Order",
        order_id: data.orderId,
        prefill: {
          name: user.name || "SHRIPRA Customer",
          email: user.email || "customer@shripra.com",
          contact: (user.phone || "9876543210").replace(/\D/g, "").slice(-10),
        },
        handler: async (response) => {
          const verifyRes = await api.post("/payment/verify", response);
          if (verifyRes.data?.success) {
            completeSuccess("Online Payment (Razorpay)", verifyRes.data.transactionId);
          } else {
            setIsProcessing(false);
            setErrorMsg("Payment verification failed");
          }
        },
        modal: {
          ondismiss: () => setIsProcessing(false),
        },
        theme: { color: "#ff6b00" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      setIsProcessing(false);
      setErrorMsg(err.response?.data?.message || err.message || "Payment failed");
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.55)",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          background: "#fff",
          borderRadius: 18,
          overflow: "hidden",
          boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
        }}
      >
        {/* Header */}
        <div
          style={{
            background: "#1e293b",
            color: "#fff",
            padding: "16px 18px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <div style={{ fontSize: "0.72rem", color: "#4ade80", display: "flex", alignItems: "center", gap: 5, fontWeight: 700 }}>
              <FaShieldAlt /> RAZORPAY SECURED
            </div>
            <div style={{ fontSize: "1.08rem", fontWeight: 700, marginTop: 2 }}>
              SHRIPRA Payment
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "0.7rem", opacity: 0.75 }}>TOTAL TO PAY</div>
            <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "#fb923c" }}>₹{amount}</div>
          </div>
        </div>

        {isSuccess ? (
          <div style={{ padding: 36, textAlign: "center" }}>
            <FaCheckCircle size={48} color="#16a34a" />
            <h3 style={{ margin: "12px 0 6px" }}>Payment Successful!</h3>
            <p style={{ fontSize: "0.84rem", color: "#6b7280", margin: 0 }}>Txn ID: {txnId}</p>
          </div>
        ) : (
          <div style={{ padding: 18 }}>
            {/* 2 Tabs: Online Payment & Cash on Delivery */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
              <button
                type="button"
                onClick={() => setActiveTab("ONLINE")}
                style={{
                  padding: "12px 10px",
                  borderRadius: 12,
                  border: activeTab === "ONLINE" ? "2px solid #f47721" : "1px solid #e5e7eb",
                  background: activeTab === "ONLINE" ? "#fff7ed" : "#fff",
                  color: activeTab === "ONLINE" ? "#ea580c" : "#374151",
                  fontWeight: 700,
                  fontSize: "0.86rem",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
              >
                <FaCreditCard /> Online Payment
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("COD")}
                style={{
                  padding: "12px 10px",
                  borderRadius: 12,
                  border: activeTab === "COD" ? "2px solid #f47721" : "1px solid #e5e7eb",
                  background: activeTab === "COD" ? "#fff7ed" : "#fff",
                  color: activeTab === "COD" ? "#ea580c" : "#374151",
                  fontWeight: 700,
                  fontSize: "0.86rem",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
              >
                <FaMoneyBillWave /> Cash on Delivery
              </button>
            </div>

            {activeTab === "ONLINE" ? (
              <div style={{ background: "#fffaf5", border: "1px solid #fed7aa", borderRadius: 12, padding: 14, marginBottom: 16, fontSize: "0.85rem", color: "#374151" }}>
                <strong>All Banking Options via Razorpay:</strong>
                <div style={{ marginTop: 6, color: "#6b7280", lineHeight: 1.5 }}>
                  UPI (GPay, PhonePe, Paytm), Credit/Debit Cards, NetBanking & Wallets.
                </div>
              </div>
            ) : (
              <div style={{ background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 12, padding: 14, marginBottom: 16, fontSize: "0.85rem", color: "#374151" }}>
                <strong>Cash on Delivery:</strong>
                <div style={{ marginTop: 6, color: "#6b7280" }}>
                  Pay ₹{amount} in cash when your tiffin arrives.
                </div>
              </div>
            )}

            {errorMsg && (
              <div style={{ background: "#fee2e2", color: "#dc2626", padding: "8px 12px", borderRadius: 8, fontSize: "0.82rem", marginBottom: 12 }}>
                {errorMsg}
              </div>
            )}

            <div style={{ display: "flex", gap: 10 }}>
              <button
                type="button"
                onClick={onClose}
                disabled={isProcessing}
                style={{
                  flex: 1,
                  padding: "12px",
                  borderRadius: 12,
                  border: "1px solid #e5e7eb",
                  background: "#f3f4f6",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                <FaTimes /> Cancel
              </button>
              <button
                type="button"
                onClick={handlePay}
                disabled={isProcessing}
                style={{
                  flex: 2,
                  padding: "12px",
                  borderRadius: 12,
                  border: "none",
                  background: "linear-gradient(135deg, #ff6b00, #ff4500)",
                  color: "#fff",
                  fontWeight: 700,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
              >
                {isProcessing ? (
                  <>
                    <FaSpinner className="spin" /> Processing...
                  </>
                ) : (
                  <>
                    <FaLock /> {activeTab === "COD" ? `Confirm ₹${amount} COD` : `Pay ₹${amount} via Razorpay`}
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentModal;
