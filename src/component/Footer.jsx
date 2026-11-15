import React from "react";
import { IoMdHome } from "react-icons/io";
import { MdOutlineRestaurantMenu } from "react-icons/md";
import { CgClipboard } from "react-icons/cg";
import { FaUser, FaShoppingBag, FaBell } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../component/CSS/Footer.css";

const Footer = () => {
  const location = useLocation();
  const { cartCount } = useCart();

  const items = [
    { to: "/home", label: "Home", icon: <IoMdHome /> },
    { to: "/tiffins", label: "Explore", icon: <MdOutlineRestaurantMenu /> },
    {
      to: "/cart",
      label: "Cart",
      icon: (
        <span style={{ position: "relative", display: "inline-flex" }}>
          <FaShoppingBag />
          {cartCount > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-6px",
                right: "-10px",
                background: "#ff5a00",
                color: "#fff",
                fontSize: "10px",
                fontWeight: "800",
                width: "16px",
                height: "16px",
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
        </span>
      ),
    },
    { to: "/orders", label: "Orders", icon: <CgClipboard /> },
    { to: "/notifications", label: "Alerts", icon: <FaBell /> },
    { to: "/profile", label: "Profile", icon: <FaUser /> },
  ];

  return (
    <nav className="bottom-bar" aria-label="Main navigation">
      {items.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          className={location.pathname === item.to ? "active" : ""}
        >
          {item.icon}
          <p>{item.label}</p>
        </Link>
      ))}
    </nav>
  );
};

export default Footer;
