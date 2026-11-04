import React, { useState } from "react";
import {
  FaTimes,
  FaShieldAlt,
  FaCreditCard,
  FaQrcode,
  FaUniversity,
  FaMoneyBillWave,
  FaCheckCircle,
  FaSpinner,
  FaLock,
} from "react-icons/fa";

const PaymentModal = ({ isOpen, amount, onClose, onPaymentSuccess }) => {
  const [activeTab, setActiveTab] = useState("UPI"); // UPI, CARD, NETBANKING, COD
  const [upiMethod, setUpiMethod] = useState("GPay"); // GPay, PhonePe, Paytm, QR, Custom
  const [customUpi, setCustomUpi] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [txnId, setTxnId] = useState("");

  // Card fields
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardName, setCardName] = useState("");

  // Bank selection
  const [selectedBank, setSelectedBank] = useState("HDFC Bank");

  if (!isOpen) return null;

  const handleCardNumberChange = (e) => {
    let val = e.target.value.replace(/\D/g, "").slice(0, 16);
    val = val.replace(/(\d{4})/g, "$1 ").trim();
    setCardNumber(val);
  };

  const handleExpiryChange = (e) => {
    let val = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (val.length >= 3) {
      val = `${val.slice(0, 2)}/${val.slice(2)}`;
    }
    setCardExpiry(val);
  };

  const handleProcessPayment = () => {
    setIsProcessing(true);
    const generatedTxn = `TXN_${Math.floor(10000000 + Math.random() * 90000000)}`;
    setTxnId(generatedTxn);

    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);

      setTimeout(() => {
        let methodLabel = "Online Payment";
        if (activeTab === "UPI") {
          methodLabel = `UPI (${upiMethod})`;
        } else if (activeTab === "CARD") {
          methodLabel = `Card ending in ${cardNumber.slice(-4) || "4242"}`;
        } else if (activeTab === "NETBANKING") {
          methodLabel = `Net Banking (${selectedBank})`;
        } else if (activeTab === "COD") {
          methodLabel = "Cash on Delivery";
        }

        onPaymentSuccess(methodLabel, generatedTxn);
      }, 1200);
    }, 1800);
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.75)",
        zIndex: 100000,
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
          maxWidth: "480px",
          width: "100%",
          maxHeight: "92vh",
          overflowY: "auto",
          boxSizing: "border-box",
          boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
          animation: "scaleIn 0.2s ease",
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Processing State */}
        {isProcessing && (
          <div
            style={{
              padding: "60px 24px",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "60px",
                height: "60px",
                border: "4px solid #f3f3f3",
                borderTop: "4px solid orangered",
                borderRadius: "50%",
                animation: "spin 0.8s linear infinite",
                marginBottom: "20px",
              }}
            />
            <style>{`@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`}</style>
            <h3 style={{ margin: "0 0 8px", fontSize: "18px", color: "#222" }}>
              Contacting Payment Gateway...
            </h3>
            <p style={{ margin: 0, fontSize: "13px", color: "#777" }}>
              Please do not press back or refresh the page
            </p>
          </div>
        )}

        {/* Success State */}
        {isSuccess && (
          <div
            style={{
              padding: "50px 24px",
              textAlign: "center",
              animation: "scaleIn 0.3s ease",
            }}
          >
            <div
              style={{
                width: "72px",
                height: "72px",
                background: "#e8f5e9",
                color: "#2e7d32",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "36px",
                margin: "0 auto 16px",
              }}
            >
              <FaCheckCircle />
            </div>
            <h3 style={{ margin: "0 0 6px", fontSize: "20px", color: "#222" }}>
              Payment Authorized!
            </h3>
            <p style={{ margin: "0 0 8px", fontSize: "14px", color: "#2e7d32", fontWeight: 700 }}>
              Paid ₹{amount} Successfully
            </p>
            <small style={{ color: "#888", fontSize: "12px" }}>
              Transaction ID: #{txnId}
            </small>
          </div>
        )}

        {/* Normal Payment Form */}
        {!isProcessing && !isSuccess && (
          <>
            {/* Gateway Header */}
            <div
              style={{
                background: "linear-gradient(135deg, #1e293b, #0f172a)",
                color: "white",
                padding: "20px",
                borderRadius: "24px 24px 0 0",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", color: "#94a3b8" }}>
                  <FaShieldAlt color="#10b981" /> 256-BIT ENCRYPTED PAYMENT
                </div>
                <h3 style={{ margin: "4px 0 0", fontSize: "18px", fontWeight: 800 }}>
                  SHRIPRA Payment Gateway
                </h3>
              </div>

              <div style={{ textAlign: "right" }}>
                <small style={{ color: "#94a3b8", fontSize: "11px", display: "block" }}>
                  TOTAL TO PAY
                </small>
                <strong style={{ fontSize: "20px", color: "#f97316" }}>₹{amount}</strong>
              </div>
            </div>

            {/* Methods Navigation Tabs */}
            <div
              style={{
                display: "flex",
                borderBottom: "1px solid #eee",
                background: "#f8fafc",
                overflowX: "auto",
              }}
            >
              {[
                { id: "UPI", label: "UPI & QR" },
                { id: "CARD", label: "Cards" },
                { id: "NETBANKING", label: "NetBanking" },
                { id: "COD", label: "Cash on Delivery" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    flex: 1,
                    padding: "12px 8px",
                    background: "transparent",
                    border: "none",
                    borderBottom: activeTab === tab.id ? "2.5px solid orangered" : "none",
                    color: activeTab === tab.id ? "orangered" : "#64748b",
                    fontWeight: 700,
                    fontSize: "12px",
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab 1: UPI Options */}
            {activeTab === "UPI" && (
              <div style={{ padding: "20px" }}>
                <h4 style={{ margin: "0 0 12px", fontSize: "13px", color: "#333" }}>
                  Select UPI App:
                </h4>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px", marginBottom: "16px" }}>
                  {[
                    { id: "GPay", name: "Google Pay", icon: "🌐" },
                    { id: "PhonePe", name: "PhonePe", icon: "🟣" },
                    { id: "Paytm", name: "Paytm UPI", icon: "🔵" },
                    { id: "QR", name: "Scan QR Code", icon: "📷" },
                  ].map((app) => (
                    <div
                      key={app.id}
                      onClick={() => setUpiMethod(app.id)}
                      style={{
                        padding: "12px",
                        borderRadius: "12px",
                        border: upiMethod === app.id ? "2px solid orangered" : "1px solid #e2e8f0",
                        background: upiMethod === app.id ? "#fff5ee" : "#fff",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      <span style={{ fontSize: "18px" }}>{app.icon}</span>
                      <strong style={{ fontSize: "12px", color: "#333" }}>{app.name}</strong>
                    </div>
                  ))}
                </div>

                {upiMethod === "QR" ? (
                  <div style={{ textAlign: "center", padding: "12px", background: "#f8fafc", borderRadius: "12px" }}>
                    <div
                      style={{
                        width: "120px",
                        height: "120px",
                        background: "#fff",
                        border: "1px dashed #ccc",
                        margin: "0 auto 8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "36px",
                      }}
                    >
                      <FaQrcode color="#333" />
                    </div>
                    <small style={{ color: "#666", fontSize: "11px" }}>
                      Scan using any UPI App (GPay, PhonePe, Paytm)
                    </small>
                  </div>
                ) : (
                  <div>
                    <label style={{ fontSize: "11px", fontWeight: 700, color: "#64748b", display: "block", marginBottom: "4px" }}>
                      Or Enter UPI ID (VPA):
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 9876543210@paytm / name@okhdfcbank"
                      value={customUpi}
                      onChange={(e) => setCustomUpi(e.target.value)}
                      style={{
                        width: "100%",
                        padding: "10px 12px",
                        borderRadius: "10px",
                        border: "1px solid #cbd5e1",
                        fontSize: "13px",
                        boxSizing: "border-box",
                        outline: "none",
                      }}
                    />
                  </div>
                )}
              </div>
            )}

            {/* Tab 2: Credit / Debit Card */}
            {activeTab === "CARD" && (
              <div style={{ padding: "20px" }}>
                <div style={{ marginBottom: "12px" }}>
                  <label style={{ fontSize: "11px", fontWeight: 700, color: "#64748b", display: "block", marginBottom: "4px" }}>
                    CARD NUMBER
                  </label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    style={{
                      width: "100%",
                      padding: "11px 12px",
                      borderRadius: "10px",
                      border: "1px solid #cbd5e1",
                      fontSize: "14px",
                      boxSizing: "border-box",
                      letterSpacing: "1px",
                      outline: "none",
                    }}
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "12px" }}>
                  <div>
                    <label style={{ fontSize: "11px", fontWeight: 700, color: "#64748b", display: "block", marginBottom: "4px" }}>
                      EXPIRY (MM/YY)
                    </label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      value={cardExpiry}
                      onChange={handleExpiryChange}
                      style={{
                        width: "100%",
                        padding: "10px 12px",
                        borderRadius: "10px",
                        border: "1px solid #cbd5e1",
                        fontSize: "13px",
                        boxSizing: "border-box",
                        outline: "none",
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: "11px", fontWeight: 700, color: "#64748b", display: "block", marginBottom: "4px" }}>
                      CVV / CVC
                    </label>
                    <input
                      type="password"
                      maxLength={3}
                      placeholder="***"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ""))}
                      style={{
                        width: "100%",
                        padding: "10px 12px",
                        borderRadius: "10px",
                        border: "1px solid #cbd5e1",
                        fontSize: "13px",
                        boxSizing: "border-box",
                        outline: "none",
                      }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: "14px" }}>
                  <label style={{ fontSize: "11px", fontWeight: 700, color: "#64748b", display: "block", marginBottom: "4px" }}>
                    CARDHOLDER NAME
                  </label>
                  <input
                    type="text"
                    placeholder="Name as printed on card"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: "10px",
                      border: "1px solid #cbd5e1",
                      fontSize: "13px",
                      boxSizing: "border-box",
                      outline: "none",
                    }}
                  />
                </div>
              </div>
            )}

            {/* Tab 3: Net Banking */}
            {activeTab === "NETBANKING" && (
              <div style={{ padding: "20px" }}>
                <h4 style={{ margin: "0 0 10px", fontSize: "13px", color: "#333" }}>
                  Popular Banks:
                </h4>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px", marginBottom: "16px" }}>
                  {["HDFC Bank", "ICICI Bank", "State Bank of India", "Axis Bank", "Kotak Bank", "Punjab National Bank"].map(
                    (bank) => (
                      <div
                        key={bank}
                        onClick={() => setSelectedBank(bank)}
                        style={{
                          padding: "10px",
                          borderRadius: "10px",
                          border: selectedBank === bank ? "2px solid orangered" : "1px solid #e2e8f0",
                          background: selectedBank === bank ? "#fff5ee" : "#fff",
                          cursor: "pointer",
                          fontSize: "12px",
                          fontWeight: 700,
                          color: "#333",
                        }}
                      >
                        🏛️ {bank}
                      </div>
                    )
                  )}
                </div>
              </div>
            )}

            {/* Tab 4: Cash on Delivery */}
            {activeTab === "COD" && (
              <div style={{ padding: "24px 20px", textAlign: "center" }}>
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    background: "#ecfdf5",
                    color: "#059669",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "24px",
                    margin: "0 auto 12px",
                  }}
                >
                  <FaMoneyBillWave />
                </div>
                <h4 style={{ margin: "0 0 6px", fontSize: "16px", color: "#222" }}>
                  Cash On Delivery (COD)
                </h4>
                <p style={{ margin: 0, fontSize: "13px", color: "#64748b", lineHeight: 1.5 }}>
                  Pay ₹{amount} with Cash or UPI to the delivery rider when your warm meal arrives.
                </p>
              </div>
            )}

            {/* Modal Bottom Actions */}
            <div
              style={{
                padding: "16px 20px",
                borderTop: "1px solid #e2e8f0",
                display: "flex",
                gap: "10px",
              }}
            >
              <button
                type="button"
                onClick={onClose}
                style={{
                  flex: 1,
                  padding: "12px",
                  borderRadius: "12px",
                  background: "#f1f5f9",
                  border: "none",
                  fontWeight: 700,
                  fontSize: "13px",
                  color: "#475569",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleProcessPayment}
                style={{
                  flex: 2,
                  padding: "12px",
                  borderRadius: "12px",
                  background: "orangered",
                  border: "none",
                  fontWeight: 800,
                  fontSize: "14px",
                  color: "#ffffff",
                  cursor: "pointer",
                  boxShadow: "0 4px 15px rgba(255, 69, 0, 0.35)",
                }}
              >
                Pay ₹{amount} Securely
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PaymentModal;

