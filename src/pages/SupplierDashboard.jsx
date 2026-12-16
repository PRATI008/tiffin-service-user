import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaUtensils,
  FaPlus,
  FaTrash,
  FaCheckCircle,
  FaUserShield,
} from "react-icons/fa";
import { supplierAPI } from "../services/api";
import { useCart } from "../context/CartContext";
import "./Dashboard.css";

const ORDER_STATUSES = ["Confirmed", "Preparing", "Out for Delivery", "Delivered", "Cancelled"];

const getBadgeClass = (status) => {
  if (status === "Delivered") return "portal-badge portal-badge--green";
  if (status === "Cancelled") return "portal-badge portal-badge--red";
  if (status === "Out for Delivery") return "portal-badge portal-badge--blue";
  return "portal-badge portal-badge--orange";
};

const SupplierDashboard = () => {
  const navigate = useNavigate();
  const { showToast } = useCart();

  const [activeTab, setActiveTab] = useState("orders");
  const [statusFilter, setStatusFilter] = useState("All");
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    activeTiffins: 0,
    totalTiffins: 0,
    statusCounts: {},
  });
  const [orders, setOrders] = useState([]);
  const [tiffins, setTiffins] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newTiffin, setNewTiffin] = useState({
    name: "",
    category: "North Indian",
    type: "Veg",
    mealType: "Lunch",
    price: "",
    originalPrice: "",
    badge: "Fresh",
    description: "",
  });

  const loadData = async () => {
    try {
      setLoading(true);
      const [dashRes, ordersRes, tiffinsRes] = await Promise.all([
        supplierAPI.getDashboard(),
        supplierAPI.getOrders(statusFilter),
        supplierAPI.getTiffins(),
      ]);
      if (dashRes.data?.success) setStats(dashRes.data.data);
      if (ordersRes.data?.success) setOrders(ordersRes.data.data);
      if (tiffinsRes.data?.success) setTiffins(tiffinsRes.data.data);
    } catch (err) {
      showToast?.("Could not load supplier data. Is backend running?", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [statusFilter]);

  const handleStatusChange = async (orderId, nextStatus) => {
    try {
      const res = await supplierAPI.updateOrderStatus(orderId, nextStatus);
      if (res.data?.success) {
        showToast?.(`Order ${orderId} updated to ${nextStatus}`, "success");
        loadData();
      }
    } catch {
      showToast?.("Failed to update order status", "error");
    }
  };

  const handleAddTiffin = async (e) => {
    e.preventDefault();
    if (!newTiffin.name || !newTiffin.price) {
      showToast?.("Please enter tiffin name and price", "error");
      return;
    }
    try {
      const res = await supplierAPI.createTiffin({
        ...newTiffin,
        price: Number(newTiffin.price),
        originalPrice: Number(newTiffin.originalPrice || newTiffin.price),
      });
      if (res.data?.success) {
        showToast?.("New tiffin added to menu!", "success");
        setNewTiffin({
          name: "",
          category: "North Indian",
          type: "Veg",
          mealType: "Lunch",
          price: "",
          originalPrice: "",
          badge: "Fresh",
          description: "",
        });
        setShowAddForm(false);
        loadData();
      }
    } catch {
      showToast?.("Failed to add tiffin", "error");
    }
  };

  const handleToggleAvailability = async (tiffin) => {
    try {
      await supplierAPI.updateTiffin(tiffin._id, {
        isAvailable: tiffin.isAvailable === false,
      });
      showToast?.(`${tiffin.name} availability updated`, "success");
      loadData();
    } catch {
      showToast?.("Failed to update tiffin", "error");
    }
  };

  const handleDeleteTiffin = async (id) => {
    try {
      await supplierAPI.deleteTiffin(id);
      showToast?.("Tiffin removed", "success");
      loadData();
    } catch {
      showToast?.("Failed to remove tiffin", "error");
    }
  };

  return (
    <div className="portal-page">
      <header className="portal-header">
        <div className="portal-header-left">
          <button type="button" className="portal-back-btn" onClick={() => navigate("/profile")}>
            <FaArrowLeft />
          </button>
          <div>
            <h1 className="portal-title">Supplier Kitchen Portal</h1>
            <p className="portal-subtitle">Manage live tiffin orders & daily menu</p>
          </div>
        </div>
        <button
          type="button"
          className="portal-switch-btn"
          onClick={() => navigate("/admin")}
        >
          <FaUserShield /> Admin Panel
        </button>
      </header>

      <div className="portal-container">
        <div className="portal-stats-grid">
          <div className="portal-stat-card">
            <div className="portal-stat-label">Total Orders</div>
            <div className="portal-stat-value">{stats.totalOrders}</div>
          </div>
          <div className="portal-stat-card">
            <div className="portal-stat-label">Kitchen Revenue</div>
            <div className="portal-stat-value">₹{stats.totalRevenue}</div>
          </div>
          <div className="portal-stat-card">
            <div className="portal-stat-label">Pending / Preparing</div>
            <div className="portal-stat-value">
              {(stats.statusCounts?.Confirmed || 0) + (stats.statusCounts?.Preparing || 0)}
            </div>
          </div>
          <div className="portal-stat-card">
            <div className="portal-stat-label">Active Menu Items</div>
            <div className="portal-stat-value">
              {stats.activeTiffins}/{stats.totalTiffins}
            </div>
          </div>
        </div>

        <div className="portal-tabs">
          <button
            type="button"
            className={`portal-tab ${activeTab === "orders" ? "active" : ""}`}
            onClick={() => setActiveTab("orders")}
          >
            Live Orders ({orders.length})
          </button>
          <button
            type="button"
            className={`portal-tab ${activeTab === "menu" ? "active" : ""}`}
            onClick={() => setActiveTab("menu")}
          >
            My Tiffin Menu ({tiffins.length})
          </button>
        </div>

        {activeTab === "orders" && (
          <div className="portal-card">
            <div className="portal-card-header">
              <h2 className="portal-card-title">Incoming & Active Orders</h2>
              <select
                className="portal-select"
                style={{ width: "auto" }}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                {ORDER_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {loading ? (
              <div className="portal-empty">Loading orders...</div>
            ) : orders.length === 0 ? (
              <div className="portal-empty">No orders found for this filter.</div>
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
                      <select
                        className="portal-select"
                        style={{ width: "auto" }}
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.orderId, e.target.value)}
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

        {activeTab === "menu" && (
          <div className="portal-card">
            <div className="portal-card-header">
              <h2 className="portal-card-title">
                <FaUtensils /> Kitchen Tiffin Menu
              </h2>
              <button
                type="button"
                className="portal-btn portal-btn--primary"
                onClick={() => setShowAddForm((prev) => !prev)}
              >
                <FaPlus /> {showAddForm ? "Close Form" : "Add New Tiffin"}
              </button>
            </div>

            {showAddForm && (
              <form onSubmit={handleAddTiffin} style={{ marginBottom: 20 }}>
                <div className="portal-form-grid">
                  <input
                    className="portal-input"
                    placeholder="Tiffin Name *"
                    value={newTiffin.name}
                    onChange={(e) => setNewTiffin({ ...newTiffin, name: e.target.value })}
                  />
                  <input
                    className="portal-input"
                    type="number"
                    placeholder="Price (₹) *"
                    value={newTiffin.price}
                    onChange={(e) => setNewTiffin({ ...newTiffin, price: e.target.value })}
                  />
                  <select
                    className="portal-select"
                    value={newTiffin.type}
                    onChange={(e) => setNewTiffin({ ...newTiffin, type: e.target.value })}
                  >
                    <option value="Veg">Veg</option>
                    <option value="Non-Veg">Non-Veg</option>
                    <option value="Jain">Jain</option>
                  </select>
                  <select
                    className="portal-select"
                    value={newTiffin.mealType}
                    onChange={(e) => setNewTiffin({ ...newTiffin, mealType: e.target.value })}
                  >
                    <option value="Breakfast">Breakfast</option>
                    <option value="Lunch">Lunch</option>
                    <option value="Dinner">Dinner</option>
                  </select>
                  <input
                    className="portal-input"
                    placeholder="Category (e.g. North Indian)"
                    value={newTiffin.category}
                    onChange={(e) => setNewTiffin({ ...newTiffin, category: e.target.value })}
                  />
                  <input
                    className="portal-input"
                    placeholder="Description"
                    value={newTiffin.description}
                    onChange={(e) => setNewTiffin({ ...newTiffin, description: e.target.value })}
                  />
                </div>
                <button type="submit" className="portal-btn portal-btn--primary">
                  <FaCheckCircle /> Save Tiffin
                </button>
              </form>
            )}

            <div className="portal-list">
              {tiffins.map((tiffin) => (
                <div key={tiffin._id} className="portal-item">
                  <div className="portal-item-main">
                    <div className="portal-item-title">
                      <span>{tiffin.name}</span>
                      <span
                        className={`portal-badge ${
                          tiffin.isAvailable === false
                            ? "portal-badge--red"
                            : "portal-badge--green"
                        }`}
                      >
                        {tiffin.isAvailable === false ? "Unavailable" : "Available"}
                      </span>
                    </div>
                    <div className="portal-item-meta">
                      ₹{tiffin.price} • {tiffin.type} • {tiffin.mealType} • {tiffin.category}
                    </div>
                  </div>
                  <div className="portal-actions">
                    <button
                      type="button"
                      className="portal-btn portal-btn--outline"
                      onClick={() => handleToggleAvailability(tiffin)}
                    >
                      {tiffin.isAvailable === false ? "Mark Available" : "Mark Sold Out"}
                    </button>
                    <button
                      type="button"
                      className="portal-btn portal-btn--danger"
                      onClick={() => handleDeleteTiffin(tiffin._id)}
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

export default SupplierDashboard;

