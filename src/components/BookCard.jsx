// src/components/BookCard.jsx - COPY PASTE ye
import React from "react";
import { useNavigate } from "react-router-dom";

export default function BookCard({ id, title, author, price, cover }) {
  const navigate = useNavigate();

  return (
    <article className="book-card" onClick={() => navigate(`/book/${id}`)}>
      <div className="book-cover">
        <img src={cover} alt={title} loading="lazy" />
      </div>
      <h3>{title}</h3>
      <p>{author}</p>
      <span className="price">₹{price}</span>
    </article>
  );
}
