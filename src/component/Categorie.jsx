import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../component/CSS/categories.css";
import { useCart } from "../context/CartContext";

import {
  FaChevronCircleLeft,
  FaChevronCircleRight,
  FaStar,
  FaCalendarDay,
  FaCalendarWeek,
  FaCalendarCheck,
} from "react-icons/fa";

// ===============================
// CATEGORY DATA
// ===============================
const categoriesList = [
  { id: 1, name: "All", image: "./veg-minithali.png" },
  { id: 2, name: "Breakfast", image: "./breakfast.png" },
  { id: 3, name: "Lunch", image: "./lunch.png" },
  { id: 4, name: "Dinner", image: "./fry-rice.jpg" },
  { id: 5, name: "Special", image: "./special.jpg", special: true },
  { id: 6, name: "Snacks", image: "./snacks.png" },
  { id: 7, name: "Thali", image: "./thali.png" },
  { id: 8, name: "Healthy", image: "./healthy.png" },
  { id: 9, name: "North Indian", image: "./north.png" },
  { id: 10, name: "South Indian", image: "./south.png" },
  { id: 11, name: "Desserts", image: "./dessert.png" },
  { id: 12, name: "Drinks", image: "./drink.png" },
  { id: 13, name: "Combo", image: "./combo.png" },
  { id: 14, name: "Protein", image: "./protien.png" },
];

const popularMealsList = [
  {
    id: 1,
    name: "Paneer Deluxe Thali",
    image: "./paneer-delux-tiffin.jpg",
    rating: 4.8,
    reviews: 120,
    price: 149,
    category: "North Indian",
    type: "Veg",
    badge: "Best Seller",
  },
  {
    id: 2,
    name: "Rajma Chawal",
    image: "./rajma-chawal.jpg",
    rating: 4.7,
    reviews: 98,
    price: 100,
    category: "North Indian",
    type: "Veg",
    badge: "Best Seller",
  },
  {
    id: 3,
    name: "Dal Fry Rice",
    image: "./dal-fry-rice.jpg",
    rating: 4.6,
    reviews: 86,
    price: 90,
    category: "North Indian",
    type: "Veg",
    badge: "Best Seller",
  },
  {
    id: 4,
    name: "Mix Veg Thali",
    image: "./mix-veg-thali.jpg",
    rating: 4.7,
    reviews: 75,
    price: 110,
    category: "Thali",
    type: "Veg",
    badge: "Best Seller",
  },
];

const Categories = () => {
  const navigate = useNavigate();
  const sliderRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const { addToCart, removeFromCart, getItemQuantity } = useCart();

  // Slider navigation
  const scrollSlider = (direction) => {
    if (!sliderRef.current) return;
    const scrollAmount = 220;
    sliderRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const handleCategoryClick = (category) => {
    setActiveCategory(category.name);
    navigate(`/tiffins?category=${encodeURIComponent(category.name)}`);
  };

  const handleOrderSpecial = () => {
    addToCart({
      id: 15,
      name: "Paneer Butter Masala Special",
      price: 144,
      image: "./paneer-butter-masala.png",
      category: "Special",
      type: "Veg",
    });
    navigate("/cart");
  };

  return (
    <>
      {/* =================================
          CATEGORIES
      ================================= */}
      <section className="categories-section">
        {/* Heading */}
        <div className="categories-heading">
          <div>
            <span className="small-title">EXPLORE</span>
            <h2>Browse Categories</h2>
          </div>
          <button
            type="button"
            className="see-all-btn"
            onClick={() => navigate("/tiffins")}
          >
            See All
          </button>
        </div>

        {/* Slider */}
        <div className="category-slider-wrapper">
          <button
            type="button"
            className="slider-arrow left-arrow"
            onClick={() => scrollSlider("left")}
            aria-label="Previous categories"
          >
            <FaChevronCircleLeft />
          </button>

          <div className="fade-left"></div>

          <div className="category-slider" ref={sliderRef}>
            {categoriesList.map((category) => (
              <button
                key={category.id}
                type="button"
                className={`category-item ${
                  activeCategory === category.name ? "active" : ""
                }`}
                onClick={() => handleCategoryClick(category)}
              >
                <div className="category-image-wrapper">
                  <img
                    src={category.image}
                    alt={category.name}
                    loading="lazy"
                  />
                  {category.special && (
                    <div className="special-icon">
                      <FaStar />
                    </div>
                  )}
                </div>
                <span>{category.name}</span>
              </button>
            ))}
          </div>

          <div className="fade-right"></div>

          <button
            type="button"
            className="slider-arrow right-arrow"
            onClick={() => scrollSlider("right")}
            aria-label="Next categories"
          >
            <FaChevronCircleRight />
          </button>
        </div>
      </section>

      {/* =================================
          POPULAR MEALS
      ================================= */}
      <div className="popular-meals-section">
        <h3>Popular Meals</h3>
        <span
          onClick={() => navigate("/tiffins")}
          style={{ cursor: "pointer", color: "orangered", fontWeight: 700, fontSize: "13px" }}
        >
          See All
        </span>
      </div>

      <div className="meals-categorie">
        {popularMealsList.map((meal) => {
          const qty = getItemQuantity(meal.id);

          return (
            <div className="meals-catrgorie-card" key={meal.id}>
              <div className="meals-img">
                {meal.badge && <span className="badge">{meal.badge}</span>}
                <img src={meal.image} alt={meal.name} />
              </div>

              <div className="meals-content">
                <p>{meal.name}</p>
                <p>
                  ⭐{meal.rating} ({meal.reviews})
                </p>
              </div>

              <div className="meals-offer">
                <h5>₹{meal.price}</h5>
                {qty > 0 ? (
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      background: "#f4511e",
                      borderRadius: "6px",
                      color: "white",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => removeFromCart(meal.id)}
                      style={{
                        background: "transparent",
                        border: "none",
                        color: "white",
                        padding: "4px 8px",
                        cursor: "pointer",
                      }}
                    >
                      -
                    </button>
                    <span style={{ fontSize: "12px", fontWeight: "bold" }}>
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => addToCart(meal)}
                      style={{
                        background: "transparent",
                        border: "none",
                        color: "white",
                        padding: "4px 8px",
                        cursor: "pointer",
                      }}
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <button type="button" onClick={() => addToCart(meal)}>
                    + Add
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* =================================
          TODAY'S SPECIAL
      ================================= */}
      <div className="to-day-special">
        <div className="special-img">
          <img
            src="./paneer-butter-masala.png"
            alt="Paneer Butter Masala"
          />
        </div>

        <div className="special-offer">
          <p>Today's Special</p>
          <h2>Paneer Butter Masala</h2>

          <div className="offer">
            <h6>
              <b>20% OFF</b>
              <del>₹180</del>
              ₹144
            </h6>
          </div>

          <button type="button" onClick={handleOrderSpecial}>
            Order Now
          </button>
        </div>
      </div>

      {/* =================================
          SUBSCRIPTION
      ================================= */}
      <div className="subscription">
        <h2>Subscription Plans</h2>

        <div className="subscription-card">
          {/* Daily */}
          <div className="plans">
            <FaCalendarDay />
            <h3>Daily Plan</h3>
            <p>
              <b>₹120</b> /day
            </p>
            <span>Fresh Meal Every Day</span>
            <button
              type="button"
              onClick={() => navigate("/tiffins?plan=daily")}
            >
              Subscribe
            </button>
          </div>

          {/* Weekly */}
          <div className="plans">
            <FaCalendarWeek />
            <h3>Weekly Plan</h3>
            <p>
              <b>₹750</b> /week
            </p>
            <span>7 Fresh Tiffins</span>
            <button
              type="button"
              onClick={() => navigate("/tiffins?plan=weekly")}
            >
              Subscribe
            </button>
          </div>

          {/* Monthly */}
          <div className="plans">
            <FaCalendarCheck />
            <h3>Monthly Plan</h3>
            <p>
              <b>₹3000</b> /month
            </p>
            <span>30 Fresh Tiffins</span>
            <button
              type="button"
              onClick={() => navigate("/tiffins?plan=monthly")}
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Categories;
