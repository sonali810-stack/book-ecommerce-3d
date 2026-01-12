import React from "react";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <h3>BookVerse 3D</h3>
          <p>Dive into stories with immersive 3D‑styled book previews.</p>
        </div>

        <div className="footer-columns">
          <div>
            <h4>Store</h4>
            <a href="#">New arrivals</a>
            <a href="#">Best sellers</a>
            <a href="#">Rare editions</a>
          </div>
          <div>
            <h4>Support</h4>
            <a href="#">Contact</a>
            <a href="#">FAQs</a>
            <a href="#">Shipping</a>
          </div>
          <div>
            <h4>Follow</h4>
            <a href="#">Instagram</a>
            <a href="#">Twitter</a>
            <a href="#">YouTube</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} BookVerse 3D. All rights reserved.
        </span>
        <div className="footer-bottom-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </footer>
  );
}
