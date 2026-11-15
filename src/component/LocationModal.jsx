import React, { useState } from "react";
import { FaTimes, FaMapMarkerAlt, FaCheck, FaSearch, FaCrosshairs, FaSpinner } from "react-icons/fa";
import { useCart } from "../context/CartContext";

const POPULAR_AREAS = [
  { name: "Vijay Nagar, Indore", eta: "25-35 mins", status: "Delivering Now" },
  { name: "Palasia / New Palasia, Indore", eta: "20-30 mins", status: "Delivering Now" },
  { name: "Bhawarkua (Student Hub), Indore", eta: "30-40 mins", status: "Delivering Now" },
  { name: "Geeta Bhawan, Indore", eta: "20-25 mins", status: "Delivering Now" },
  { name: "Mahalaxmi Nagar, Indore", eta: "25-35 mins", status: "Delivering Now" },
  { name: "Super Corridor, Indore", eta: "35-45 mins", status: "Delivering Now" },
  { name: "Annapurna Road, Indore", eta: "30-35 mins", status: "Delivering Now" },
  { name: "Rau / Silicon City, Indore", eta: "40-50 mins", status: "Delivering Now" },
];

const LocationModal = ({ isOpen, onClose }) => {
  const { selectedLocation, setSelectedLocation, showToast, autoFetchLocation, isFetchingLocation } = useCart();
  const [searchQuery, setSearchQuery] = useState("");

  if (!isOpen) return null;

  const filteredAreas = POPULAR_AREAS.filter((a) =>
    a.name.toLowerCase().includes(searchQuery.toLowerCase().trim())
  );

  const handleSelect = (areaName) => {
    setSelectedLocation(areaName);
    showToast(`Delivery location set to ${areaName} 📍`, "success");
    onClose();
  };

  const handleGPSClick = async () => {
    const loc = await autoFetchLocation();
    if (loc) {
      onClose();
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        zIndex: 10000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#ffffff",
          borderRadius: "20px",
          maxWidth: "420px",
          width: "100%",
          maxHeight: "85vh",
          overflowY: "auto",
          padding: "20px",
          boxSizing: "border-box",
          animation: "scaleIn 0.2s ease",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <div>
            <h3 style={{ margin: 0, fontSize: "18px", color: "#222" }}>Select Delivery Location</h3>
            <small style={{ color: "#777", fontSize: "12px" }}>Where should we deliver your meals?</small>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: "#f0f0f0",
              border: "none",
              borderRadius: "50%",
              width: "32px",
              height: "32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <FaTimes />
          </button>
        </div>

        {/* GPS Auto Detect Button */}
        <button
          type="button"
          onClick={handleGPSClick}
          disabled={isFetchingLocation}
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            padding: "12px",
            background: "#fff0e6",
            border: "1.5px solid #ffd4b8",
            borderRadius: "12px",
            color: "orangered",
            fontWeight: 700,
            fontSize: "13px",
            cursor: isFetchingLocation ? "not-allowed" : "pointer",
            marginBottom: "14px",
          }}
        >
          {isFetchingLocation ? (
            <>
              <FaSpinner className="spin" /> Fetching live GPS location...
            </>
          ) : (
            <>
              <FaCrosshairs /> Detect My Current Location (GPS)
            </>
          )}
        </button>

        {/* Search */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "#f6f6f6",
            padding: "8px 14px",
            borderRadius: "12px",
            marginBottom: "16px",
            border: "1px solid #eee",
          }}
        >
          <FaSearch color="#888" size={13} />
          <input
            type="text"
            placeholder="Search colony, area or landmark in Indore..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              border: "none",
              outline: "none",
              background: "transparent",
              width: "100%",
              fontSize: "13px",
            }}
          />
        </div>

        {/* List of areas */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {filteredAreas.map((area) => {
            const isSelected = selectedLocation === area.name;

            return (
              <div
                key={area.name}
                onClick={() => handleSelect(area.name)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "12px 14px",
                  borderRadius: "12px",
                  border: isSelected ? "1.5px solid orangered" : "1px solid #eee",
                  background: isSelected ? "#fff5ef" : "#fafafa",
                  cursor: "pointer",
                  transition: "background 0.15s",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <FaMapMarkerAlt style={{ color: isSelected ? "orangered" : "#999", fontSize: "16px" }} />
                  <div>
                    <strong style={{ fontSize: "13px", color: "#222", display: "block" }}>
                      {area.name}
                    </strong>
                    <small style={{ fontSize: "11px", color: "#28a745", fontWeight: 600 }}>
                      ⚡ {area.eta} • {area.status}
                    </small>
                  </div>
                </div>

                {isSelected && (
                  <div
                    style={{
                      background: "orangered",
                      color: "white",
                      width: "22px",
                      height: "22px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "11px",
                    }}
                  >
                    <FaCheck />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LocationModal;
