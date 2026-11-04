import React from "react";
import { useNavigate } from "react-router-dom";
import "./Hero.css";

import heroVideo from "../assets/hero-video.mp4";

import { FaStar } from "react-icons/fa";
import { FaMotorcycle } from "react-icons/fa6";
import { MdRestaurantMenu } from "react-icons/md";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="hero">
      {/* Background Video */}
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="overlay"></div>

      {/* Hero Content */}
      <div className="hero-content">
        <span className="tag">100% Homemade Food</span>

        <h1>
          Healthy Homemade
          <br />
          Tiffin Delivered
          <span> Daily</span>
        </h1>

        <p>
          Fresh Breakfast • Lunch • Dinner
          <br />
          Delivered directly to your doorstep.
        </p>

        {/* Buttons */}
        <div className="hero-btns">
          <button
            type="button"
            className="order-btn"
            onClick={() => navigate("/tiffins")}
          >
            Order Now
          </button>

          <button
            type="button"
            className="plan-btn"
            onClick={() => navigate("/tiffins?category=Thali")}
          >
            View Plans
          </button>
        </div>

        {/* Features */}
        <div className="hero-features">
          <div>
            <FaMotorcycle />
            <span>Fast Delivery</span>
          </div>

          <div>
            <MdRestaurantMenu />
            <span>40+ Meals</span>
          </div>

          <div>
            <FaStar />
            <span>4.9 Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
