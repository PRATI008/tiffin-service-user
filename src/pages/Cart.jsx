import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaShoppingBag,
  FaArrowLeft,
  FaTrashAlt,
  FaMapMarkerAlt,
  FaTag,
  FaReceipt,
  FaCheckCircle,
  FaClock,
  FaCoins,
  FaLock,
} from "react-icons/fa";
import Footer from "../component/Footer";
import PaymentModal from "../component/PaymentModal";
import { useCart } from "../context/CartContext";
import "./Cart.css";

export default function Cart() {
  const navigate = useNavigate();
  const {
    cart,
    addToCart,
    removeFromCart,
    deleteFromCart,
    clearCart,
    cartCount,
    cartSubtotal,
    placeOrder,
    userProfile,
    setAuthModalOpen,
  } = useCart();

  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState("");
  const [deliverySlot, setDeliverySlot] = useState("Now (30-45 mins)");
  const [useWallet, setUseWallet] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  const [selectedAddress, setSelectedAddress] = useState(
    userProfile?.addresses?.[0]?.address || "Flat 402, Sunshine Residency, Ring Road, Indore"
  );
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [customAddress, setCustomAddress] = useState(selectedAddress);
  const [showAddressPicker, setShowAddressPicker] = useState(false);
  const [placedOrderInfo, setPlacedOrderInfo] = useState(null);

  // Calculations
  const deliveryFee = cartSubtotal >= 199 || cartSubtotal === 0 ? 0 : 25;

  let promoDiscount = 0;
  if (appliedPromo === "SHRIPRA20") {
    promoDiscount = Math.min(60, Math.round(cartSubtotal * 0.2));
  } else if (appliedPromo === "WELCOME50") {
    promoDiscount = Math.min(cartSubtotal, 50);
  }

  const tax = Math.round(cartSubtotal * 0.05);
  const walletDeduction = useWallet ? Math.min(cartSubtotal, userProfile.walletBalance || 0) : 0;
  const grandTotal = Math.max(0, cartSubtotal + deliveryFee - promoDiscount - walletDeduction + tax);

  const handleApplyPromo = (codeToApply) => {
    const code = (codeToApply || promoCode).trim().toUpperCase();
    setPromoError("");

    if (code === "SHRIPRA20") {
      setAppliedPromo("SHRIPRA20");
      setPromoCode("");
    } else if (code === "WELCOME50") {
      setAppliedPromo("WELCOME50");
      setPromoCode("");
    } else {
      setPromoError("Invalid coupon. Try SHRIPRA20 or WELCOME50");
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoError("");
  };

  const handleSaveAddress = () => {
    if (customAddress.trim()) {
      setSelectedAddress(customAddress.trim());
    }
    setIsEditingAddress(false);
  };

  const handleInitiatePayment = () => {
    if (!userProfile.isLoggedIn) {
      setAuthModalOpen(true);
      return;
    }
    setIsPaymentModalOpen(true);
  };

  const handlePaymentSuccess = (paymentMethodLabel, txnId) => {
    setIsPaymentModalOpen(false);

    const newOrder = placeOrder({
      deliveryAddress: selectedAddress,
      paymentMethod: paymentMethodLabel,
      transactionId: txnId,
      discount: promoDiscount,
      deliveryFee,
      walletUsed: walletDeduction,
      scheduledSlot: deliverySlot !== "Now (30-45 mins)" ? deliverySlot : null,
    });

    setPlacedOrderInfo(newOrder);
  };

  return (
    <main className="cart-page">
      {/* Header */}
      <header className="cart-header">
        <div className="cart-header-left">
          <button
            type="button"
            className="back-btn"
            onClick={() => navigate(-1)}
            aria-label="Go back"
          >
            <FaArrowLeft />
          </button>
          <h1>My Cart {cartCount > 0 ? `(${cartCount})` : ""}</h1>
        </div>

        {cart.length > 0 && (
          <button
            type="button"
            className="clear-btn"
            onClick={clearCart}
          >
            Clear Cart
          </button>
        )}
      </header>

      {/* Main Content */}
      {cart.length === 0 ? (
        <section className="empty-cart">
          <div className="empty-cart-icon">
            <FaShoppingBag />
          </div>
          <h2>Your cart is empty</h2>
          <p>Add your favourite homemade tiffins and customized thalis.</p>
          <button type="button" onClick={() => navigate("/tiffins")}>
            Explore Tiffins
          </button>
        </section>
      ) : (
        <div className="cart-body">
          {/* 1. Items List */}
          <div className="cart-card">
            <div className="cart-card-title">
              <h3>
                <FaShoppingBag style={{ color: "orangered" }} /> Order Items
              </h3>
              <span style={{ fontSize: "12px", color: "#888" }}>
                {cart.length} item{cart.length > 1 ? "s" : ""}
              </span>
            </div>

            <div className="cart-items-list">
              {cart.map((item) => (
                <div className="cart-item-row" key={item.cartItemId || item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    {item.customizations ? (
                      <span style={{ fontSize: "11px", color: "#666", display: "block" }}>
                        {item.customizations.roti} • {item.customizations.spice}
                      </span>
                    ) : (
                      <span>₹{item.price} each</span>
                    )}
                    <div className="cart-item-price">
                      ₹{item.price * item.quantity}
                    </div>
                  </div>

                  <div className="cart-item-controls">
                    <div className="cart-qty-pill">
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => addToCart(item)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="cart-delete-btn"
                      onClick={() => deleteFromCart(item.id)}
                      aria-label="Delete item"
                    >
                      <FaTrashAlt />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Delivery Timing Option */}
          <div className="cart-card">
            <div className="cart-card-title">
              <h3>
                <FaClock style={{ color: "orangered" }} /> Delivery Time
              </h3>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
              {[
                "Now (30-45 mins)",
                "Today Lunch (01:15 PM)",
                "Today Dinner (08:00 PM)",
                "Tomorrow Lunch (12:30 PM)",
              ].map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setDeliverySlot(slot)}
                  style={{
                    padding: "10px 8px",
                    borderRadius: "10px",
                    border: deliverySlot === slot ? "1.5px solid orangered" : "1px solid #ddd",
                    background: deliverySlot === slot ? "#fff5ee" : "#fff",
                    color: deliverySlot === slot ? "orangered" : "#444",
                    fontSize: "12px",
                    fontWeight: 700,
                    cursor: "pointer",
                    textAlign: "center",
                  }}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Delivery Address */}
          <div className="cart-card">
            <div className="cart-card-title">
              <h3>
                <FaMapMarkerAlt style={{ color: "orangered" }} /> Delivery Address
              </h3>
              <button
                type="button"
                onClick={() => setIsEditingAddress(!isEditingAddress)}
                style={{
                  background: "none",
                  border: "none",
                  color: "orangered",
                  fontWeight: 700,
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                {isEditingAddress ? "Cancel" : "Change"}
              </button>
            </div>

            {/* Saved addresses picker */}
            {showAddressPicker && userProfile?.addresses?.length > 0 && (
              <div style={{ marginBottom: "10px", display: "flex", flexDirection: "column", gap: "6px" }}>
                {userProfile.addresses.map((addr) => (
                  <div
                    key={addr.id}
                    onClick={() => {
                      setSelectedAddress(addr.address);
                      setCustomAddress(addr.address);
                      setShowAddressPicker(false);
                    }}
                    style={{
                      padding: "10px 12px",
                      borderRadius: "10px",
                      border: selectedAddress === addr.address ? "1.5px solid orangered" : "1px solid #eee",
                      background: selectedAddress === addr.address ? "#fff5ee" : "#fafafa",
                      cursor: "pointer",
                      fontSize: "12px",
                    }}
                  >
                    <strong style={{ color: "orangered", marginRight: "6px" }}>{addr.tag}</strong>
                    {addr.address}
                    {addr.isDefault && <span style={{ marginLeft: "6px", color: "#16a34a", fontSize: "10px", fontWeight: 700 }}>DEFAULT</span>}
                  </div>
                ))}
              </div>
            )}

            {!isEditingAddress ? (
              <div>
                <p style={{ margin: "0 0 8px", fontSize: "13px", color: "#444", lineHeight: 1.5 }}>
                  {selectedAddress}
                </p>
                {userProfile?.addresses?.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setShowAddressPicker(!showAddressPicker)}
                    style={{ background: "none", border: "none", color: "orangered", fontSize: "12px", fontWeight: 700, cursor: "pointer", padding: 0 }}
                  >
                    {showAddressPicker ? "Hide addresses" : `Choose from ${userProfile.addresses.length} saved addresses`}
                  </button>
                )}
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <textarea
                  value={customAddress}
                  onChange={(e) => setCustomAddress(e.target.value)}
                  rows={2}
                  style={{
                    width: "100%",
                    padding: "8px",
                    borderRadius: "8px",
                    border: "1px solid #ddd",
                    fontSize: "13px",
                    boxSizing: "border-box",
                  }}
                  placeholder="Enter complete address..."
                />
                <button
                  type="button"
                  onClick={handleSaveAddress}
                  style={{
                    alignSelf: "flex-end",
                    background: "orangered",
                    color: "white",
                    border: "none",
                    padding: "6px 14px",
                    borderRadius: "8px",
                    fontSize: "12px",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Save Address
                </button>
              </div>
            )}
          </div>

          {/* 4. Wallet Cash Option */}
          {userProfile.walletBalance > 0 && (
            <div className="cart-card" style={{ background: "#f0fdf4", border: "1px solid #bbf7d0" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <FaCoins style={{ color: "#16a34a", fontSize: "20px" }} />
                  <div>
                    <strong style={{ fontSize: "13px", color: "#166534", display: "block" }}>
                      SHRIPRA Wallet Cash
                    </strong>
                    <small style={{ color: "#15803d", fontSize: "11px" }}>
                      Available balance: ₹{userProfile.walletBalance}
                    </small>
                  </div>
                </div>

                <label style={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={useWallet}
                    onChange={(e) => setUseWallet(e.target.checked)}
                    style={{ accentColor: "#16a34a", width: "18px", height: "18px" }}
                  />
                  <span style={{ fontSize: "12px", fontWeight: 700, color: "#166534" }}>Apply</span>
                </label>
              </div>
            </div>
          )}

          {/* 5. Promo Code */}
          <div className="cart-card">
            <div className="cart-card-title">
              <h3>
                <FaTag style={{ color: "orangered" }} /> Apply Coupon
              </h3>
            </div>

            {appliedPromo ? (
              <div className="applied-coupon">
                <div>
                  <strong>{appliedPromo}</strong> applied! Saved ₹{promoDiscount}
                </div>
                <button type="button" onClick={handleRemovePromo}>
                  Remove
                </button>
              </div>
            ) : (
              <div>
                <div className="coupon-input-box">
                  <input
                    type="text"
                    placeholder="Enter coupon (e.g. SHRIPRA20)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => handleApplyPromo()}
                  >
                    Apply
                  </button>
                </div>

                {promoError && (
                  <p style={{ color: "#d9534f", fontSize: "11px", margin: "6px 0 0" }}>
                    {promoError}
                  </p>
                )}

                <div className="coupon-chips">
                  <span
                    className="coupon-chip"
                    onClick={() => handleApplyPromo("SHRIPRA20")}
                  >
                    🎉 SHRIPRA20 (20% OFF)
                  </span>
                  <span
                    className="coupon-chip"
                    onClick={() => handleApplyPromo("WELCOME50")}
                  >
                    ✨ WELCOME50 (₹50 OFF)
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* 6. Bill Summary */}
          <div className="cart-card">
            <div className="cart-card-title">
              <h3>
                <FaReceipt style={{ color: "orangered" }} /> Bill Details
              </h3>
            </div>

            <div className="bill-row">
              <span>Item Total</span>
              <span>₹{cartSubtotal}</span>
            </div>

            <div className="bill-row">
              <span>
                Delivery Fee
                {cartSubtotal >= 199 && (
                  <small style={{ color: "#28a745", marginLeft: "4px" }}>
                    (Free over ₹199)
                  </small>
                )}
              </span>
              <span>{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span>
            </div>

            {promoDiscount > 0 && (
              <div className="bill-row discount">
                <span>Coupon Discount ({appliedPromo})</span>
                <span>- ₹{promoDiscount}</span>
              </div>
            )}

            {walletDeduction > 0 && (
              <div className="bill-row discount">
                <span>Wallet Cash Used</span>
                <span>- ₹{walletDeduction}</span>
              </div>
            )}

            <div className="bill-row">
              <span>Govt Taxes & Packaging (5%)</span>
              <span>₹{tax}</span>
            </div>

            <div className="bill-total">
              <span>Grand Total</span>
              <span style={{ color: "orangered" }}>₹{grandTotal}</span>
            </div>
          </div>
        </div>
      )}

      {/* Floating Bottom Bar with Proceed to Pay button */}
      {cart.length > 0 && (
        <div className="place-order-bar">
          <div className="place-order-info">
            <small>Total to pay</small>
            <strong>₹{grandTotal}</strong>
          </div>

          <button
            type="button"
            className="place-order-btn"
            onClick={handleInitiatePayment}
            style={{ display: "flex", alignItems: "center", gap: "8px" }}
          >
            <FaLock size={12} /> Proceed to Pay
          </button>
        </div>
      )}

      {/* Payment Gateway Modal */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        amount={grandTotal}
        onClose={() => setIsPaymentModalOpen(false)}
        onPaymentSuccess={handlePaymentSuccess}
      />

      {/* Order Success Modal */}
      {placedOrderInfo && (
        <div className="order-modal-overlay">
          <div className="order-modal">
            <div className="order-modal-icon">
              <FaCheckCircle />
            </div>
            <h2>Order Placed Successfully!</h2>
            <p>
              Order ID: <b>#{placedOrderInfo.id}</b>
              <br />
              Payment: <b>{placedOrderInfo.paymentMethod}</b>
              <br />
              Delivery OTP: <b style={{ color: "orangered" }}>{placedOrderInfo.deliveryOtp}</b>
              <br />
              Delivering to: {placedOrderInfo.deliveryAddress}
            </p>
            <button
              type="button"
              onClick={() => {
                setPlacedOrderInfo(null);
                navigate("/orders");
              }}
            >
              Track Order Now 🛵
            </button>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
