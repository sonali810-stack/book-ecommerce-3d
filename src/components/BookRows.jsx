// src/components/BookRows.jsx
import React from "react";
import BookCard from "./BookCard";
import { booksData } from "../data/books";
import "../styles/books.css";

const booksRow1 = booksData.slice(0, 8);
const booksRow2 = booksData.slice(8, 16);

export default function BookRows() {
  return (
    <section className="books-section">
      <h2 className="section-title">Featured Collections</h2>

      {/* First row - scrolling left */}
      <div className="marquee marquee-left">
        <div className="marquee-inner">
          {[...booksRow1, ...booksRow1].map((book, index) => (
            <BookCard key={`${book.id}-${index}`} {...book} />
          ))}
        </div>
      </div>

      {/* Second row - scrolling right */}
      <div className="marquee marquee-right">
        <div className="marquee-inner">
          {[...booksRow2, ...booksRow2].map((book, index) => (
            <BookCard key={`${book.id}-${index}`} {...book} />
          ))}
        </div>
      </div>
    </section>
  );
}
