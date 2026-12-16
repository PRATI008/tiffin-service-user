import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUtensils,
  FaPlus,
  FaTrash,
  FaCheckCircle,
  FaTimesCircle,
  FaUserCircle,
  FaStore,
} from "react-icons/fa";
import { supplierAPI } from "../services/api";
import { useCart } from "../context/CartContext";
import "./Dashboard.css";
import "./Vendor.css";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const ORDER_STATUSES = ["Confirmed", "Preparing", "Out for Delivery", "Delivered", "Cancelled"];

const getBadgeClass = (status) => {
  if (status === "Delivered") return "portal-badge portal-badge--green";
  if (status === "Cancelled") return "portal-badge portal-badge--red";
  if (status === "Out for Delivery") return "portal-badge portal-badge--blue";
  return "portal-badge portal-badge--orange";
};

const VendorDashboard = () => {
  const navigate = useNavigate();
  const { showToast } = useCart();

  const savedVendor = JSON.parse(localStorage.getItem("shripra_vendor") || "{}");

  const [activeTab, setActiveTab] = useState("orders");
  const [orders, setOrders] = useState([]);
  const [tiffins, setTiffins] = useState([]);
  const [stats, setStats] = useState({ totalOrders: 0, totalRevenue: 0, activeTiffins: 0 });
  const [loading, setLoading] = useState(true);

  const [showAddMeal, setShowAddMeal] = useState(false);
  const [meal, setMeal] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    address: savedVendor.address || "",
    type: "Veg",
    mealType: "Lunch",
    category: "North Indian",
    availableDays: [...DAYS],
  });

  const loadData = async () => {
    try {
      setLoading(true);
      const [dashRes, ordRes, tifRes] = await Promise.all([
        supplierAPI.getDashboard(),
        supplierAPI.getOrders("All"),
        supplierAPI.getTiffins(),
      ]);
      if (dashRes.data?.success) setStats(dashRes.data.data);
      if (ordRes.data?.success) setOrders(ordRes.data.data);
      if (tifRes.data?.success) setTiffins(tifRes.data.data);
    } catch {
      showToast?.("Could not load vendor data", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOrderStatus = async (orderId, status) => {
    try {
      const res = await supplierAPI.updateOrderStatus(orderId, status);
      if (res.data?.success) {
        showToast?.(`Order #${orderId} → ${status}`, "success");
        loadData();
      }
    } catch {
      showToast?.("Failed to update order", "error");
    }
  };

  const toggleDay = (day) => {
    setMeal((prev) => ({
      ...prev,
      availableDays: prev.availableDays.includes(day)
        ? prev.availableDays.filter((d) => d !== day)
        : [...prev.availableDays, day],
    }));
  };

  const handleMealPhoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setMeal((prev) => ({ ...prev, image: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleAddMeal = async (e) => {
    e.preventDefault();
    if (!meal.name || !meal.price) {
      showToast?.("Title and price are required", "error");
      return;
    }
    try {
      const res = await supplierAPI.createTiffin({
        ...meal,
        price: Number(meal.price),
        originalPrice: Number(meal.price) + 20,
        supplierId: savedVendor._id || undefined,
      });
      if (res.data?.success) {
        showToast?.("Meal added successfully!", "success");
        setMeal({
          name: "",
          description: "",
          price: "",
          image: "",
          address: savedVendor.address || "",
          type: "Veg",
          mealType: "Lunch",
          category: "North Indian",
          availableDays: [...DAYS],
        });
        setShowAddMeal(false);
        loadData();
      }
    } catch {
      showToast?.("Failed to add meal", "error");
    }
  };

  const handleDeleteMeal = async (id) => {
    try {
      await supplierAPI.deleteTiffin(id);
      showToast?.("Meal deleted", "success");
      loadData();
    } catch {
      showToast?.("Failed to delete meal", "error");
    }
  };

  return (
    <div className="portal-page">
      <header className="portal-header">
        <div className="portal-header-left">
          <div className="portal-back-btn">
            <FaStore />
          </div>
          <div>
            <h1 className="portal-title">{savedVendor.kitchenName || "SHRIPRA Vendor"}</h1>
            <p className="portal-subtitle">
              {savedVendor.deliveryRadiusKm ? `${savedVendor.deliveryRadiusKm} km radius` : "Vendor Portal"} •{" "}
              {savedVendor.address || "Indore"}
            </p>
          </div>
        </div>
        <button
          type="button"
          className="portal-switch-btn"
          onClick={() => navigate("/vendor/profile")}
        >
          <FaUserCircle /> Profile
        </button>
      </header>

      <div className="portal-container">
        <div className="portal-stats-grid">
          <div className="portal-stat-card">
            <div className="portal-stat-label">Total Orders</div>
            <div className="portal-stat-value">{stats.totalOrders}</div>
          </div>
          <div className="portal-stat-card">
            <div className="portal-stat-label">Revenue</div>
            <div className="portal-stat-value">₹{stats.totalRevenue}</div>
          </div>
          <div className="portal-stat-card">
            <div className="portal-stat-label">Active Meals</div>
            <div className="portal-stat-value">{tiffins.length}</div>
          </div>
        </div>

        <div className="portal-tabs">
          <button
            type="button"
            className={`portal-tab ${activeTab === "orders" ? "active" : ""}`}
            onClick={() => setActiveTab("orders")}
          >
            User Orders ({orders.length})
          </button>
          <button
            type="button"
            className={`portal-tab ${activeTab === "meals" ? "active" : ""}`}
            onClick={() => setActiveTab("meals")}
          >
            Add & Manage Meals ({tiffins.length})
          </button>
        </div>

        {activeTab === "orders" && (
          <div className="portal-card">
            <div className="portal-card-header">
              <h2 className="portal-card-title">Incoming User Orders</h2>
            </div>

            {loading ? (
              <div className="portal-empty">Loading orders...</div>
            ) : orders.length === 0 ? (
              <div className="portal-empty">No user orders yet.</div>
            ) : (
              <div className="portal-list">
                {orders.map((order) => (
                  <div key={order._id || order.orderId} className="portal-item">
                    <div className="portal-item-main">
                      <div className="portal-item-title">
                        <span>#{order.orderId}</span>
                        <span className={getBadgeClass(order.status)}>{order.status}</span>
                        <span>• ₹{order.totalAmount}</span>
                      </div>
                      <div className="portal-item-meta">
                        {order.itemsSummary || "Tiffin Order"} — {order.customerName || "Customer"} (
                        {order.customerPhone || "N/A"})
                      </div>
                      <div className="portal-item-meta">📍 {order.deliveryAddress}</div>
                    </div>

                    <div className="portal-actions">
                      {order.status === "Confirmed" && (
                        <>
                          <button
                            type="button"
                            className="portal-btn portal-btn--primary"
                            onClick={() => handleOrderStatus(order.orderId, "Preparing")}
                          >
                            <FaCheckCircle /> Accept
                          </button>
                          <button
                            type="button"
                            className="portal-btn portal-btn--danger"
                            onClick={() => handleOrderStatus(order.orderId, "Cancelled")}
                          >
                            <FaTimesCircle /> Reject
                          </button>
                        </>
                      )}
                      <select
                        className="portal-select"
                        style={{ width: "auto" }}
                        value={order.status}
                        onChange={(e) => handleOrderStatus(order.orderId, e.target.value)}
                      >
                        {ORDER_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "meals" && (
          <div className="portal-card">
            <div className="portal-card-header">
              <h2 className="portal-card-title">
                <FaUtensils /> Your Meals
              </h2>
              <button
                type="button"
                className="portal-btn portal-btn--primary"
                onClick={() => setShowAddMeal((prev) => !prev)}
              >
                <FaPlus /> {showAddMeal ? "Close" : "Add Meal"}
              </button>
            </div>

            {showAddMeal && (
              <form onSubmit={handleAddMeal} style={{ marginBottom: 20 }}>
                <div className="portal-form-grid">
                  <input
                    className="vendor-input"
                    placeholder="Meal Title *"
                    value={meal.name}
                    onChange={(e) => setMeal({ ...meal, name: e.target.value })}
                    required
                  />
                  <input
                    className="vendor-input"
                    type="number"
                    placeholder="Price (₹) *"
                    value={meal.price}
                    onChange={(e) => setMeal({ ...meal, price: e.target.value })}
                    required
                  />
                  <select
                    className="vendor-input"
                    value={meal.type}
                    onChange={(e) => setMeal({ ...meal, type: e.target.value })}
                  >
                    <option value="Veg">Veg</option>
                    <option value="Non-Veg">Non-Veg</option>
                    <option value="Jain">Jain</option>
                  </select>
                  <select
                    className="vendor-input"
                    value={meal.mealType}
                    onChange={(e) => setMeal({ ...meal, mealType: e.target.value })}
                  >
                    <option value="Breakfast">Breakfast</option>
                    <option value="Lunch">Lunch</option>
                    <option value="Dinner">Dinner</option>
                  </select>
                </div>

                <div className="vendor-field">
                  <input
                    className="vendor-input"
                    placeholder="Description (e.g. 4 Roti, Dal, Sabzi, Rice, Salad)"
                    value={meal.description}
                    onChange={(e) => setMeal({ ...meal, description: e.target.value })}
                  />
                </div>

                <div className="vendor-field">
                  <input
                    className="vendor-input"
                    placeholder="Kitchen / Pickup Address"
                    value={meal.address}
                    onChange={(e) => setMeal({ ...meal, address: e.target.value })}
                  />
                </div>

                <div className="vendor-field">
                  <label className="vendor-label">Meal Photo (Upload or URL)</label>
                  <div className="portal-form-grid">
                    <input
                      className="vendor-input"
                      type="file"
                      accept="image/*"
                      onChange={handleMealPhoto}
                    />
                    <input
                      className="vendor-input"
                      placeholder="Or paste photo URL..."
                      value={meal.image}
                      onChange={(e) => setMeal({ ...meal, image: e.target.value })}
                    />
                  </div>
                </div>

                <div className="vendor-field">
                  <label className="vendor-label">Available Days</label>
                  <div className="vendor-chip-group">
                    {DAYS.map((day) => (
                      <button
                        key={day}
                        type="button"
                        className={`vendor-chip ${meal.availableDays.includes(day) ? "selected" : ""}`}
                        onClick={() => toggleDay(day)}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>

                <button type="submit" className="portal-btn portal-btn--primary">
                  <FaCheckCircle /> Publish Meal
                </button>
              </form>
            )}

            <div className="portal-list">
              {tiffins.map((item) => (
                <div key={item._id} className="portal-item">
                  <div className="portal-item-main">
                    <div className="portal-item-title">
                      <span>{item.name}</span>
                      <span className="portal-badge portal-badge--green">₹{item.price}</span>
                      <span className="portal-badge portal-badge--orange">{item.type}</span>
                    </div>
                    <div className="portal-item-meta">
                      {item.mealType} • {item.description || "Fresh homemade meal"}
                    </div>
                    {item.availableDays?.length > 0 && (
                      <div className="portal-item-meta">
                        Days: {item.availableDays.join(", ")}
                      </div>
                    )}
                  </div>
                  <div className="portal-actions">
                    <button
                      type="button"
                      className="portal-btn portal-btn--danger"
                      onClick={() => handleDeleteMeal(item._id)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VendorDashboard;

