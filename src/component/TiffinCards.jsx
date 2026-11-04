import React, { useState } from "react";
import "../component/CSS/TiffinCards.css";
import { FaAngleRight, FaStar, FaHeart, FaRegHeart, FaInfoCircle } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { tiffinsData } from "../data/tiffinData";
import TiffinDetailModal from "./TiffinDetailModal";

const TiffinCards = ({
  items = tiffinsData,
  title = "Today's Best Tiffins",
  subtitle = "Most loved by our customers",
  onResetFilters,
}) => {
  const { addToCart, removeFromCart, getItemQuantity, isFavorite, toggleFavorite } = useCart();
  const [selectedTiffinForModal, setSelectedTiffinForModal] = useState(null);

  return (
    <>
      <section className="tiffin-section">
        {/* ===============================
            HEADING
        =============================== */}
        <div className="tiffns-heading">
          <div>
            <h3>{title}</h3>
            <p>
              {subtitle} ({items.length} items)
            </p>
          </div>

          {onResetFilters && (
            <div
              className="view-all"
              onClick={onResetFilters}
              style={{ cursor: "pointer" }}
            >
              <span>Show All</span>
              <FaAngleRight />
            </div>
          )}
        </div>

        {/* ===============================
            EMPTY STATE
        =============================== */}
        {items.length === 0 ? (
          <div className="tiffins-empty-state">
            <div className="empty-icon">🍱</div>
            <h4>No Tiffins Match Your Filters</h4>
            <p>Try clearing some filters or search for another dish</p>
            {onResetFilters && (
              <button type="button" onClick={onResetFilters}>
                Reset Filters
              </button>
            )}
          </div>
        ) : (
          /* ===============================
              TIFFIN CARDS LIST
          =============================== */
          <div className="tiffins-cards">
            {items.map((tiffin) => {
              const qty = getItemQuantity(tiffin.id);
              const favorited = isFavorite(tiffin.id);

              return (
                <div className="cards" key={tiffin.id}>
                  {/* IMAGE */}
                  <div
                    className="images"
                    style={{ position: "relative", cursor: "pointer" }}
                    onClick={() => setSelectedTiffinForModal(tiffin)}
                  >
                    <img src={tiffin.image} alt={tiffin.name} />

                    {/* BADGE */}
                    {tiffin.badge && (
                      <div className="badge">
                        <span>{tiffin.badge}</span>
                      </div>
                    )}

                    {/* FAVORITE BUTTON */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(tiffin.id);
                      }}
                      style={{
                        position: "absolute",
                        top: "6px",
                        right: "6px",
                        background: "rgba(255, 255, 255, 0.9)",
                        border: "none",
                        borderRadius: "50%",
                        width: "28px",
                        height: "28px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        color: favorited ? "#e53935" : "#777",
                        fontSize: "14px",
                        boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
                        zIndex: 2,
                      }}
                      aria-label="Add to favorites"
                    >
                      {favorited ? <FaHeart /> : <FaRegHeart />}
                    </button>
                  </div>

                  {/* CONTENT */}
                  <div className="cards-content">
                    <div
                      style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", cursor: "pointer" }}
                      onClick={() => setSelectedTiffinForModal(tiffin)}
                    >
                      <h4>{tiffin.name}</h4>
                      <FaInfoCircle
                        style={{ color: "#aaa", fontSize: "14px", marginTop: "3px", flexShrink: 0 }}
                        title="View ingredients & customize"
                      />
                    </div>

                    {/* RATING */}
                    <p className="rating">
                      <span>
                        <FaStar />
                      </span>
                      {tiffin.rating}
                      <b>({tiffin.reviews})</b>
                    </p>

                    {/* CATEGORY & MEAL */}
                    <h5>
                      {tiffin.category}
                      <span>
                        {" "}
                        • {tiffin.type} • {tiffin.mealType || "Lunch/Dinner"}
                      </span>
                    </h5>

                    {/* INGREDIENTS / DESCRIPTION */}
                    {tiffin.description && (
                      <p
                        style={{
                          fontSize: "11px",
                          color: "#666",
                          margin: "4px 0 0",
                          display: "-webkit-box",
                          WebkitLineClamp: 1,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          cursor: "pointer",
                        }}
                        onClick={() => setSelectedTiffinForModal(tiffin)}
                        title={tiffin.description}
                      >
                        {tiffin.description}
                      </p>
                    )}

                    {/* PRICE + ADD */}
                    <div className="price">
                      <h3>
                        ₹{tiffin.price}
                        {tiffin.originalPrice && (
                          <span
                            style={{
                              fontSize: "12px",
                              color: "#999",
                              textDecoration: "line-through",
                              marginLeft: "5px",
                              fontWeight: 400,
                            }}
                          >
                            ₹{tiffin.originalPrice}
                          </span>
                        )}
                      </h3>

                      {qty > 0 ? (
                        <div className="qty-pill">
                          <button
                            type="button"
                            onClick={() => removeFromCart(tiffin.id)}
                            aria-label="Decrease quantity"
                          >
                            -
                          </button>
                          <span>{qty}</span>
                          <button
                            type="button"
                            onClick={() => addToCart(tiffin)}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => addToCart(tiffin)}
                        >
                          + ADD
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Tiffin Customization & Detail Modal */}
      {selectedTiffinForModal && (
        <TiffinDetailModal
          tiffin={selectedTiffinForModal}
          onClose={() => setSelectedTiffinForModal(null)}
        />
      )}
    </>
  );
};

export default TiffinCards;
