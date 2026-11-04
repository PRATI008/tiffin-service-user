import React, { useState } from "react";
import "../component/CSS/TiffinCategory.css";

const tiffinCategories = [
  { id: 1, name: "All", image: "./all.png" },
  { id: 2, name: "Veg", image: "./veg-minithali.png" },
  { id: 3, name: "Non-Veg", image: "./non.veg.jpg" },
  { id: 4, name: "Breakfast", image: "./breakfast.png" },
  { id: 5, name: "Lunch", image: "./lunch.png" },
  { id: 6, name: "Dinner", image: "./fry-rice.jpg" },
  { id: 7, name: "Thali", image: "./thali.png" },
  { id: 8, name: "Healthy", image: "./healthy.png" },
  { id: 9, name: "Mini Tiffin", image: "./veg-minithali.png" },
  { id: 10, name: "Premium", image: "./premium.jpg" },
  { id: 11, name: "Combo", image: "./combo.png" },
  { id: 12, name: "Special", image: "./special.jpg" },
];

const TiffinCategory = ({ activeCategory: propActiveCategory, onSelectCategory }) => {
  const [internalCategory, setInternalCategory] = useState("All");
  const currentCategory = propActiveCategory !== undefined ? propActiveCategory : internalCategory;

  const handleCategory = (categoryName) => {
    if (onSelectCategory) {
      onSelectCategory(categoryName);
    } else {
      setInternalCategory(categoryName);
    }
  };

  return (
    <section className="tiffin-category-section">
      <div className="tiffin-category-heading">
        <div>
          <span>EXPLORE</span>
          <h2>Tiffin Categories</h2>
        </div>
      </div>

      <div className="tiffin-category-slider">
        {tiffinCategories.map((category) => (
          <button
            key={category.id}
            type="button"
            className={`tiffin-category-item ${
              currentCategory.toLowerCase() === category.name.toLowerCase() ? "active" : ""
            }`}
            onClick={() => handleCategory(category.name)}
          >
            <div className="tiffin-category-image">
              <img src={category.image} alt={category.name} />
            </div>
            <span>{category.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
};

export default TiffinCategory;
