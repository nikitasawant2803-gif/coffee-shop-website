function Hero() {
  return (
    <header className="hero-section">
      <div className="hero-text">
        <span className="subtitle">PREMIUM COFFEE & FRESH BITES</span>
        <h1>Good Coffee<br />Better Days</h1>
        <p>Freshly brewed coffee, handcrafted treats and a cozy space to slow down.</p>
        <a href="#menu" className="explore-btn">Explore Menu →</a>
      </div>
      <div className="hero-image">
        <img src="/image/logo.jpg" alt="Cozy Coffee Cup" className="hero-coffee-img" /> 
      </div>
    </header>
  );
}

export default Hero;