import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaStore,
  FaUsers,
  FaClipboardList,
  FaPlus,
  FaCheckCircle,
} from "react-icons/fa";
import { adminAPI } from "../services/api";
import { useCart } from "../context/CartContext";
import "./Dashboard.css";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { showToast } = useCart();

  const [activeTab, setActiveTab] = useState("suppliers");
  const [overview, setOverview] = useState({
    totalUsers: 0,
    totalSuppliers: 0,
    verifiedSuppliers: 0,
    totalTiffins: 0,
    totalOrders: 0,
    totalRevenue: 0,
    activeOrders: 0,
  });
  const [suppliers, setSuppliers] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showAddSupplier, setShowAddSupplier] = useState(false);
  const [newSupplier, setNewSupplier] = useState({
    name: "",
    kitchenName: "",
    phone: "",
    address: "",
    city: "Indore",
  });

  const loadAdminData = async () => {
    try {
      setLoading(true);
      const [ovRes, supRes, usrRes, ordRes] = await Promise.all([
        adminAPI.getOverview(),
        adminAPI.getSuppliers(),
        adminAPI.getUsers(),
        adminAPI.getOrders(),
      ]);
      if (ovRes.data?.success) setOverview(ovRes.data.data);
      if (supRes.data?.success) setSuppliers(supRes.data.data);
      if (usrRes.data?.success) setUsers(usrRes.data.data);
      if (ordRes.data?.success) setOrders(ordRes.data.data);
    } catch {
      showToast?.("Could not load admin data. Is backend running?", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const handleToggleSupplier = async (supplier, field) => {
    try {
      await adminAPI.updateSupplierStatus(supplier._id, {
        [field]: !supplier[field],
      });
      showToast?.("Supplier status updated", "success");
      loadAdminData();
    } catch {
      showToast?.("Failed to update supplier", "error");
    }
  };

  const handleAddSupplier = async (e) => {
    e.preventDefault();
    if (!newSupplier.name || !newSupplier.kitchenName || !newSupplier.phone || !newSupplier.address) {
      showToast?.("Please fill all required supplier fields", "error");
      return;
    }
    try {
      const res = await adminAPI.addSupplier(newSupplier);
      if (res.data?.success) {
        showToast?.("New supplier added!", "success");
        setNewSupplier({ name: "", kitchenName: "", phone: "", address: "", city: "Indore" });
        setShowAddSupplier(false);
        loadAdminData();
      }
    } catch {
      showToast?.("Failed to add supplier", "error");
    }
  };

  const handleRoleChange = async (userId, role) => {
    try {
      await adminAPI.updateUserRole(userId, role);
      showToast?.(`User role updated to ${role}`, "success");
      loadAdminData();
    } catch {
      showToast?.("Failed to update role", "error");
    }
  };

  return (
    <div className="portal-page">
      <header className="portal-header portal-header--admin">
        <div className="portal-header-left">
          <button type="button" className="portal-back-btn" onClick={() => navigate("/profile")}>
            <FaArrowLeft />
          </button>
          <div>
            <h1 className="portal-title">SHRIPRA Admin Control</h1>
            <p className="portal-subtitle">Platform overview, suppliers, users & orders</p>
          </div>
        </div>
        <button
          type="button"
          className="portal-switch-btn"
          onClick={() => navigate("/supplier")}
        >
          <FaStore /> Supplier Portal
        </button>
      </header>

      <div className="portal-container">
        <div className="portal-stats-grid">
          <div className="portal-stat-card">
            <div className="portal-stat-label">Platform Revenue</div>
            <div className="portal-stat-value">₹{overview.totalRevenue}</div>
          </div>
          <div className="portal-stat-card">
            <div className="portal-stat-label">Total Orders</div>
            <div className="portal-stat-value">{overview.totalOrders}</div>
          </div>
          <div className="portal-stat-card">
            <div className="portal-stat-label">Suppliers</div>
            <div className="portal-stat-value">
              {overview.verifiedSuppliers}/{overview.totalSuppliers}
            </div>
          </div>
          <div className="portal-stat-card">
            <div className="portal-stat-label">Registered Users</div>
            <div className="portal-stat-value">{overview.totalUsers}</div>
          </div>
        </div>

        <div className="portal-tabs">
          <button
            type="button"
            className={`portal-tab portal-tab--admin ${activeTab === "suppliers" ? "active" : ""}`}
            onClick={() => setActiveTab("suppliers")}
          >
            <FaStore /> Suppliers ({suppliers.length})
          </button>
          <button
            type="button"
            className={`portal-tab portal-tab--admin ${activeTab === "users" ? "active" : ""}`}
            onClick={() => setActiveTab("users")}
          >
            <FaUsers /> Users ({users.length})
          </button>
          <button
            type="button"
            className={`portal-tab portal-tab--admin ${activeTab === "orders" ? "active" : ""}`}
            onClick={() => setActiveTab("orders")}
          >
            <FaClipboardList /> All Orders ({orders.length})
          </button>
        </div>

        {activeTab === "suppliers" && (
          <div className="portal-card">
            <div className="portal-card-header">
              <h2 className="portal-card-title">Registered Tiffin Suppliers</h2>
              <button
                type="button"
                className="portal-btn portal-btn--dark"
                onClick={() => setShowAddSupplier((prev) => !prev)}
              >
                <FaPlus /> {showAddSupplier ? "Close" : "Add Supplier"}
              </button>
            </div>

            {showAddSupplier && (
              <form onSubmit={handleAddSupplier} style={{ marginBottom: 20 }}>
                <div className="portal-form-grid">
                  <input
                    className="portal-input"
                    placeholder="Owner Name *"
                    value={newSupplier.name}
                    onChange={(e) => setNewSupplier({ ...newSupplier, name: e.target.value })}
                  />
                  <input
                    className="portal-input"
                    placeholder="Kitchen Name *"
                    value={newSupplier.kitchenName}
                    onChange={(e) => setNewSupplier({ ...newSupplier, kitchenName: e.target.value })}
                  />
                  <input
                    className="portal-input"
                    placeholder="Phone *"
                    value={newSupplier.phone}
                    onChange={(e) => setNewSupplier({ ...newSupplier, phone: e.target.value })}
                  />
                  <input
                    className="portal-input"
                    placeholder="Address *"
                    value={newSupplier.address}
                    onChange={(e) => setNewSupplier({ ...newSupplier, address: e.target.value })}
                  />
                </div>
                <button type="submit" className="portal-btn portal-btn--dark">
                  <FaCheckCircle /> Save Supplier
                </button>
              </form>
            )}

            {loading ? (
              <div className="portal-empty">Loading suppliers...</div>
            ) : (
              <div className="portal-list">
                {suppliers.map((sup) => (
                  <div key={sup._id} className="portal-item">
                    <div className="portal-item-main">
                      <div className="portal-item-title">
                        <span>{sup.kitchenName}</span>
                        <span
                          className={`portal-badge ${
                            sup.isVerified ? "portal-badge--green" : "portal-badge--orange"
                          }`}
                        >
                          {sup.isVerified ? "Verified" : "Pending"}
                        </span>
                        <span
                          className={`portal-badge ${
                            sup.isActive ? "portal-badge--blue" : "portal-badge--red"
                          }`}
                        >
                          {sup.isActive ? "Active" : "Suspended"}
                        </span>
                      </div>
                      <div className="portal-item-meta">
                        Owner: {sup.name} • {sup.phone} • ⭐ {sup.rating} ({sup.totalOrders} orders)
                      </div>
                      <div className="portal-item-meta">📍 {sup.address}</div>
                    </div>

                    <div className="portal-actions">
                      <button
                        type="button"
                        className="portal-btn portal-btn--outline"
                        onClick={() => handleToggleSupplier(sup, "isVerified")}
                      >
                        {sup.isVerified ? "Revoke Verify" : "Verify"}
                      </button>
                      <button
                        type="button"
                        className={`portal-btn ${
                          sup.isActive ? "portal-btn--danger" : "portal-btn--dark"
                        }`}
                        onClick={() => handleToggleSupplier(sup, "isActive")}
                      >
                        {sup.isActive ? "Suspend" : "Activate"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "users" && (
          <div className="portal-card">
            <div className="portal-card-header">
              <h2 className="portal-card-title">Users & Role Management</h2>
            </div>
            {users.length === 0 ? (
              <div className="portal-empty">No registered users yet.</div>
            ) : (
              <div className="portal-list">
                {users.map((u) => (
                  <div key={u._id} className="portal-item">
                    <div className="portal-item-main">
                      <div className="portal-item-title">
                        <span>{u.name}</span>
                        <span className="portal-badge portal-badge--gray">
                          {u.role || "customer"}
                        </span>
                      </div>
                      <div className="portal-item-meta">
                        {u.phone} • {u.email || "No email"} • Wallet: ₹{u.walletBalance ?? 0}
                      </div>
                    </div>
                    <div className="portal-actions">
                      <select
                        className="portal-select"
                        style={{ width: "auto" }}
                        value={u.role || "customer"}
                        onChange={(e) => handleRoleChange(u._id, e.target.value)}
                      >
                        <option value="customer">Customer</option>
                        <option value="supplier">Supplier</option>
                        <option value="admin">Admin</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "orders" && (
          <div className="portal-card">
            <div className="portal-card-header">
              <h2 className="portal-card-title">All Platform Orders</h2>
            </div>
            {orders.length === 0 ? (
              <div className="portal-empty">No orders placed yet.</div>
            ) : (
              <div className="portal-list">
                {orders.map((order) => (
                  <div key={order._id || order.orderId} className="portal-item">
                    <div className="portal-item-main">
                      <div className="portal-item-title">
                        <span>#{order.orderId}</span>
                        <span className="portal-badge portal-badge--blue">{order.status}</span>
                        <span>• ₹{order.totalAmount}</span>
                      </div>
                      <div className="portal-item-meta">
                        {order.itemsSummary || "Tiffin Order"} — {order.customerName || "Customer"} (
                        {order.customerPhone || "N/A"})
                      </div>
                      <div className="portal-item-meta">📍 {order.deliveryAddress}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

