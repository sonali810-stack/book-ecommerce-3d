import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getBookById } from "../data/books";
import BookAnimation3D from "../components/BookAnimation3D";
import "../styles/bookDetail.css";

export default function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const book = getBookById(id);
  const [quantity, setQuantity] = useState(1);

  if (!book) {
    return (
      <div className="book-detail-container">
        <div className="not-found">
          <h2>Book not found</h2>
          <button onClick={() => navigate("/shop")} className="btn-primary">
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    // Add to cart logic here
    alert(`Added ${quantity} x ${book.title} to cart!`);
  };

  return (
    <div className="book-detail-container">
      {/* 3D Book Animation Background */}
      <div className="book-detail-animation-bg">
        <BookAnimation3D
          variant="single"
          cameraPosition={[3, 2, 8]}
          backgroundColor="transparent"
          enableControls={false}
          autoRotate={true}
        />
      </div>

      <button onClick={() => navigate(-1)} className="back-button">
        ← Back
      </button>

      <div className="book-detail-content">
        {/* Book Cover */}
        <div className="book-cover-section">
          <div className="book-cover-large">
            <img src={book.cover} alt={book.title} />
          </div>
          <div className="book-meta-tags">
            <span className="tag">{book.genre}</span>
            <span className="tag">{book.year}</span>
            <span className="tag rating">★ {book.rating}</span>
          </div>
        </div>

        {/* Book Details */}
        <div className="book-info-section">
          <h1 className="book-title">{book.title}</h1>
          <h2 className="book-author">by {book.author}</h2>

          <div className="book-price-section">
            <span className="book-price">₹{book.price}</span>
            <div className="quantity-selector">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                −
              </button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
          </div>

          <div className="book-actions">
            <button className="btn-primary btn-large" onClick={handleAddToCart}>
              Add to Cart
            </button>
            <button className="btn-secondary btn-large">Buy Now</button>
          </div>

          <div className="book-specs">
            <div className="spec">
              <span className="spec-label">Pages</span>
              <span className="spec-value">{book.pages}</span>
            </div>
            <div className="spec">
              <span className="spec-label">Language</span>
              <span className="spec-value">{book.language}</span>
            </div>
            <div className="spec">
              <span className="spec-label">Publisher</span>
              <span className="spec-value">{book.publisher}</span>
            </div>
          </div>

          <div className="book-summary">
            <h3>About the Book</h3>
            <p>{book.summary}</p>
          </div>

          <div className="author-bio">
            <h3>About the Author</h3>
            <p>{book.authorBio}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
