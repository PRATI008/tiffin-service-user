import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaSearch,
  FaUserCircle,
  FaMapMarkerAlt,
  FaArrowRight,
  FaFire,
  FaCalendarAlt,
  FaUtensils,
  FaCoins,
  FaCrosshairs,
  FaSpinner,
} from "react-icons/fa";
import { ImSpoonKnife } from "react-icons/im";
import logo from "../../assets/logo/logo.png";
import Hero from "../../component/Hero";
import Categorie from "../../component/Categorie";
import TiffinCards from "../../component/TiffinCards";
import Choose from "../../component/Choose";
import Review from "../../component/Review";
import Footer from "../../component/Footer";
import FloatingCartBar from "../../component/FloatingCartBar";
import LocationModal from "../../component/LocationModal";
import SubscriptionModal from "../../component/SubscriptionModal";
import { useCart } from "../../context/CartContext";
import "./Home.css";

function Home() {
  const navigate = useNavigate();
  const { selectedLocation, userProfile, setAuthModalOpen, autoFetchLocation, isFetchingLocation } = useCart();
  const [search, setSearch] = useState("");
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);

  const handleSearch = (event) => {
    event.preventDefault();
    navigate(search.trim() ? `/tiffins?search=${encodeURIComponent(search.trim())}` : "/tiffins");
  };

  const handleProfileClick = () => {
    if (!userProfile.isLoggedIn) {
      setAuthModalOpen(true);
    } else {
      navigate("/profile");
    }
  };

  return (
    <main className="home-page">
      <header className="home-header">
        <div className="home-brand">
          <img src={logo} alt="SHRIPRA" />
          <div>
            <strong>SHRIPRA</strong>
            <span><ImSpoonKnife /> TIFFIN SERVICE</span>
          </div>
        </div>

        <button
          className="home-profile-btn"
          onClick={handleProfileClick}
          aria-label="Open profile"
          style={{ display: "flex", alignItems: "center", gap: "6px" }}
        >
          <FaUserCircle />
          {!userProfile.isLoggedIn ? (
            <span style={{ fontSize: "11px", fontWeight: 700, color: "orangered" }}>Login</span>
          ) : (
            <span style={{ fontSize: "11px", fontWeight: 700, color: "#333" }}>
              {userProfile.name?.split(" ")[0]}
            </span>
          )}
        </button>
      </header>

      {/* Location Bar with GPS auto fetch trigger */}
      <section className="home-location">
        <div
          className="location-copy"
          onClick={() => setIsLocationModalOpen(true)}
          style={{ cursor: "pointer" }}
        >
          <FaMapMarkerAlt />
          <div>
            <small>DELIVERING TO</small>
            <strong style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              {isFetchingLocation ? (
                <span style={{ color: "orangered", display: "flex", alignItems: "center", gap: "4px" }}>
                  <FaSpinner className="spin" size={10} /> Fetching GPS location...
                </span>
              ) : (
                selectedLocation
              )}
            </strong>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <button
            type="button"
            onClick={autoFetchLocation}
            title="Auto detect location via GPS"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              padding: "4px 8px",
              background: "#fff0e6",
              borderRadius: "8px",
              color: "orangered",
              fontSize: "10px",
              fontWeight: 700,
              border: "1px solid #ffd4b8",
              cursor: "pointer",
            }}
          >
            <FaCrosshairs /> {isFetchingLocation ? "Locating..." : "GPS"}
          </button>
          <button type="button" onClick={() => setIsLocationModalOpen(true)}>
            Change
          </button>
        </div>
      </section>

      <form className="home-search" onSubmit={handleSearch}>
        <FaSearch />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search tiffins, meals, dishes..."
          aria-label="Search tiffins"
        />
        <button type="submit">Search</button>
      </form>

      <div className="offer-strip">
        <div className="offer-track">
          🍱 Fresh Homemade Food &nbsp; • &nbsp; 🚚 Fast Delivery &nbsp; • &nbsp; 🥗 Healthy Meals &nbsp; • &nbsp; 🎉 25% OFF Monthly Plan &nbsp; • &nbsp; 💰 ₹{userProfile.walletBalance} Wallet Cash Available
        </div>
      </div>

      <Hero />

      {/* Quick Action Grid */}
      <section className="quick-actions" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
        <button onClick={() => navigate("/tiffins")}>
          <span>🍱</span><b>Order Tiffin</b><small>Daily menu</small>
        </button>
        <button onClick={() => navigate("/custom-tiffin")}>
          <span>👨‍🍳</span><b>Build Thali</b><small>DIY Box</small>
        </button>
        <button onClick={() => navigate("/weekly-menu")}>
          <span>📅</span><b>Weekly Menu</b><small>Daily dishes</small>
        </button>
        <button onClick={() => setIsSubscriptionModalOpen(true)}>
          <span>🎉</span><b>Monthly Plan</b><small>25% OFF</small>
        </button>
      </section>

      <Categorie />

      <TiffinCards />

      {/* Daily special menu banner */}
      <section className="daily-menu-card">
        <div>
          <span className="section-kicker">TODAY'S SPECIAL</span>
          <h2>Ghar jaisa lunch, har din.</h2>
          <p>Balanced dal, sabzi, roti, rice and salad — freshly prepared for you.</p>
          <button onClick={() => navigate("/weekly-menu")}>
            Check Weekly Menu <FaArrowRight />
          </button>
        </div>
        <div className="daily-menu-emoji">🍛</div>
      </section>

      {/* Subscription Banner */}
      <section className="subscription-banner">
        <div>
          <span>SMARTER EVERYDAY EATING</span>
          <h2>Monthly Tiffin Plans</h2>
          <p>Save money, skip daily ordering and get your meals scheduled with free delivery.</p>
          <button type="button" onClick={() => setIsSubscriptionModalOpen(true)}>
            View Plans & Pricing <FaArrowRight />
          </button>
        </div>
        <div className="subscription-icon">📦</div>
      </section>

      <Choose />
      <Review />

      {/* Floating Bottom Cart Bar */}
      <FloatingCartBar />

      <Footer />

      {/* Location Modal */}
      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
      />

      {/* Subscription Wizard Modal */}
      <SubscriptionModal
        isOpen={isSubscriptionModalOpen}
        onClose={() => setIsSubscriptionModalOpen(false)}
      />
    </main>
  );
}

export default Home;
