import { useState } from "react";

function NavBar({ cartCount, onOpenCart }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="brand">
        <img src="/image/logo.jpg" alt="Bean & Bloom Logo" />
        <div className="brand-text">
          <h2>Bean & Bloom</h2>
          <p>COFFEE · BAKERY · GOOD VIBES</p>
        </div>
      </div>

      {/* Mobile Hamburger Button */}
      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#menu" onClick={() => setMenuOpen(false)}>Menu</a>
        <a href="#explore" onClick={() => setMenuOpen(false)}>Coffee</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </div>

      <button className="cart-btn" onClick={onOpenCart}>
        🛒 <span className="cart-badge">{cartCount}</span>
      </button>
    </nav>
  );
}

export default NavBar;