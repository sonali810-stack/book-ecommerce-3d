import React, { useState } from "react";
import BookCard from "../components/BookCard";
import BookAnimation3D from "../components/BookAnimation3D";
import {
  booksData,
  categories,
  getBooksByGenre,
  searchBooks,
  sortBooks,
} from "../data/books";
import "../styles/shop.css";

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState("All Books");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");

  // Filter books by category
  let filteredBooks = getBooksByGenre(selectedCategory);

  // Apply search filter
  if (searchQuery.trim()) {
    filteredBooks = searchBooks(searchQuery).filter(
      (book) =>
        selectedCategory === "All Books" || book.genre === selectedCategory
    );
  }

  // Apply sorting
  filteredBooks = sortBooks(filteredBooks, sortBy);

  return (
    <div className="shop-container">
      {/* 3D Book Animation Background */}
      <div className="shop-animation-bg">
        <BookAnimation3D
          variant="library"
          cameraPosition={[0, 0, 12]}
          backgroundColor="transparent"
          enableControls={false}
          autoRotate={true}
        />
      </div>

      <section className="shop-header">
        <h1>
          Book <span>Collection</span>
        </h1>
        <p>Discover timeless tales and modern masterpieces</p>
      </section>

      {/* Search and Filters */}
      <div className="shop-controls">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by title, author, or genre..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="sort-dropdown">
          <label>Sort by:</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="default">Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="newest">Newest First</option>
            <option value="oldest">Classic First</option>
          </select>
        </div>
      </div>

      {/* Category Filters */}
      <div className="category-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={`category-btn ${
              selectedCategory === category ? "active" : ""
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Results Count */}
      <div className="results-info">
        <p>
          Showing {filteredBooks.length}{" "}
          {filteredBooks.length === 1 ? "book" : "books"}
          {selectedCategory !== "All Books" && ` in ${selectedCategory}`}
        </p>
      </div>

      {/* Book Grid */}
      <div className="shop-grid">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => <BookCard key={book.id} {...book} />)
        ) : (
          <div className="no-results">
            <h3>No books found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
