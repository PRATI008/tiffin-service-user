import React, { useState, useEffect } from "react";
import { FaTimes, FaMobileAlt, FaLock, FaUser, FaCheckCircle, FaArrowRight, FaRedo } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { authAPI } from "../services/api";

const AuthModal = () => {
  const { authModalOpen, setAuthModalOpen, loginUser, showToast, isBackendOnline } = useCart();

  const [step, setStep] = useState("PHONE"); // PHONE, OTP
  const [phoneNumber, setPhoneNumber] = useState("");
  const [userName, setUserName] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [isNewUser, setIsNewUser] = useState(false);
  const [receivedOtp, setReceivedOtp] = useState("1234");
  const [resendTimer, setResendTimer] = useState(30);
  const [loading, setLoading] = useState(false);

  // Timer countdown for resending OTP
  useEffect(() => {
    let interval = null;
    if (step === "OTP" && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, resendTimer]);

  if (!authModalOpen) return null;

  // 1. Send OTP Handler
  const handleSendOtp = async (e) => {
    e.preventDefault();
    const cleanNumber = phoneNumber.replace(/\D/g, "");
    if (cleanNumber.length !== 10) {
      showToast("Please enter a valid 10-digit mobile number", "error");
      return;
    }

    setLoading(true);
    try {
      if (isBackendOnline) {
        const response = await authAPI.sendOtp(cleanNumber);
        if (response.data?.otp) {
          setReceivedOtp(response.data.otp);
          showToast(`OTP Sent to +91 ${cleanNumber} 📲 (Code: ${response.data.otp})`, "success");
        } else {
          setReceivedOtp("1234");
          showToast("OTP sent: 1234 (Demo Mode) 📲", "info");
        }
      } else {
        // Dynamic fallback OTP if backend is offline
        const randomOtp = Math.floor(1000 + Math.random() * 9000).toString();
        setReceivedOtp(randomOtp);
        showToast(`OTP Sent: ${randomOtp} 📲`, "success");
      }
      setStep("OTP");
      setResendTimer(30);
      setOtp(["", "", "", ""]);
    } catch (err) {
      // Fallback
      setReceivedOtp("1234");
      setStep("OTP");
      showToast("OTP sent: 1234 📲", "info");
    } finally {
      setLoading(false);
    }
  };

  // 2. Resend OTP Handler
  const handleResendOtp = async () => {
    if (resendTimer > 0) return;
    setLoading(true);
    try {
      const cleanNumber = phoneNumber.replace(/\D/g, "");
      if (isBackendOnline) {
        const response = await authAPI.sendOtp(cleanNumber);
        if (response.data?.otp) {
          setReceivedOtp(response.data.otp);
          showToast(`New OTP sent: ${response.data.otp} 📲`, "success");
        }
      } else {
        const newCode = Math.floor(1000 + Math.random() * 9000).toString();
        setReceivedOtp(newCode);
        showToast(`New OTP sent: ${newCode} 📲`, "info");
      }
      setResendTimer(30);
    } catch (e) {
      showToast("OTP resent: 1234", "info");
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index, value) => {
    if (value.length > 1) value = value.slice(-1);
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-box-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  // 3. Verify OTP Handler
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const entered = otp.join("");
    if (entered.length < 4) {
      showToast("Please enter all 4 digits of OTP", "error");
      return;
    }

    setLoading(true);
    try {
      const cleanPhone = `+91 ${phoneNumber.replace(/\D/g, "")}`;

      if (isBackendOnline) {
        const verifyRes = await authAPI.verifyOtp({
          phone: cleanPhone,
          otp: entered,
          name: userName.trim() || undefined,
        });

        if (verifyRes.data?.user) {
          loginUser(verifyRes.data.user);
          showToast("Phone verified successfully! 🎉", "success");
        } else {
          loginUser({
            name: userName.trim() || "Gourav Sharma",
            phone: cleanPhone,
            email: `${(userName.trim() || "customer").toLowerCase().replace(/\s+/g, "")}@example.com`,
          });
        }
      } else {
        // Offline verification check
        if (entered !== receivedOtp && entered !== "1234") {
          showToast("Incorrect OTP entered. Please check again!", "error");
          setLoading(false);
          return;
        }

        loginUser({
          name: userName.trim() || "Gourav Sharma",
          phone: cleanPhone,
          email: `${(userName.trim() || "customer").toLowerCase().replace(/\s+/g, "")}@example.com`,
        });
      }

      // Reset form on success
      setStep("PHONE");
      setPhoneNumber("");
      setUserName("");
      setOtp(["", "", "", ""]);
      setAuthModalOpen(false);
    } catch (err) {
      const errMsg = err.response?.data?.message || "Invalid OTP code";
      showToast(errMsg, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemoLogin = () => {
    loginUser({
      name: "Gourav Sharma",
      phone: "+91 98765 43210",
      email: "gourav.sharma@example.com",
    });
    setAuthModalOpen(false);
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0, 0, 0, 0.65)",
        zIndex: 100000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
      onClick={() => setAuthModalOpen(false)}
    >
      <div
        style={{
          background: "#ffffff",
          borderRadius: "24px",
          maxWidth: "400px",
          width: "100%",
          padding: "26px",
          boxSizing: "border-box",
          animation: "scaleIn 0.25s ease",
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={() => setAuthModalOpen(false)}
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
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
          aria-label="Close"
        >
          <FaTimes />
        </button>

        {/* Brand Logo & Title */}
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              background: "#fff0e6",
              color: "orangered",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              margin: "0 auto 10px",
            }}
          >
            🍱
          </div>
          <h2 style={{ margin: 0, fontSize: "20px", color: "#222" }}>
            {step === "PHONE" ? "Login to SHRIPRA" : "Verify Mobile Number"}
          </h2>
          <small style={{ color: "#777", fontSize: "12px" }}>
            {step === "PHONE"
              ? "Fresh homemade tiffins delivered to your doorstep"
              : `Enter 4-digit verification code sent to +91 ${phoneNumber}`}
          </small>
        </div>

        {/* STEP 1: Phone & Name Input */}
        {step === "PHONE" && (
          <form onSubmit={handleSendOtp}>
            <div style={{ marginBottom: "14px" }}>
              <label style={{ fontSize: "12px", fontWeight: 700, color: "#555", display: "block", marginBottom: "4px" }}>
                Mobile Number
              </label>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  border: "1.5px solid #eee",
                  borderRadius: "12px",
                  padding: "0 12px",
                  background: "#fafafa",
                }}
              >
                <span style={{ fontSize: "13px", fontWeight: 700, color: "#555", marginRight: "8px" }}>
                  🇮🇳 +91
                </span>
                <input
                  type="tel"
                  maxLength={10}
                  placeholder="Enter 10 digit number"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ""))}
                  required
                  style={{
                    border: "none",
                    outline: "none",
                    padding: "12px 0",
                    fontSize: "14px",
                    background: "transparent",
                    width: "100%",
                  }}
                />
              </div>
            </div>

            {isNewUser && (
              <div style={{ marginBottom: "14px" }}>
                <label style={{ fontSize: "12px", fontWeight: 700, color: "#555", display: "block", marginBottom: "4px" }}>
                  Your Name
                </label>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    border: "1.5px solid #eee",
                    borderRadius: "12px",
                    padding: "0 12px",
                    background: "#fafafa",
                  }}
                >
                  <FaUser color="#888" style={{ marginRight: "8px" }} />
                  <input
                    type="text"
                    placeholder="Enter full name"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    required
                    style={{
                      border: "none",
                      outline: "none",
                      padding: "12px 0",
                      fontSize: "14px",
                      background: "transparent",
                      width: "100%",
                    }}
                  />
                </div>
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
              <span
                onClick={() => setIsNewUser(!isNewUser)}
                style={{ fontSize: "12px", color: "orangered", fontWeight: 700, cursor: "pointer" }}
              >
                {isNewUser ? "Already registered? Login" : "New user? Create Account"}
              </span>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "13px",
                background: "orangered",
                color: "white",
                border: "none",
                borderRadius: "12px",
                fontWeight: 800,
                fontSize: "14px",
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.8 : 1,
                boxShadow: "0 4px 15px rgba(255, 69, 0, 0.3)",
              }}
            >
              {loading ? "Sending OTP..." : "Get OTP"} <FaArrowRight style={{ marginLeft: "4px" }} />
            </button>

            {/* One click Demo Account */}
            <div style={{ marginTop: "16px", textAlign: "center" }}>
              <button
                type="button"
                onClick={handleQuickDemoLogin}
                style={{
                  background: "#fff0e6",
                  color: "orangered",
                  border: "1px dashed orangered",
                  padding: "8px 16px",
                  borderRadius: "10px",
                  fontSize: "12px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                ⚡ 1-Click Instant Login
              </button>
            </div>
          </form>
        )}

        {/* STEP 2: OTP Verification */}
        {step === "OTP" && (
          <form onSubmit={handleVerifyOtp}>
            <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginBottom: "16px" }}>
              {[0, 1, 2, 3].map((idx) => (
                <input
                  key={idx}
                  id={`otp-box-${idx}`}
                  type="text"
                  maxLength={1}
                  value={otp[idx]}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  style={{
                    width: "48px",
                    height: "52px",
                    borderRadius: "12px",
                    border: "1.5px solid orangered",
                    textAlign: "center",
                    fontSize: "20px",
                    fontWeight: 800,
                    outline: "none",
                    background: "#fffaf5",
                  }}
                />
              ))}
            </div>

            {/* OTP Banner Box */}
            <div
              style={{
                background: "#f0fdf4",
                border: "1px solid #bbf7d0",
                borderRadius: "12px",
                padding: "10px 14px",
                marginBottom: "16px",
                textAlign: "center",
                fontSize: "13px",
              }}
            >
              <span style={{ color: "#166534" }}>
                Sent Code: <strong style={{ color: "#15803d", fontSize: "16px" }}>{receivedOtp}</strong>
              </span>
              <button
                type="button"
                onClick={() => setOtp(receivedOtp.split(""))}
                style={{
                  background: "#16a34a",
                  color: "white",
                  border: "none",
                  padding: "4px 10px",
                  borderRadius: "6px",
                  fontSize: "11px",
                  fontWeight: 700,
                  marginLeft: "10px",
                  cursor: "pointer",
                }}
              >
                Auto Fill
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "13px",
                background: "orangered",
                color: "white",
                border: "none",
                borderRadius: "12px",
                fontWeight: 800,
                fontSize: "14px",
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.8 : 1,
              }}
            >
              {loading ? "Verifying..." : "Verify & Login"}
            </button>

            {/* Resend & Edit number options */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: "16px",
                fontSize: "12px",
              }}
            >
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={resendTimer > 0}
                style={{
                  background: "none",
                  border: "none",
                  color: resendTimer > 0 ? "#999" : "orangered",
                  fontWeight: 700,
                  cursor: resendTimer > 0 ? "not-allowed" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <FaRedo size={11} /> {resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : "Resend OTP"}
              </button>

              <span
                onClick={() => setStep("PHONE")}
                style={{ color: "#666", textDecoration: "underline", cursor: "pointer", fontWeight: 600 }}
              >
                Change Number
              </span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
