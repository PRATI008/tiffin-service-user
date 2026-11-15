import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaBell,
  FaShoppingBag,
  FaTag,
  FaCalendarCheck,
  FaCoins,
  FaStar,
  FaCheckCircle,
  FaTrashAlt,
} from "react-icons/fa";
import Footer from "../component/Footer";

const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    icon: "🛵",
    title: "Order #SP1024 Out for Delivery",
    body: "Your tiffin is on the way! Share OTP 4821 with delivery partner.",
    time: "2 mins ago",
    read: false,
    type: "order",
    link: "/orders",
  },
  {
    id: 2,
    icon: "✅",
    title: "Order #SP1023 Confirmed",
    body: "Your tomorrow's lunch is scheduled for 12:30 PM. Preparing fresh!",
    time: "1 hr ago",
    read: false,
    type: "order",
    link: "/orders",
  },
  {
    id: 3,
    icon: "🎉",
    title: "25% OFF on Monthly Plans!",
    body: "Subscribe today and save up to ₹825 on 30-day meal plan. Use code MONTHLY25",
    time: "3 hrs ago",
    read: false,
    type: "offer",
    link: "/offers",
  },
  {
    id: 4,
    icon: "📦",
    title: "Subscription Renewal Reminder",
    body: "Your Monthly Executive Lunch Plan renews on 15 Nov. 18 meals remaining.",
    time: "Today 9:00 AM",
    read: true,
    type: "subscription",
    link: "/profile",
  },
  {
    id: 5,
    icon: "💰",
    title: "₹100 Wallet Cash Added!",
    body: "Referral bonus credited! Your friend used your code SHRIPRA100. Keep sharing!",
    time: "Yesterday",
    read: true,
    type: "system",
    link: "/referral",
  },
  {
    id: 6,
    icon: "🍱",
    title: "New Menu This Week",
    body: "Shahi Paneer special added to Monday menu. Order now before slots fill up!",
    time: "2 days ago",
    read: true,
    type: "offer",
    link: "/weekly-menu",
  },
  {
    id: 7,
    icon: "⭐",
    title: "Rate Your Last Order",
    body: "How was your Rajma Rice Combo? Share your feedback and earn 10 bonus points.",
    time: "3 days ago",
    read: true,
    type: "order",
    link: "/orders",
  },
  {
    id: 8,
    icon: "🔔",
    title: "Order #SP1019 Delivered",
    body: "Vikas Verma delivered your order on time! Rate your experience.",
    time: "3 days ago",
    read: true,
    type: "order",
    link: "/orders",
  },
  {
    id: 9,
    icon: "🎁",
    title: "New Coupon: WELCOME50",
    body: "Get ₹50 OFF on your next order. Valid till 31st December. Apply at checkout!",
    time: "4 days ago",
    read: true,
    type: "offer",
    link: "/offers",
  },
  {
    id: 10,
    icon: "🥗",
    title: "Healthy Plan Available",
    body: "New low-calorie tiffin options added for health-conscious customers. Check now!",
    time: "5 days ago",
    read: true,
    type: "offer",
    link: "/tiffins",
  },
];

const TAB_OPTIONS = ["All", "Orders", "Offers", "System"];

const getTypeColor = (type) => {
  switch (type) {
    case "order": return { bg: "#fff0e6", color: "orangered" };
    case "offer": return { bg: "#f0fdf4", color: "#16a34a" };
    case "subscription": return { bg: "#eff6ff", color: "#1d4ed8" };
    case "system": return { bg: "#fafafa", color: "#6b7280" };
    default: return { bg: "#fafafa", color: "#6b7280" };
  }
};

const Notifications = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [activeTab, setActiveTab] = useState("All");

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filteredNotifications = notifications.filter((n) => {
    if (activeTab === "All") return true;
    if (activeTab === "Orders") return n.type === "order";
    if (activeTab === "Offers") return n.type === "offer";
    if (activeTab === "System") return n.type === "system" || n.type === "subscription";
    return true;
  });

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const deleteNotification = (id, e) => {
    e.stopPropagation();
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handleNotificationClick = (notif) => {
    markRead(notif.id);
    navigate(notif.link);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#fffaf5", paddingBottom: "80px" }}>
      {/* Header */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: "#ffffff",
          borderBottom: "1px solid #eee",
          height: "62px",
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          gap: "12px",
          boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
        }}
      >
        <button
          type="button"
          onClick={() => navigate(-1)}
          style={{
            background: "#f5f5f5",
            border: "none",
            borderRadius: "50%",
            width: "36px",
            height: "36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            fontSize: "14px",
          }}
          aria-label="Go back"
        >
          <FaArrowLeft />
        </button>

        <div style={{ flex: 1 }}>
          <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 800, color: "#222" }}>
            Notifications
          </h2>
          {unreadCount > 0 && (
            <small style={{ color: "orangered", fontSize: "11px", fontWeight: 700 }}>
              {unreadCount} unread
            </small>
          )}
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllRead}
            style={{
              background: "none",
              border: "none",
              color: "orangered",
              fontSize: "12px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Mark all read
          </button>
        )}
      </header>

      {/* Tab Filters */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          padding: "12px 16px",
          overflowX: "auto",
          background: "#fff",
          borderBottom: "1px solid #f5f5f5",
        }}
      >
        {TAB_OPTIONS.map((tab) => {
          const count =
            tab === "All"
              ? notifications.length
              : tab === "Orders"
              ? notifications.filter((n) => n.type === "order").length
              : tab === "Offers"
              ? notifications.filter((n) => n.type === "offer").length
              : notifications.filter((n) => n.type === "system" || n.type === "subscription").length;

          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              style={{
                padding: "6px 14px",
                borderRadius: "20px",
                border: activeTab === tab ? "none" : "1px solid #eee",
                background: activeTab === tab ? "orangered" : "#f5f5f5",
                color: activeTab === tab ? "#fff" : "#555",
                fontWeight: 700,
                fontSize: "12px",
                cursor: "pointer",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {tab} ({count})
            </button>
          );
        })}
      </div>

      {/* Notifications List */}
      <div style={{ padding: "12px 16px", display: "flex", flexDirection: "column", gap: "10px" }}>
        {filteredNotifications.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px", color: "#aaa" }}>
            <FaBell style={{ fontSize: "48px", marginBottom: "12px", opacity: 0.3 }} />
            <h3 style={{ margin: "0 0 6px", color: "#777", fontWeight: 700 }}>
              No notifications here
            </h3>
            <p style={{ margin: 0, fontSize: "13px" }}>
              You're all caught up! Check back later.
            </p>
          </div>
        ) : (
          filteredNotifications.map((notif) => {
            const typeStyle = getTypeColor(notif.type);
            return (
              <div
                key={notif.id}
                onClick={() => handleNotificationClick(notif)}
                style={{
                  background: notif.read ? "#ffffff" : "#fffaf5",
                  borderRadius: "14px",
                  border: notif.read ? "1px solid #f0f0f0" : "1px solid #ffd4b8",
                  padding: "14px",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                  cursor: "pointer",
                  position: "relative",
                  boxShadow: notif.read ? "none" : "0 2px 10px rgba(255,90,0,0.08)",
                }}
              >
                {!notif.read && (
                  <span
                    style={{
                      position: "absolute",
                      top: "14px",
                      right: "44px",
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      background: "orangered",
                    }}
                  />
                )}

                <div
                  style={{
                    width: "42px",
                    height: "42px",
                    borderRadius: "12px",
                    background: typeStyle.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "20px",
                    flexShrink: 0,
                  }}
                >
                  {notif.icon}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: "0 0 3px", fontWeight: notif.read ? 600 : 800, fontSize: "13px", color: "#222" }}>
                    {notif.title}
                  </p>
                  <p style={{ margin: "0 0 6px", fontSize: "12px", color: "#666", lineHeight: 1.4 }}>
                    {notif.body}
                  </p>
                  <span style={{ fontSize: "10px", color: "#aaa", fontWeight: 600 }}>
                    🕐 {notif.time}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => deleteNotification(notif.id, e)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#ddd",
                    cursor: "pointer",
                    padding: "4px",
                    fontSize: "12px",
                    flexShrink: 0,
                  }}
                  aria-label="Delete notification"
                >
                  <FaTrashAlt />
                </button>
              </div>
            );
          })
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Notifications;
