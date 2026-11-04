import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../component/Footer";
import "../pages/Orders.css";
import {
  FaArrowLeft,
  FaSearch,
  FaTimes,
  FaRedo,
  FaBoxOpen,
  FaMotorcycle,
  FaPhoneAlt,
  FaStar,
  FaFileInvoice,
} from "react-icons/fa";
import { TbShoppingBagSearch } from "react-icons/tb";
import { useCart } from "../context/CartContext";
import RateOrderModal from "../component/RateOrderModal";
import InvoiceModal from "../component/InvoiceModal";

const Orders = () => {
  const navigate = useNavigate();
  const { orders, cancelOrder, reorder } = useCart();

  const [activeTab, setActiveTab] = useState("ongoing");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedOrderId, setExpandedOrderId] = useState("SP1024");
  const [ratingModalOrder, setRatingModalOrder] = useState(null);
  const [invoiceModalOrder, setInvoiceModalOrder] = useState(null);

  // Tab counts
  const counts = useMemo(() => {
    return {
      ongoing: orders.filter((o) => o.tab === "ongoing").length,
      upcoming: orders.filter((o) => o.tab === "upcoming").length,
      past: orders.filter((o) => o.tab === "past").length,
    };
  }, [orders]);

  // Filtered orders
  const filteredOrders = useMemo(() => {
    let list = orders.filter((o) => o.tab === activeTab);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          (o.itemsSummary && o.itemsSummary.toLowerCase().includes(q)) ||
          o.status.toLowerCase().includes(q)
      );
    }

    return list;
  }, [orders, activeTab, searchQuery]);

  const handleToggleDetails = (orderId) => {
    setExpandedOrderId(expandedOrderId === orderId ? null : orderId);
  };

  const handleReorder = (order) => {
    reorder(order);
    navigate("/cart");
  };

  const handleCancel = (orderId) => {
    if (window.confirm(`Are you sure you want to cancel order #${orderId}?`)) {
      cancelOrder(orderId);
    }
  };

  return (
    <div className="orders-page">
      {/* Header */}
      <header className="orders-header">
        <button
          type="button"
          className="orders-back-btn"
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          <FaArrowLeft />
        </button>

        {!searchOpen ? (
          <>
            <h2>My Orders</h2>
            <button
              type="button"
              className="orders-search-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Search orders"
            >
              <FaSearch />
            </button>
          </>
        ) : (
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginLeft: "10px",
            }}
          >
            <input
              type="text"
              placeholder="Search by order ID or dish..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              style={{
                flex: 1,
                padding: "8px 12px",
                borderRadius: "10px",
                border: "1px solid #ddd",
                fontSize: "13px",
                outline: "none",
              }}
            />
            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setSearchQuery("");
              }}
              style={{
                background: "none",
                border: "none",
                color: "#666",
                fontSize: "15px",
                cursor: "pointer",
              }}
              aria-label="Close search"
            >
              <FaTimes />
            </button>
          </div>
        )}
      </header>

      {/* Banner */}
      <div style={{ padding: "0 14px" }}>
        <div className="track-order">
          <div className="icons">
            <TbShoppingBagSearch />
          </div>
          <div className="order-content">
            <h4 style={{ margin: "0 0 4px", fontSize: "16px", color: "#222" }}>
              Track Your Orders
            </h4>
            <p style={{ margin: 0, fontSize: "12px", color: "gray" }}>
              Live updates, OTP & tax invoices
            </p>
          </div>
          <div className="orders-images">
            <img src="./orders.png" alt="Orders illustration" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="orders-header-outer">
        <ul>
          <li>
            <span
              className={`items ${activeTab === "ongoing" ? "active" : ""}`}
              onClick={() => setActiveTab("ongoing")}
              style={{ cursor: "pointer" }}
            >
              Ongoing {counts.ongoing > 0 ? `(${counts.ongoing})` : ""}
            </span>
          </li>
          <li>
            <span
              className={`items ${activeTab === "upcoming" ? "active" : ""}`}
              onClick={() => setActiveTab("upcoming")}
              style={{ cursor: "pointer" }}
            >
              Upcoming {counts.upcoming > 0 ? `(${counts.upcoming})` : ""}
            </span>
          </li>
          <li>
            <span
              className={`items ${activeTab === "past" ? "active" : ""}`}
              onClick={() => setActiveTab("past")}
              style={{ cursor: "pointer" }}
            >
              Past {counts.past > 0 ? `(${counts.past})` : ""}
            </span>
          </li>
        </ul>
      </div>

      {/* Orders List */}
      <div className="orders-list-container">
        {filteredOrders.length === 0 ? (
          <div className="orders-empty-state">
            <div className="icon">
              <FaBoxOpen />
            </div>
            <h3>No {activeTab} orders</h3>
            <p>
              {activeTab === "ongoing"
                ? "You don't have any orders in transit right now."
                : activeTab === "upcoming"
                ? "No upcoming subscription deliveries scheduled."
                : "No past orders found in your history."}
            </p>
            <button type="button" onClick={() => navigate("/tiffins")}>
              Order Tiffins Now
            </button>
          </div>
        ) : (
          filteredOrders.map((order) => {
            const firstItem = order.items?.[0] || {};
            const isExpanded = expandedOrderId === order.id;

            return (
              <div className="order-card" key={order.id}>
                {/* Top Info */}
                <div className="order-top">
                  <div className="order-image">
                    <img
                      src={firstItem.image || "./veg-minithali.png"}
                      alt={firstItem.name || "Tiffin"}
                    />
                  </div>

                  <div className="order-info">
                    <h3>{firstItem.name || "Delicious Tiffin Meal"}</h3>
                    <p style={{ margin: "2px 0", color: "#888", fontSize: "12px" }}>
                      #{order.id} • {order.paymentMethod}
                    </p>
                    <span style={{ fontSize: "11px", color: "orangered", fontWeight: 700 }}>
                      {order.date}
                    </span>
                  </div>
                </div>

                {/* Items Summary */}
                <div className="order-items">
                  <p style={{ margin: 0 }}>
                    {order.itemsSummary ||
                      (order.items &&
                        order.items
                          .map((i) => `${i.quantity}x ${i.name}`)
                          .join(", "))}
                  </p>
                </div>

                {/* Price */}
                <div className="order-price">
                  <span>Total Amount</span>
                  <strong>₹ {order.totalAmount}</strong>
                </div>

                {/* Live Tracking Tracker (for Ongoing or Upcoming) */}
                {order.progressStep >= 0 && order.status !== "Cancelled" && (
                  <div
                    style={{
                      marginTop: "14px",
                      padding: "12px",
                      background: "#fffaf5",
                      borderRadius: "14px",
                      border: "1px solid #ffe3d1",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        fontSize: "13px",
                      }}
                    >
                      <span style={{ color: "orangered", fontWeight: 800 }}>
                        🛵 {order.status}
                      </span>
                      <span style={{ color: "#777", fontSize: "12px", fontWeight: 600 }}>
                        {order.eta}
                      </span>
                    </div>

                    <div className="status-progress">
                      <span className={order.progressStep >= 0 ? "active" : ""}></span>
                      <span className={order.progressStep >= 1 ? "active" : ""}></span>
                      <span className={order.progressStep >= 2 ? "active" : ""}></span>
                      <span className={order.progressStep >= 3 ? "active" : ""}></span>
                    </div>

                    <div className="status-labels">
                      <span className={order.progressStep >= 0 ? "active" : ""}>Confirmed</span>
                      <span className={order.progressStep >= 1 ? "active" : ""}>Preparing</span>
                      <span className={order.progressStep >= 2 ? "active" : ""}>On Way</span>
                      <span className={order.progressStep >= 3 ? "active" : ""}>Delivered</span>
                    </div>

                    {/* Delivery Partner & OTP Box (For ongoing orders) */}
                    {order.tab === "ongoing" && order.deliveryPartner && (
                      <div
                        style={{
                          marginTop: "12px",
                          paddingTop: "10px",
                          borderTop: "1px dashed #ffd4be",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <div>
                          <small style={{ fontSize: "10px", color: "#888", display: "block" }}>
                            DELIVERY PARTNER
                          </small>
                          <strong style={{ fontSize: "12px", color: "#222" }}>
                            {order.deliveryPartner.name} (⭐ {order.deliveryPartner.rating})
                          </strong>
                          <span style={{ fontSize: "10px", color: "#666", display: "block" }}>
                            {order.deliveryPartner.vehicle}
                          </span>
                        </div>

                        <div style={{ textAlign: "right" }}>
                          <span
                            style={{
                              background: "#ffeedd",
                              color: "orangered",
                              padding: "4px 8px",
                              borderRadius: "8px",
                              fontSize: "11px",
                              fontWeight: 800,
                              display: "inline-block",
                            }}
                          >
                            OTP: {order.deliveryOtp || "4821"}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* If Cancelled */}
                {order.status === "Cancelled" && (
                  <div
                    style={{
                      marginTop: "12px",
                      padding: "8px 12px",
                      background: "#ffebee",
                      color: "#c62828",
                      borderRadius: "8px",
                      fontSize: "12px",
                      fontWeight: 600,
                    }}
                  >
                    ❌ This order was cancelled.
                  </div>
                )}

                {/* Rating Display (if rated) */}
                {order.ratingGiven && (
                  <div
                    style={{
                      marginTop: "10px",
                      padding: "8px 12px",
                      background: "#fffbf0",
                      border: "1px solid #ffe8a1",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                  >
                    <span style={{ color: "#ff9800", fontWeight: 700 }}>
                      {"★".repeat(order.ratingGiven)} Your Review:
                    </span>{" "}
                    <span style={{ color: "#555" }}>"{order.reviewGiven}"</span>
                  </div>
                )}

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="order-expanded-details">
                    <div>
                      <strong>Delivering to:</strong> {order.deliveryAddress}
                    </div>
                    <div>
                      <strong>Payment Mode:</strong> {order.paymentMethod}
                    </div>
                    <div>
                      <strong>Transaction ID:</strong> {order.transactionId || "TXN_77492193"}
                    </div>
                    <div>
                      <strong>Order Breakdown:</strong>
                      <ul style={{ margin: "4px 0", paddingLeft: "18px" }}>
                        {order.items?.map((it, idx) => (
                          <li key={idx}>
                            {it.quantity}x {it.name} (₹{it.price * it.quantity})
                            {it.customizations && (
                              <span style={{ color: "#888", fontSize: "11px" }}>
                                {" "}
                                • [{it.customizations.roti}, {it.customizations.spice}]
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Dual Buttons: Toggle Details & Tax Invoice */}
                <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
                  <button
                    type="button"
                    className="order-details-btn"
                    style={{ flex: 1, margin: 0 }}
                    onClick={() => handleToggleDetails(order.id)}
                  >
                    {isExpanded ? "Hide Details" : "Order Details"}
                  </button>

                  <button
                    type="button"
                    className="order-details-btn"
                    style={{ flex: 1, margin: 0, background: "#fff0e6", color: "orangered", border: "1px solid #ffd8c4" }}
                    onClick={() => setInvoiceModalOrder(order)}
                  >
                    <FaFileInvoice style={{ marginRight: "4px" }} /> Tax Invoice
                  </button>
                </div>

                {/* Actions: Cancel (for Ongoing), Rate (for Past), Reorder */}
                <div className="order-actions-row">
                  {order.tab === "ongoing" && order.status !== "Cancelled" && (
                    <button
                      type="button"
                      className="order-cancel-btn"
                      onClick={() => handleCancel(order.id)}
                    >
                      Cancel Order
                    </button>
                  )}

                  {order.tab === "past" && !order.ratingGiven && (
                    <button
                      type="button"
                      className="order-cancel-btn"
                      style={{ color: "#ff9800", borderColor: "#ffe082", background: "#fffdf5" }}
                      onClick={() => setRatingModalOrder(order)}
                    >
                      <FaStar style={{ marginRight: "4px" }} /> Rate Meal
                    </button>
                  )}

                  <button
                    type="button"
                    className="order-reorder-btn"
                    onClick={() => handleReorder(order)}
                  >
                    <FaRedo style={{ marginRight: "6px" }} /> Reorder
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Rate Order Modal */}
      {ratingModalOrder && (
        <RateOrderModal
          order={ratingModalOrder}
          onClose={() => setRatingModalOrder(null)}
        />
      )}

      {/* Tax Invoice Modal */}
      {invoiceModalOrder && (
        <InvoiceModal
          order={invoiceModalOrder}
          onClose={() => setInvoiceModalOrder(null)}
        />
      )}

      <Footer />
    </div>
  );
};

export default Orders;
