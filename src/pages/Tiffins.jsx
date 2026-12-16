import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import "../pages/Tiffins.css";
import TiffinCategory from "../component/TiffinCategory";
import TiffinCards from "../component/TiffinCards";
import TiffinFilter from "../component/TiffinFilter";
import FloatingCartBar from "../component/FloatingCartBar";
import Footer from "../component/Footer";
import { FaArrowLeft, FaSearch, FaShoppingCart, FaTimes } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { tiffinsData } from "../data/tiffinData";
import { tiffinAPI } from "../services/api";
import { io } from "socket.io-client";

const INITIAL_FILTERS = {
  foodType: "All",
  rating: "All",
  price: "All",
  meal: "All",
  offer: false,
  favoritesOnly: false,
  sort: "Popular",
};

const Tiffins = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { cartCount, isFavorite } = useCart();

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [liveTiffins, setLiveTiffins] = useState(tiffinsData);

  useEffect(() => {
    const fetchLiveTiffins = async () => {
      try {
        const res = await tiffinAPI.getAll();
        if (res.data?.success && Array.isArray(res.data.data)) {
          setLiveTiffins(
            res.data.data.map((t) => ({ ...t, id: t._id || t.id }))
          );
        }
      } catch {
        // fallback to tiffinsData
      }
    };
    fetchLiveTiffins();

    const socketUrl = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace("/api", "");
    const socket = io(socketUrl);
    socket.on("meal-added", (m) => {
      const normalized = { ...m, id: m._id || m.id };
      setLiveTiffins((prev) => [normalized, ...prev.filter((x) => x.id !== normalized.id)]);
    });
    socket.on("meal-updated", (m) => {
      const normalized = { ...m, id: m._id || m.id };
      setLiveTiffins((prev) => prev.map((x) => (x.id === normalized.id ? normalized : x)));
    });
    socket.on("meal-deleted", ({ id }) => {
      setLiveTiffins((prev) => prev.filter((x) => x.id !== id && x._id !== id));
    });
    return () => socket.disconnect();
  }, []);

  // Sync state from URL parameters on initial load / URL change
  useEffect(() => {
    const urlSearch = searchParams.get("search");
    const urlCategory = searchParams.get("category");
    const urlOffers = searchParams.get("offers");
    const urlFoodType = searchParams.get("type");
    const urlFavorites = searchParams.get("favorites");

    if (urlSearch) {
      setSearchQuery(urlSearch);
      setSearchOpen(true);
    }
    if (urlCategory) {
      setActiveCategory(urlCategory);
    }
    if (urlOffers === "true") {
      setFilters((prev) => ({ ...prev, offer: true }));
    }
    if (urlFoodType) {
      setFilters((prev) => ({ ...prev, foodType: urlFoodType }));
    }
    if (urlFavorites === "true") {
      setFilters((prev) => ({ ...prev, favoritesOnly: true }));
    }
  }, [searchParams]);

  // Handle category selection
  const handleSelectCategory = (categoryName) => {
    setActiveCategory(categoryName);
  };

  // Handle single filter change
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // Reset all filters and search
  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setActiveCategory("All");
    setSearchQuery("");
    setSearchOpen(false);
    setSearchParams({});
  };

  // Filter & sort logic
  const filteredTiffins = useMemo(() => {
    let result = [...liveTiffins];

    // 0. Favorites Filter
    if (filters.favoritesOnly) {
      result = result.filter((item) => isFavorite(item.id));
    }

    // 1. Text Search Filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          (item.description && item.description.toLowerCase().includes(q))
      );
    }

    // 2. Category Filter
    if (activeCategory && activeCategory !== "All") {
      const cat = activeCategory.toLowerCase();
      if (cat === "veg") {
        result = result.filter((item) => item.type === "Veg");
      } else if (cat === "non-veg") {
        result = result.filter((item) => item.type === "Non-Veg");
      } else if (cat === "breakfast" || cat === "lunch" || cat === "dinner") {
        result = result.filter(
          (item) =>
            (item.mealType && item.mealType.toLowerCase() === cat) ||
            item.category.toLowerCase() === cat
        );
      } else {
        result = result.filter(
          (item) => item.category.toLowerCase() === cat
        );
      }
    }

    // 3. Food Type Filter
    if (filters.foodType !== "All") {
      result = result.filter((item) => item.type === filters.foodType);
    }

    // 4. Rating Filter
    if (filters.rating === "4+") {
      result = result.filter((item) => item.rating >= 4.0);
    } else if (filters.rating === "4.5+") {
      result = result.filter((item) => item.rating >= 4.5);
    }

    // 5. Price Filter
    if (filters.price === "Under ₹100") {
      result = result.filter((item) => item.price < 100);
    } else if (filters.price === "Under ₹150") {
      result = result.filter((item) => item.price <= 150);
    } else if (filters.price === "₹150 - ₹250") {
      result = result.filter(
        (item) => item.price >= 150 && item.price <= 250
      );
    }

    // 6. Meal Type Filter
    if (filters.meal !== "All") {
      result = result.filter(
        (item) =>
          item.mealType &&
          item.mealType.toLowerCase() === filters.meal.toLowerCase()
      );
    }

    // 7. Offers Filter
    if (filters.offer) {
      result = result.filter(
        (item) => item.hasOffer || item.originalPrice > item.price || item.badge
      );
    }

    // 8. Sorting
    if (filters.sort === "Rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (filters.sort === "Low") {
      result.sort((a, b) => a.price - b.price);
    } else if (filters.sort === "High") {
      result.sort((a, b) => b.price - a.price);
    } else {
      // Default: Popular
      result.sort((a, b) => b.reviews - a.reviews);
    }

    return result;
  }, [searchQuery, activeCategory, filters, isFavorite]);

  const activeFiltersCount =
    (activeCategory !== "All" ? 1 : 0) +
    (filters.foodType !== "All" ? 1 : 0) +
    (filters.rating !== "All" ? 1 : 0) +
    (filters.price !== "All" ? 1 : 0) +
    (filters.meal !== "All" ? 1 : 0) +
    (filters.offer ? 1 : 0) +
    (filters.favoritesOnly ? 1 : 0) +
    (filters.sort !== "Popular" ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  return (
    <div style={{ paddingBottom: "70px", minHeight: "100vh", background: "#fffaf5" }}>
      {/* Header */}
      <header className="tiffin-header">
        {!searchOpen ? (
          <div className="normal-header">
            <div
              className="logo"
              onClick={() => navigate("/home")}
              style={{ cursor: "pointer" }}
            >
              <h2>SHRIPRA</h2>
              <span>TIFFIN SERVICE</span>
            </div>
            <div className="header-actions">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="header-icon"
                aria-label="Open search"
              >
                <FaSearch />
              </button>

              <button
                type="button"
                onClick={() => navigate("/cart")}
                className="header-icon"
                aria-label="View cart"
                style={{ position: "relative" }}
              >
                <FaShoppingCart />
                {cartCount > 0 && (
                  <span
                    style={{
                      position: "absolute",
                      top: "2px",
                      right: "2px",
                      background: "orangered",
                      color: "white",
                      fontSize: "10px",
                      fontWeight: 800,
                      width: "18px",
                      height: "18px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "2px solid #fff",
                    }}
                  >
                    {cartCount > 9 ? "9+" : cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        ) : (
          <div className="search-header">
            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setSearchQuery("");
              }}
              className="back-search"
              aria-label="Close search"
            >
              <FaArrowLeft />
            </button>

            <div className="header-search-box">
              <FaSearch />
              <input
                type="text"
                placeholder="Search tiffins, meals, dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#888",
                    cursor: "pointer",
                    fontSize: "14px",
                  }}
                  aria-label="Clear search"
                >
                  <FaTimes />
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Active Filter Chips Bar (if any filters active) */}
      {activeFiltersCount > 0 && (
        <div
          style={{
            padding: "8px 14px",
            background: "#fff2e8",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "12px",
            color: "#ff5a00",
            fontWeight: 600,
          }}
        >
          <span>
            {activeFiltersCount} filter{activeFiltersCount > 1 ? "s" : ""} active • {filteredTiffins.length} tiffin{filteredTiffins.length !== 1 ? "s" : ""} found
          </span>
          <button
            type="button"
            onClick={handleResetFilters}
            style={{
              background: "none",
              border: "none",
              color: "#ff5a00",
              fontWeight: 700,
              textDecoration: "underline",
              cursor: "pointer",
              fontSize: "12px",
            }}
          >
            Clear All
          </button>
        </div>
      )}

      {/* Category Section */}
      <TiffinCategory
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
      />

      {/* Filter Section (Quick Filters + Modal) */}
      <TiffinFilter
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={handleResetFilters}
      />

      {/* Cards Section */}
      <TiffinCards
        items={filteredTiffins}
        title={
          filters.favoritesOnly
            ? "Your Favorite Tiffins ❤️"
            : activeCategory !== "All"
            ? `${activeCategory} Tiffins`
            : searchQuery
            ? `Results for "${searchQuery}"`
            : "Today's Best Tiffins"
        }
        subtitle={
          searchQuery
            ? "Matching meals for you"
            : "Fresh, hygienic & delivered warm"
        }
        onResetFilters={activeFiltersCount > 0 ? handleResetFilters : null}
      />

      {/* Floating Bottom Cart Bar */}
      <FloatingCartBar />

      {/* Bottom Navigation */}
      <Footer />
    </div>
  );
};

export default Tiffins;
