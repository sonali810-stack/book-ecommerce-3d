import React from "react";
import { useNavigate } from "react-router-dom";
import Hero from "../components/Hero";
import BookRows from "../components/BookRows";
import { booksData } from "../data/books";
import "../styles/home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Hero />
      <BookRows />

      {/* Why Read Books Section */}
      <section className="why-read-section">
        <div className="why-read-content">
          <h2>Why Reading Books Matters</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">📚</div>
              <h3>Expand Your Knowledge</h3>
              <p>
                Every book you read opens doors to new perspectives, ideas, and
                worlds. Gain insights from great minds across history and
                cultures.
              </p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">🧠</div>
              <h3>Boost Mental Health</h3>
              <p>
                Reading reduces stress, improves memory, and enhances cognitive
                function. It's meditation for the mind, backed by science.
              </p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">✨</div>
              <h3>Improve Focus & Empathy</h3>
              <p>
                Regular reading strengthens concentration and helps you
                understand diverse perspectives, building emotional
                intelligence.
              </p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">💡</div>
              <h3>Spark Creativity</h3>
              <p>
                Books fuel imagination and inspire innovative thinking. Whether
                fiction or non-fiction, reading stimulates creative
                problem-solving.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Books with Images */}
      <section className="featured-books-section">
        <h2>Curated Picks for You</h2>
        <p className="section-subtitle">
          Handpicked by our expert readers based on popularity and reviews
        </p>
        <div className="featured-grid">
          {booksData.slice(0, 6).map((book) => (
            <div
              key={book.id}
              className="featured-book-card"
              onClick={() => navigate(`/book/${book.id}`)}
            >
              <div className="featured-book-image">
                <img src={book.cover} alt={book.title} />
                <div className="book-rating">★ {book.rating}</div>
              </div>
              <div className="featured-book-info">
                <h4>{book.title}</h4>
                <p className="book-author">{book.author}</p>
                <p className="book-genre">{book.genre}</p>
                <div className="book-footer">
                  <span className="book-price">₹{book.price}</span>
                  <button className="quick-view-btn">View Details</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button className="view-all-btn" onClick={() => navigate("/shop")}>
          View All Books →
        </button>
      </section>

      {/* Customer Reviews Section */}
      <section className="reviews-section">
        <h2>What Our Readers Say</h2>
        <div className="reviews-grid">
          <div className="review-card">
            <div className="review-stars">★★★★★</div>
            <p className="review-text">
              "Excellent collection of books with fast delivery. The quality of
              books is superb and prices are very reasonable. Highly
              recommended!"
            </p>
            <p className="reviewer-name">— Priya Sharma</p>
          </div>
          <div className="review-card">
            <div className="review-stars">★★★★★</div>
            <p className="review-text">
              "Been ordering from BookVerse for 2 years now. Never disappointed.
              Great packaging and customer service. My go-to bookstore!"
            </p>
            <p className="reviewer-name">— Raj Malhotra</p>
          </div>
          <div className="review-card">
            <div className="review-stars">★★★★★</div>
            <p className="review-text">
              "Found rare classics I couldn't get elsewhere. The browsing
              experience is smooth and checkout is hassle-free. Love it!"
            </p>
            <p className="reviewer-name">— Ananya Desai</p>
          </div>
        </div>
        <div className="overall-rating">
          <h3>4.8 out of 5 Stars</h3>
          <p>Based on 12,450+ customer reviews</p>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="newsletter-content">
          <h2>Get Book Recommendations</h2>
          <p>
            Subscribe to our newsletter for exclusive deals, new arrivals, and
            personalized book recommendations delivered to your inbox.
          </p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email address" />
            <button>Subscribe</button>
          </div>
        </div>
      </section>
    </>
  );
}
