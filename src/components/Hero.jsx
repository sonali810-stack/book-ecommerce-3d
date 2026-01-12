import React from "react";
import { useNavigate } from "react-router-dom";
import Spline from "@splinetool/react-spline";
import "../styles/hero.css";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      {/* Spline 3D Animation - Blends with Background */}
      <div className="hero-animation-layer">
        <Spline scene="https://prod.spline.design/OfaOREpwArHCYZn6/scene.splinecode" />
      </div>

      {/* Content Arranged Around Animation */}
      <div className="hero-content-wrapper">
        <div className="hero-left">
          <h1 className="hero-title">
            Your Literary Journey
            <br />
            <span className="hero-title-accent">Starts Here</span>
          </h1>

          <p className="hero-subtitle">
            Discover thousands of carefully curated books across all genres.
            From timeless classics to contemporary bestsellers, find your next
            great read and enjoy doorstep delivery with secure payment options.
          </p>

          <div className="hero-actions">
            <button className="btn-primary" onClick={() => navigate("/shop")}>
              Browse Collection
            </button>
            <button className="btn-secondary" onClick={() => navigate("/shop")}>
              Bestsellers
            </button>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-feature">
            <h3>30,000+</h3>
            <p>Books Available</p>
          </div>
          <div className="hero-feature">
            <h3>4.8★ Rating</h3>
            <p>Customer Reviews</p>
          </div>
          <div className="hero-feature">
            <h3>Free Shipping</h3>
            <p>On Orders Above ₹500</p>
          </div>
        </div>
      </div>
    </section>
  );
}
