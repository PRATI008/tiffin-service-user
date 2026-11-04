import React, { useState } from "react";
import "../component/CSS/TiffinFilter.css";
import {
  FaSlidersH,
  FaLeaf,
  FaStar,
  FaRupeeSign,
  FaTimes,
  FaFire,
  FaHeart,
} from "react-icons/fa";

const TiffinFilter = ({ filters, onFilterChange, onClearFilters }) => {
  const [showFilter, setShowFilter] = useState(false);

  // Calculate active filter count
  const activeCount =
    (filters.foodType !== "All" ? 1 : 0) +
    (filters.rating !== "All" ? 1 : 0) +
    (filters.price !== "All" ? 1 : 0) +
    (filters.meal !== "All" ? 1 : 0) +
    (filters.offer ? 1 : 0) +
    (filters.favoritesOnly ? 1 : 0) +
    (filters.sort !== "Popular" ? 1 : 0);

  const toggleVeg = () => {
    onFilterChange("foodType", filters.foodType === "Veg" ? "All" : "Veg");
  };

  const toggleRating = () => {
    onFilterChange("rating", filters.rating === "4+" ? "All" : "4+");
  };

  const togglePrice = () => {
    onFilterChange(
      "price",
      filters.price === "Under ₹150" ? "All" : "Under ₹150"
    );
  };

  const toggleOffer = () => {
    onFilterChange("offer", !filters.offer);
  };

  const toggleFavoritesOnly = () => {
    onFilterChange("favoritesOnly", !filters.favoritesOnly);
  };

  return (
    <>
      {/* ================================
          FILTER BAR
      ================================= */}
      <section className="filter-section">
        <div className="filter-top">
          <div className="filter-title">
            <FaSlidersH />
            <div>
              <h3>Filter Tiffins</h3>
              <p>Find your perfect meal</p>
            </div>
          </div>

          <button
            type="button"
            className="filter-open-btn"
            onClick={() => setShowFilter(true)}
            aria-label="Open filter options"
          >
            <FaSlidersH />
            Filters {activeCount > 0 ? `(${activeCount})` : ""}
          </button>
        </div>

        {/* Quick Filters */}
        <div className="quick-filters">
          <button
            type="button"
            className={filters.favoritesOnly ? "selected" : ""}
            onClick={toggleFavoritesOnly}
            style={{
              color: filters.favoritesOnly ? "#e53935" : undefined,
              borderColor: filters.favoritesOnly ? "#e53935" : undefined,
            }}
          >
            <FaHeart style={{ color: "#e53935" }} />
            Favorites
          </button>

          <button
            type="button"
            className={filters.foodType === "Veg" ? "selected" : ""}
            onClick={toggleVeg}
          >
            <FaLeaf style={{ color: "#2e7d32" }} />
            Veg
          </button>

          <button
            type="button"
            className={filters.rating === "4+" ? "selected" : ""}
            onClick={toggleRating}
          >
            <FaStar style={{ color: "#f59e0b" }} />
            4+ Rating
          </button>

          <button
            type="button"
            className={filters.price === "Under ₹150" ? "selected" : ""}
            onClick={togglePrice}
          >
            <FaRupeeSign />
            Under ₹150
          </button>

          <button
            type="button"
            className={filters.offer ? "selected" : ""}
            onClick={toggleOffer}
          >
            <FaFire style={{ color: "orangered" }} /> Offers
          </button>

          <button
            type="button"
            className={`filter-icon-pill ${activeCount > 0 ? "selected" : ""}`}
            onClick={() => setShowFilter(true)}
            title="More Filters"
            style={{
              background: activeCount > 0 ? "#fff0e8" : "white",
              borderColor: activeCount > 0 ? "orangered" : "#e5e5e5",
              color: activeCount > 0 ? "orangered" : "#444",
            }}
          >
            <FaSlidersH /> All Filters
          </button>
        </div>
      </section>

      {/* =================================
          FILTER BOTTOM SHEET MODAL
      ================================= */}
      {showFilter && (
        <div className="filter-overlay" onClick={() => setShowFilter(false)}>
          <div
            className="filter-sheet"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            {/* Header */}
            <div className="filter-sheet-header">
              <div>
                <h2>Filters</h2>
                <p>Customize your tiffin search</p>
              </div>

              <button
                type="button"
                onClick={() => setShowFilter(false)}
                className="close-filter"
                aria-label="Close filters"
              >
                <FaTimes />
              </button>
            </div>

            {/* Food Type */}
            <div className="filter-group">
              <h4>Food Type</h4>
              <div className="filter-options">
                {["All", "Veg", "Non-Veg"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={filters.foodType === item ? "active-option" : ""}
                    onClick={() => onFilterChange("foodType", item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Rating */}
            <div className="filter-group">
              <h4>Rating</h4>
              <div className="filter-options">
                {["All", "4+", "4.5+"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={filters.rating === item ? "active-option" : ""}
                    onClick={() => onFilterChange("rating", item)}
                  >
                    {item === "All" ? "All Ratings" : `⭐ ${item}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div className="filter-group">
              <h4>Price Range</h4>
              <div className="filter-options">
                {["All", "Under ₹100", "Under ₹150", "₹150 - ₹250"].map(
                  (item) => (
                    <button
                      key={item}
                      type="button"
                      className={filters.price === item ? "active-option" : ""}
                      onClick={() => onFilterChange("price", item)}
                    >
                      {item}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Meal Type */}
            <div className="filter-group">
              <h4>Meal Type</h4>
              <div className="filter-options">
                {["All", "Breakfast", "Lunch", "Dinner"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={filters.meal === item ? "active-option" : ""}
                    onClick={() => onFilterChange("meal", item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort */}
            <div className="filter-group">
              <h4>Sort By</h4>
              <select
                value={filters.sort}
                onChange={(e) => onFilterChange("sort", e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px",
                  borderRadius: "10px",
                  border: "1px solid #ddd",
                  fontSize: "14px",
                  outline: "none",
                  background: "#fafafa",
                }}
              >
                <option value="Popular">Most Popular</option>
                <option value="Rating">Highest Rating</option>
                <option value="Low">Price: Low to High</option>
                <option value="High">Price: High to Low</option>
              </select>
            </div>

            {/* Bottom Buttons */}
            <div
              className="filter-actions"
              style={{
                display: "flex",
                gap: "10px",
                marginTop: "20px",
                paddingTop: "15px",
                borderTop: "1px solid #f0f0f0",
              }}
            >
              <button
                type="button"
                className="clear-btn"
                onClick={onClearFilters}
                style={{
                  flex: 1,
                  padding: "12px",
                  background: "#f4f4f4",
                  border: "none",
                  borderRadius: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                  color: "#555",
                }}
              >
                Clear All
              </button>

              <button
                type="button"
                className="apply-btn"
                onClick={() => setShowFilter(false)}
                style={{
                  flex: 2,
                  padding: "12px",
                  background: "orangered",
                  color: "white",
                  border: "none",
                  borderRadius: "12px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Apply Filters {activeCount > 0 ? `(${activeCount})` : ""}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TiffinFilter;
