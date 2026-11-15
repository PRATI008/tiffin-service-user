import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../component/Footer";
import {
  FaArrowLeft,
  FaUserCircle,
  FaMapMarkerAlt,
  FaCalendarCheck,
  FaShoppingBag,
  FaClipboardList,
  FaPhoneAlt,
  FaHeadset,
  FaChevronRight,
  FaLeaf,
  FaEdit,
  FaPlus,
  FaCoins,
  FaShareAlt,
  FaSignOutAlt,
  FaSignInAlt,
  FaUtensils,
  FaCopy,
  FaTag,
  FaBell,
} from "react-icons/fa";
import { useCart } from "../context/CartContext";
import SubscriptionModal from "../component/SubscriptionModal";
import "./Profile.css";

const Profile = () => {
  const navigate = useNavigate();
  const { userProfile, updateUserProfile, addAddress, setAuthModalOpen, logoutUser, showToast } = useCart();

  const [isEditingUser, setIsEditingUser] = useState(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: userProfile.name || "Pratibha Dwivedi",
    phone: userProfile.phone || "+91 9129937416",
    email: userProfile.email || "pratibha.dwivedi@email.com",
    dietPreference: userProfile.dietPreference || "Pure Veg",
  });

  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [addressTag, setAddressTag] = useState("Home");
  const [addressText, setAddressText] = useState("");

  const [subStatus, setSubStatus] = useState(
    userProfile?.activeSubscription?.status || "Active"
  );

  const handleSaveUser = (e) => {
    e.preventDefault();
    updateUserProfile(formData);
    setIsEditingUser(false);
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!addressText.trim()) return;
    addAddress({
      tag: addressTag,
      address: addressText.trim(),
      isDefault: false,
    });
    setAddressText("");
    setIsAddingAddress(false);
  };

  const toggleSubscription = () => {
    const next = subStatus === "Active" ? "Paused" : "Active";
    setSubStatus(next);
    updateUserProfile({
      activeSubscription: {
        ...userProfile.activeSubscription,
        status: next,
      },
    });
  };

  const handleCopyReferral = () => {
    navigator.clipboard?.writeText("SHRIPRA100");
    showToast("Referral Code copied: SHRIPRA100! 📋", "success");
  };

  const handleShareReferral = () => {
    const text = encodeURIComponent(
      "Order fresh, hygienic homemade tiffins from SHRIPRA! Use code SHRIPRA100 to get ₹100 OFF your first order: https://shripra-tiffin.com"
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
  };

  return (
    <div className="profile-page">
      {/* Header */}
      <header className="profile-header">
        <button
          type="button"
          className="profile-back-btn"
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          <FaArrowLeft />
        </button>
        <h2>My Profile</h2>
        <div style={{ width: "38px" }}></div>
      </header>

      <div className="profile-container">
        {/* If User is Logged Out */}
        {!userProfile.isLoggedIn ? (
          <div className="profile-card" style={{ textAlign: "center", padding: "30px 20px" }}>
            <div
              style={{
                width: "60px",
                height: "60px",
                background: "#fff0e6",
                color: "orangered",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                margin: "0 auto 12px",
              }}
            >
              <FaUserCircle />
            </div>
            <h3 style={{ margin: "0 0 6px", fontSize: "18px", color: "#222" }}>
              Welcome to SHRIPRA Tiffins
            </h3>
            <p style={{ margin: "0 0 18px", fontSize: "13px", color: "#666" }}>
              Login to view your orders, active subscriptions, saved addresses & wallet cash.
            </p>
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              style={{
                background: "orangered",
                color: "white",
                border: "none",
                padding: "12px 28px",
                borderRadius: "12px",
                fontWeight: 800,
                fontSize: "14px",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <FaSignInAlt /> Login / Sign Up
            </button>
          </div>
        ) : (
          /* Logged In User Card */
          <div className="profile-card">
            <div className="profile-user-top">
              <div className="profile-avatar">
                <FaUserCircle />
              </div>

              <div className="profile-user-details">
                <h3>{userProfile.name}</h3>
                <p>{userProfile.phone}</p>
                <p>{userProfile.email}</p>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    fontSize: "11px",
                    color: "#2e7d32",
                    fontWeight: 700,
                    marginTop: "4px",
                  }}
                >
                  <FaLeaf /> {userProfile.dietPreference}
                </span>
              </div>

              <button
                type="button"
                className="profile-edit-btn"
                onClick={() => setIsEditingUser(true)}
              >
                <FaEdit /> Edit
              </button>
            </div>
          </div>
        )}

        {/* Wallet Cash & Refer & Earn Card */}
        {userProfile.isLoggedIn && (
          <div
            className="profile-card"
            style={{
              background: "linear-gradient(135deg, #f0fdf4, #dcfce7)",
              border: "1px solid #bbf7d0",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                  style={{
                    background: "#22c55e",
                    color: "white",
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "18px",
                  }}
                >
                  <FaCoins />
                </div>
                <div>
                  <small style={{ color: "#166534", fontSize: "11px", fontWeight: 700 }}>
                    SHRIPRA WALLET BALANCE
                  </small>
                  <strong style={{ fontSize: "20px", color: "#14532d", display: "block" }}>
                    ₹{userProfile.walletBalance || 150}
                  </strong>
                </div>
              </div>

              <button
                type="button"
                onClick={handleShareReferral}
                style={{
                  background: "#16a34a",
                  color: "white",
                  border: "none",
                  padding: "8px 14px",
                  borderRadius: "10px",
                  fontSize: "12px",
                  fontWeight: 700,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <FaShareAlt /> Share & Earn ₹100
              </button>
            </div>

            <div
              style={{
                marginTop: "12px",
                padding: "8px 12px",
                background: "rgba(255,255,255,0.7)",
                borderRadius: "8px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: "12px",
              }}
            >
              <span>
                Your Referral Code: <strong>SHRIPRA100</strong>
              </span>
              <button
                type="button"
                onClick={handleCopyReferral}
                style={{
                  background: "none",
                  border: "none",
                  color: "#16a34a",
                  fontWeight: 800,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <FaCopy /> Copy
              </button>
            </div>
          </div>
        )}

        {/* Active Subscription Card */}
        {userProfile.isLoggedIn && (
          <div className="profile-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                className="sub-plan-badge"
                style={{
                  background: subStatus === "Active" ? "#e8f5e9" : "#fff3e0",
                  color: subStatus === "Active" ? "#2e7d32" : "#e65100",
                }}
              >
                {subStatus === "Active" ? "● Active Plan" : "⏸ Paused"}
              </span>

              <button
                type="button"
                onClick={toggleSubscription}
                style={{
                  background: "none",
                  border: "none",
                  color: "orangered",
                  fontWeight: 700,
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                {subStatus === "Active" ? "Pause Plan" : "Resume Plan"}
              </button>
            </div>

            <h3 style={{ margin: "4px 0", fontSize: "16px", color: "#222" }}>
              {userProfile.activeSubscription?.planName || "Monthly Lunch Plan"}
            </h3>
            <small style={{ color: "#777", fontSize: "12px" }}>
              Delivered between {userProfile.activeSubscription?.deliverSlot}
            </small>

            <div className="sub-stats-grid">
              <div className="sub-stat-box">
                <small>Meals Remaining</small>
                <strong>
                  {userProfile.activeSubscription?.mealsLeft || 18} Tiffins
                </strong>
              </div>

              <div className="sub-stat-box">
                <small>Renewal Date</small>
                <strong>{userProfile.activeSubscription?.renewalDate}</strong>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsSubscriptionModalOpen(true)}
              style={{
                width: "100%",
                padding: "10px",
                background: "#fffaf5",
                color: "orangered",
                border: "1px dashed orangered",
                borderRadius: "10px",
                fontWeight: 700,
                fontSize: "12px",
                cursor: "pointer",
              }}
            >
              Upgrade or Change Tiffin Plan
            </button>
          </div>
        )}

        {/* Saved Addresses Card */}
        {userProfile.isLoggedIn && (
          <div className="profile-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 800 }}>
                <FaMapMarkerAlt style={{ color: "orangered", marginRight: "6px" }} />
                Saved Addresses
              </h3>

              <button
                type="button"
                onClick={() => setIsAddingAddress(true)}
                style={{
                  background: "none",
                  border: "none",
                  color: "orangered",
                  fontWeight: 700,
                  fontSize: "12px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <FaPlus /> Add New
              </button>
            </div>

            {userProfile.addresses?.map((addr) => (
              <div className="address-item" key={addr.id}>
                <FaMapMarkerAlt style={{ color: "#888", marginTop: "3px" }} />
                <div style={{ flex: 1 }}>
                  <div>
                    <span className="address-tag">{addr.tag}</span>
                    {addr.isDefault && (
                      <small style={{ color: "#2e7d32", fontWeight: 700 }}>Default</small>
                    )}
                  </div>
                  <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#444" }}>
                    {addr.address}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Quick Links Card */}
        <div className="profile-card">
          <h3 style={{ margin: "0 0 10px", fontSize: "15px", fontWeight: 800 }}>
            Quick Links & Features
          </h3>

          <div className="quick-link-row" onClick={() => navigate("/custom-tiffin")}>
            <div className="left">
              <FaUtensils />
              <span>DIY Custom Tiffin Builder</span>
            </div>
            <FaChevronRight color="#bbb" />
          </div>

          <div className="quick-link-row" onClick={() => navigate("/weekly-menu")}>
            <div className="left">
              <FaCalendarCheck />
              <span>Weekly Kitchen Menu Calendar</span>
            </div>
            <FaChevronRight color="#bbb" />
          </div>

          <div className="quick-link-row" onClick={() => navigate("/orders")}>
            <div className="left">
              <FaClipboardList />
              <span>My Orders & Live Tracking</span>
            </div>
            <FaChevronRight color="#bbb" />
          </div>

          <div className="quick-link-row" onClick={() => navigate("/cart")}>
            <div className="left">
              <FaShoppingBag />
              <span>My Cart</span>
            </div>
            <FaChevronRight color="#bbb" />
          </div>

          <div
            className="quick-link-row"
            onClick={() => navigate("/offers")}
          >
            <div className="left">
              <FaTag />
              <span>Offers & Deals</span>
            </div>
            <FaChevronRight color="#bbb" />
          </div>

          <div
            className="quick-link-row"
            onClick={() => navigate("/referral")}
          >
            <div className="left">
              <FaShareAlt />
              <span>Refer & Earn ₹100</span>
            </div>
            <FaChevronRight color="#bbb" />
          </div>

          <div
            className="quick-link-row"
            onClick={() => navigate("/notifications")}
          >
            <div className="left">
              <FaBell />
              <span>Notifications & Alerts</span>
            </div>
            <FaChevronRight color="#bbb" />
          </div>

          <div
            className="quick-link-row"
            onClick={() =>
              alert("SHRIPRA Support Helpline: +91 98765 43210 (Mon-Sun: 7 AM - 10 PM)")
            }
          >
            <div className="left">
              <FaHeadset />
              <span>Helpline & Support</span>
            </div>
            <FaChevronRight color="#bbb" />
          </div>

          {/* Logout Option */}
          {userProfile.isLoggedIn && (
            <div
              className="quick-link-row"
              onClick={() => {
                if (window.confirm("Are you sure you want to log out?")) {
                  logoutUser();
                }
              }}
              style={{ color: "#d32f2f", borderBottom: "none", marginTop: "6px" }}
            >
              <div className="left">
                <FaSignOutAlt style={{ color: "#d32f2f" }} />
                <span>Log Out</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Edit User Modal */}
      {isEditingUser && (
        <div className="profile-modal-overlay">
          <div className="profile-modal">
            <h3 style={{ margin: "0 0 16px", fontSize: "18px" }}>Edit Profile</h3>
            <form onSubmit={handleSaveUser}>
              <div className="profile-form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>

              <div className="profile-form-group">
                <label>Phone Number</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  required
                />
              </div>

              <div className="profile-form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                />
              </div>

              <div className="profile-form-group">
                <label>Diet Preference</label>
                <select
                  value={formData.dietPreference}
                  onChange={(e) =>
                    setFormData({ ...formData, dietPreference: e.target.value })
                  }
                >
                  <option value="Pure Veg">Pure Veg</option>
                  <option value="Jain (No Onion & Garlic)">
                    Jain (No Onion & Garlic)
                  </option>
                  <option value="Veg & Non-Veg">Veg & Non-Veg</option>
                </select>
              </div>

              <div className="profile-modal-actions">
                <button
                  type="button"
                  onClick={() => setIsEditingUser(false)}
                  style={{ background: "#f0f0f0", border: "none", color: "#555" }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ background: "orangered", border: "none", color: "white" }}
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Address Modal */}
      {isAddingAddress && (
        <div className="profile-modal-overlay">
          <div className="profile-modal">
            <h3 style={{ margin: "0 0 16px", fontSize: "18px" }}>Add Delivery Address</h3>
            <form onSubmit={handleAddAddress}>
              <div className="profile-form-group">
                <label>Tag (Label)</label>
                <select
                  value={addressTag}
                  onChange={(e) => setAddressTag(e.target.value)}
                >
                  <option value="Home">Home</option>
                  <option value="Office">Office</option>
                  <option value="Hostel/PG">Hostel / PG</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="profile-form-group">
                <label>Full Address Details</label>
                <textarea
                  rows={3}
                  value={addressText}
                  onChange={(e) => setAddressText(e.target.value)}
                  placeholder="Flat/House No, Building, Landmark, City..."
                  required
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "10px",
                    border: "1px solid #ddd",
                    fontSize: "13px",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div className="profile-modal-actions">
                <button
                  type="button"
                  onClick={() => setIsAddingAddress(false)}
                  style={{ background: "#f0f0f0", border: "none", color: "#555" }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ background: "orangered", border: "none", color: "white" }}
                >
                  Add Address
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Subscription Modal */}
      <SubscriptionModal
        isOpen={isSubscriptionModalOpen}
        onClose={() => setIsSubscriptionModalOpen(false)}
      />

      <Footer />
    </div>
  );
};

export default Profile;
