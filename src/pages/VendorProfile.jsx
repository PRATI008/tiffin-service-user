import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaCheckCircle, FaSignOutAlt } from "react-icons/fa";
import { supplierAPI } from "../services/api";
import { useCart } from "../context/CartContext";
import "./Dashboard.css";
import "./Vendor.css";

const CATEGORY_OPTIONS = [
  "Veg",
  "Non-Veg",
  "Jain",
  "North Indian",
  "South Indian",
  "Thali",
  "Healthy",
  "Breakfast",
  "Combo",
];

const DEFAULT_SLOTS = [
  { mealType: "Breakfast", available: true, from: "08:00", to: "10:30" },
  { mealType: "Lunch", available: true, from: "12:00", to: "14:30" },
  { mealType: "Dinner", available: true, from: "19:30", to: "22:00" },
];

const VendorProfile = () => {
  const navigate = useNavigate();
  const { showToast } = useCart();

  const savedVendor = JSON.parse(localStorage.getItem("shripra_vendor") || "{}");

  const [form, setForm] = useState({
    name: savedVendor.name || "",
    kitchenName: savedVendor.kitchenName || "",
    phone: savedVendor.phone || "",
    email: savedVendor.email || "",
    address: savedVendor.address || "",
    city: savedVendor.city || "Indore",
    shopPhoto: savedVendor.shopPhoto || "",
    categories: savedVendor.categories?.length ? savedVendor.categories : ["Veg", "North Indian"],
    deliverySlots: savedVendor.deliverySlots?.length ? savedVendor.deliverySlots : DEFAULT_SLOTS,
    deliveryRadiusKm: savedVendor.deliveryRadiusKm ?? 5,
    priceRangeMin: savedVendor.priceRangeMin ?? 70,
    priceRangeMax: savedVendor.priceRangeMax ?? 220,
  });

  const [saving, setSaving] = useState(false);

  const toggleCategory = (cat) => {
    setForm((prev) => ({
      ...prev,
      categories: prev.categories.includes(cat)
        ? prev.categories.filter((c) => c !== cat)
        : [...prev.categories, cat],
    }));
  };

  const updateSlot = (idx, field, value) => {
    setForm((prev) => {
      const next = [...prev.deliverySlots];
      next[idx] = { ...next[idx], [field]: value };
      return { ...prev, deliverySlots: next };
    });
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({ ...prev, shopPhoto: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      if (savedVendor._id) {
        const res = await supplierAPI.updateProfile(savedVendor._id, form);
        if (res.data?.success) {
          localStorage.setItem("shripra_vendor", JSON.stringify(res.data.data));
          showToast?.("Vendor profile saved!", "success");
          navigate("/vendor/dashboard");
          return;
        }
      }
      localStorage.setItem("shripra_vendor", JSON.stringify({ ...savedVendor, ...form }));
      showToast?.("Profile saved locally!", "success");
      navigate("/vendor/dashboard");
    } catch {
      showToast?.("Failed to save profile", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("shripra_vendor");
    navigate("/vendor/login");
  };

  return (
    <div className="portal-page">
      <header className="portal-header">
        <div className="portal-header-left">
          <button
            type="button"
            className="portal-back-btn"
            onClick={() => navigate("/vendor/dashboard")}
          >
            <FaArrowLeft />
          </button>
          <div>
            <h1 className="portal-title">Vendor Kitchen Profile</h1>
            <p className="portal-subtitle">Shop details, delivery slots, km radius & price range</p>
          </div>
        </div>
        <button type="button" className="portal-switch-btn" onClick={handleLogout}>
          <FaSignOutAlt /> Logout
        </button>
      </header>

      <div className="portal-container">
        <form onSubmit={handleSave} className="portal-card">
          <div className="portal-form-grid">
            <div className="vendor-field">
              <label className="vendor-label">Owner Name *</label>
              <input
                className="vendor-input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div className="vendor-field">
              <label className="vendor-label">Kitchen / Shop Name *</label>
              <input
                className="vendor-input"
                value={form.kitchenName}
                onChange={(e) => setForm({ ...form, kitchenName: e.target.value })}
                required
              />
            </div>
            <div className="vendor-field">
              <label className="vendor-label">Phone Number *</label>
              <input
                className="vendor-input"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
              />
            </div>
            <div className="vendor-field">
              <label className="vendor-label">Email</label>
              <input
                className="vendor-input"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
          </div>

          <div className="vendor-field">
            <label className="vendor-label">Full Address Details *</label>
            <input
              className="vendor-input"
              placeholder="Shop no, Street, Landmark, City"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              required
            />
          </div>

          <div className="vendor-field">
            <label className="vendor-label">Shop Photo (Upload or Image URL)</label>
            <div className="portal-form-grid">
              <input className="vendor-input" type="file" accept="image/*" onChange={handlePhotoUpload} />
              <input
                className="vendor-input"
                placeholder="Or paste photo URL..."
                value={form.shopPhoto}
                onChange={(e) => setForm({ ...form, shopPhoto: e.target.value })}
              />
            </div>
            {form.shopPhoto && (
              <img src={form.shopPhoto} alt="Shop preview" className="vendor-photo-preview" />
            )}
          </div>

          <div className="vendor-field">
            <label className="vendor-label">Categories (Select multiple)</label>
            <div className="vendor-chip-group">
              {CATEGORY_OPTIONS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`vendor-chip ${form.categories.includes(cat) ? "selected" : ""}`}
                  onClick={() => toggleCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="vendor-field">
            <label className="vendor-label">Delivery Time Slots (From – To)</label>
            {form.deliverySlots.map((slot, idx) => (
              <div key={slot.mealType} className="vendor-slot-row">
                <label style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600 }}>
                  <input
                    type="checkbox"
                    checked={slot.available}
                    onChange={(e) => updateSlot(idx, "available", e.target.checked)}
                  />
                  {slot.mealType}
                </label>
                <input
                  type="time"
                  className="vendor-input"
                  disabled={!slot.available}
                  value={slot.from}
                  onChange={(e) => updateSlot(idx, "from", e.target.value)}
                />
                <input
                  type="time"
                  className="vendor-input"
                  disabled={!slot.available}
                  value={slot.to}
                  onChange={(e) => updateSlot(idx, "to", e.target.value)}
                />
              </div>
            ))}
          </div>

          <div className="portal-form-grid">
            <div className="vendor-field">
              <label className="vendor-label">Delivery Area Radius (km)</label>
              <input
                type="number"
                min="1"
                max="50"
                className="vendor-input"
                value={form.deliveryRadiusKm}
                onChange={(e) => setForm({ ...form, deliveryRadiusKm: Number(e.target.value) })}
              />
            </div>
            <div className="vendor-field">
              <label className="vendor-label">Min Meal Price (₹)</label>
              <input
                type="number"
                className="vendor-input"
                value={form.priceRangeMin}
                onChange={(e) => setForm({ ...form, priceRangeMin: Number(e.target.value) })}
              />
            </div>
            <div className="vendor-field">
              <label className="vendor-label">Max Meal Price (₹)</label>
              <input
                type="number"
                className="vendor-input"
                value={form.priceRangeMax}
                onChange={(e) => setForm({ ...form, priceRangeMax: Number(e.target.value) })}
              />
            </div>
          </div>

          <button type="submit" className="vendor-submit-btn" disabled={saving}>
            <FaCheckCircle /> {saving ? "Saving..." : "Save Profile & Go to Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default VendorProfile;

