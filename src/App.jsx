import { useState } from "react";
import "./App.css";
import CoffeeProducts from "./Component/CoffeeProducts";
import Features from "./Component/Features";
import Footer from "./Component/Footer";
import Hero from "./Component/Hero";
import Menu from "./Component/Menu";
import NavBar from "./Component/NavBar";

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // कार्टमध्ये आयटम ॲड करणे
  const addToCart = (item) => {
    setCart((prevCart) => {
      const existing = prevCart.find((i) => i.name === item.name);
      if (existing) {
        return prevCart.map((i) =>
          i.name === item.name ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prevCart, { ...item, qty: 1 }];
    });
  };

  // कार्टमधून आयटम कमी/जास्त करणे
  const updateQty = (name, amount) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.name === name ? { ...item, qty: item.qty + amount } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div id="home">
      <NavBar cartCount={totalItems} onOpenCart={() => setIsCartOpen(true)} />
      <Hero />
      <Features />
      <Menu onAddToCart={addToCart} />
      <CoffeeProducts onAddToCart={addToCart} />
      
      {/* About & Contact Section */}
      <section id="about" className="about-section">
        <h2>About Bean & Bloom</h2>
        <p>
          At Bean & Bloom, we believe every cup tells a story. We source 100% organic beans and bake fresh treats every morning to give you the coziest cafe experience in town.
        </p>
      </section>

      <Footer />

      {/* Cart Side Drawer */}
      {isCartOpen && (
        <div className="cart-overlay" onClick={() => setIsCartOpen(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h3>Your Order ({totalItems})</h3>
              <button className="close-btn" onClick={() => setIsCartOpen(false)}>✕</button>
            </div>

            {cart.length === 0 ? (
              <p className="empty-cart">Your cart is empty. Add some delicious coffee!</p>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item, idx) => (
                    <div className="cart-item" key={idx}>
                      <div>
                        <h4>{item.name}</h4>
                        <p>₹{item.price} x {item.qty}</p>
                      </div>
                      <div className="qty-controls">
                        <button onClick={() => updateQty(item.name, -1)}>-</button>
                        <span>{item.qty}</span>
                        <button onClick={() => updateQty(item.name, 1)}>+</button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-footer">
                  <div className="total-row">
                    <span>Total Amount:</span>
                    <strong>₹{totalPrice}</strong>
                  </div>
                  <button
                    className="checkout-btn"
                    onClick={() => {
                      alert(`Thank you! Your order of ₹${totalPrice} has been placed! ☕`);
                      setCart([]);
                      setIsCartOpen(false);
                    }}
                  >
                    Place Order
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;