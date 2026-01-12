import React from "react";
import BookAnimation3D from "../components/BookAnimation3D";
import "../styles/about.css";

export default function About() {
  return (
    <div className="about-container">
      {/* 3D Book Animation Header */}
      <div className="about-animation-header">
        <BookAnimation3D
          variant="stack"
          cameraPosition={[0, 0, 8]}
          backgroundColor="transparent"
          enableControls={true}
          autoRotate={false}
        />
      </div>

      <section className="about-hero">
        <h1>
          About <span>BookVerse</span>
        </h1>
        <p>Your trusted destination for quality books since 2010</p>
      </section>

      <section className="about-story">
        <h2>Our Story</h2>
        <p>
          Founded in 2010, BookVerse began as a small neighborhood bookstore
          with a simple mission: to make great literature accessible to
          everyone. Over the years, we've grown into one of India's most trusted
          online book retailers, serving over 500,000 satisfied customers across
          the country.
        </p>
        <p>
          We believe that every book has the power to change lives. That's why
          we carefully curate our collection, ensuring that whether you're
          looking for the latest bestseller or a rare classic, you'll find
          quality and authenticity in every purchase.
        </p>
      </section>

      <section className="about-stats">
        <div className="stat">
          <h2>30,000+</h2>
          <p>Books Available</p>
        </div>
        <div className="stat">
          <h2>500K+</h2>
          <p>Happy Customers</p>
        </div>
        <div className="stat">
          <h2>4.8★</h2>
          <p>Average Rating</p>
        </div>
        <div className="stat">
          <h2>1M+</h2>
          <p>Books Delivered</p>
        </div>
      </section>

      <section className="about-values">
        <h2>What We Stand For</h2>
        <div className="values-grid">
          <div className="value-card">
            <h3>📖 Quality First</h3>
            <p>
              Every book is sourced from authorized publishers and distributors.
              We guarantee 100% authentic, original books with no compromises on
              quality.
            </p>
          </div>
          <div className="value-card">
            <h3>🚚 Fast Delivery</h3>
            <p>
              We partner with reliable logistics providers to ensure your books
              reach you safely and on time. Most orders are delivered within 3-5
              business days.
            </p>
          </div>
          <div className="value-card">
            <h3>💳 Secure Payments</h3>
            <p>
              Shop with confidence using our encrypted payment gateway. We
              accept all major cards, UPI, net banking, and cash on delivery for
              your convenience.
            </p>
          </div>
          <div className="value-card">
            <h3>🎁 Customer Care</h3>
            <p>
              Our dedicated support team is here to help. Whether you need
              recommendations or have questions, we're just a message away.
            </p>
          </div>
        </div>
      </section>

      <section className="about-mission">
        <div className="mission-content">
          <h2>Our Mission</h2>
          <p>
            To cultivate a nation of readers by making books accessible,
            affordable, and enjoyable for everyone. We envision a future where
            every Indian household has a home library, and reading becomes an
            integral part of daily life.
          </p>
          <p>
            Beyond selling books, we're building a community of book lovers.
            Join thousands of readers who trust BookVerse for their literary
            journey.
          </p>
          <div className="mission-cta">
            <button className="cta-button">Join Our Newsletter</button>
            <button className="cta-button-secondary">Contact Us</button>
          </div>
        </div>

        {/* Small 3D Book Animation */}
        <div className="mission-animation">
          <BookAnimation3D
            variant="single"
            cameraPosition={[0, 0, 6]}
            backgroundColor="transparent"
            enableControls={false}
            autoRotate={true}
          />
        </div>
      </section>

      <section className="about-promise">
        <h2>The BookVerse Promise</h2>
        <div className="promise-grid">
          <div className="promise-item">
            <span className="promise-icon">✓</span>
            <p>100% Original Books</p>
          </div>
          <div className="promise-item">
            <span className="promise-icon">✓</span>
            <p>Secure Packaging</p>
          </div>
          <div className="promise-item">
            <span className="promise-icon">✓</span>
            <p>Easy Returns</p>
          </div>
          <div className="promise-item">
            <span className="promise-icon">✓</span>
            <p>Free Shipping Over ₹500</p>
          </div>
        </div>
      </section>
    </div>
  );
}
