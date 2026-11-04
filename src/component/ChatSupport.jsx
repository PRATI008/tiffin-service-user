import React, { useState } from "react";
import { FaComments, FaTimes, FaPaperPlane, FaHeadset, FaPhoneAlt } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const QUICK_QUESTIONS = [
  "Track my active order 🛵",
  "How to pause my subscription? ⏸️",
  "Do you provide Jain food? 🥗",
  "Change delivery address 📍",
  "Call Customer Support 📞",
];

const BOT_ANSWERS = {
  "Track my active order 🛵":
    "Aapka active order (#SP1024) preparation ke baad nikal chuka hai! Aap 'My Orders' tab me jakar rider ki live location aur Delivery OTP dekh sakte hain.",
  "How to pause my subscription? ⏸️":
    "Aap 'Profile' tab me jakar 'Active Subscription' card ke samne 'Pause Plan' par click karke jab chahein subscription pause ya resume kar sakte hain.",
  "Do you provide Jain food? 🥗":
    "Haanji! Hamare paas bina pyaz-lehsun ka 100% shuddh Jain homemade tiffin available hai. Aap filter me 'Veg' ya Profile me 'Jain' select kar sakte hain.",
  "Change delivery address 📍":
    "Aap Cart page par checkout ke dauraan ya Profile page ke 'Saved Addresses' me jakar naya address add ya default set kar sakte hain.",
  "Call Customer Support 📞":
    "Aap hamari helpline par call kar sakte hain: +91 98765 43210 (Mon-Sun: 7 AM - 10 PM) ya WhatsApp kar sakte hain.",
};

const ChatSupport = () => {
  const navigate = useNavigate();
  const { userProfile } = useCart();

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: `Namaste ${userProfile.name?.split(" ")[0] || "ji"}! 🙏 Main SHRIPRA Assistant hoon. Main aapki kya sahayata kar sakta hoon?`,
      time: "Just now",
    },
  ]);
  const [inputText, setInputText] = useState("");

  const handleSend = (textToSend) => {
    const query = (textToSend || inputText).trim();
    if (!query) return;

    // Add user message
    const userMsg = { sender: "user", text: query, time: "Just now" };
    setMessages((prev) => [...prev, userMsg]);
    setInputText("");

    // Bot response after short delay
    setTimeout(() => {
      let botReply =
        BOT_ANSWERS[query] ||
        "Dhanyawad aapke sandesh ke liye! Hamari team aapke sawaal par dhyan de rahi hai. Kisi bhi emergency ke liye aap helpline +91 98765 43210 par call kar sakte hain.";

      if (query.toLowerCase().includes("track") || query.toLowerCase().includes("order")) {
        botReply =
          "Aapke orders ki complete live tracking 'Orders' page par available hai. Kya aap abhi orders check karna chahenge?";
      }

      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: botReply, time: "Just now" },
      ]);
    }, 600);
  };

  return (
    <>
      {/* Floating Trigger Bubble */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          style={{
            position: "fixed",
            bottom: "80px",
            right: "18px",
            background: "linear-gradient(135deg, #10b981, #059669)",
            color: "white",
            border: "none",
            borderRadius: "50%",
            width: "52px",
            height: "52px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "22px",
            boxShadow: "0 6px 20px rgba(16, 185, 129, 0.4)",
            cursor: "pointer",
            zIndex: 9998,
            transition: "transform 0.2s",
          }}
          aria-label="Open support chat"
        >
          <FaComments />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          style={{
            position: "fixed",
            bottom: "80px",
            right: "16px",
            width: "calc(100% - 32px)",
            maxWidth: "380px",
            height: "490px",
            background: "#ffffff",
            borderRadius: "24px",
            boxShadow: "0 10px 40px rgba(0,0,0,0.25)",
            zIndex: 100000,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            animation: "scaleIn 0.25s ease",
            border: "1px solid #e2e8f0",
          }}
        >
          {/* Chat Header */}
          <div
            style={{
              background: "linear-gradient(135deg, #ff5722, #f4511e)",
              color: "white",
              padding: "14px 18px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  background: "rgba(255,255,255,0.2)",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "16px",
                }}
              >
                <FaHeadset />
              </div>
              <div>
                <strong style={{ fontSize: "14px", display: "block" }}>SHRIPRA Support</strong>
                <small style={{ fontSize: "11px", opacity: 0.9 }}>Online • Instant Replies</small>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              style={{
                background: "transparent",
                border: "none",
                color: "white",
                fontSize: "18px",
                cursor: "pointer",
              }}
            >
              <FaTimes />
            </button>
          </div>

          {/* Messages Container */}
          <div
            style={{
              flex: 1,
              padding: "14px",
              overflowY: "auto",
              background: "#fffaf5",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {messages.map((msg, index) => (
              <div
                key={index}
                style={{
                  alignSelf: msg.sender === "user" ? "flex-end" : "flex-start",
                  maxWidth: "80%",
                  background: msg.sender === "user" ? "orangered" : "#ffffff",
                  color: msg.sender === "user" ? "white" : "#222",
                  padding: "10px 14px",
                  borderRadius: msg.sender === "user" ? "16px 16px 0 16px" : "16px 16px 16px 0",
                  fontSize: "13px",
                  lineHeight: 1.4,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  border: msg.sender === "bot" ? "1px solid #f0e6dc" : "none",
                }}
              >
                <div>{msg.text}</div>
                <small
                  style={{
                    display: "block",
                    fontSize: "9px",
                    marginTop: "4px",
                    textAlign: "right",
                    opacity: 0.75,
                  }}
                >
                  {msg.time}
                </small>
              </div>
            ))}

            {/* Quick Questions Chips */}
            <div style={{ marginTop: "10px" }}>
              <small style={{ fontSize: "11px", fontWeight: 700, color: "#888", display: "block", marginBottom: "6px" }}>
                FREQUENTLY ASKED:
              </small>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {QUICK_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => handleSend(q)}
                    style={{
                      background: "#ffffff",
                      border: "1px solid #fed7aa",
                      color: "#c2410c",
                      padding: "5px 10px",
                      borderRadius: "14px",
                      fontSize: "11px",
                      fontWeight: 600,
                      cursor: "pointer",
                      textAlign: "left",
                    }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Chat Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            style={{
              padding: "10px 14px",
              background: "#ffffff",
              borderTop: "1px solid #eee",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <input
              type="text"
              placeholder="Ask anything about meals or delivery..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              style={{
                flex: 1,
                border: "1px solid #ddd",
                borderRadius: "20px",
                padding: "8px 14px",
                fontSize: "13px",
                outline: "none",
                background: "#fafafa",
              }}
            />
            <button
              type="submit"
              style={{
                background: "orangered",
                color: "white",
                border: "none",
                borderRadius: "50%",
                width: "36px",
                height: "36px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "13px",
                cursor: "pointer",
              }}
              aria-label="Send message"
            >
              <FaPaperPlane />
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatSupport;

