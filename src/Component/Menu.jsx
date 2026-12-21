import { useState } from "react";

function Menu({ onAddToCart }) {
  const [filter, setFilter] = useState("All");

  const menuItems = [
    { 
      name: "Caffè Latte", 
      category: "Coffee",
      price: 180, 
      desc: "Smooth espresso with steamed milk.", 
      img: "/image/coffe.jpg" 
    },
    { 
      name: "Chocolate Croissant", 
      category: "Bakery",
      price: 150, 
      desc: "Buttery layers with rich chocolate.", 
      img: "/image/cake.jpg" 
    },
    { 
      name: "Iced Coffee", 
      category: "Coffee",
      price: 140, 
      desc: "Chilled, smooth and refreshing.", 
      img: "/image/coffe1.jpg" 
    },
    { 
      name: "Blueberry Cheesecake", 
      category: "Bakery",
      price: 220, 
      desc: "Creamy, fresh and irresistible.", 
      img: "/image/cake2.jpg" 
    }
  ];

  const filteredItems = filter === "All" 
    ? menuItems 
    : menuItems.filter((item) => item.category === filter);

  return (
    <section id="menu" className="menu-section">
      <h2 className="section-title">Our Special Picks</h2>
      
      {/* Filter Buttons */}
      <div className="filter-tabs">
        {["All", "Coffee", "Bakery"].map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? "active" : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {filteredItems.map((item, index) => (
          <div className="menu-item-card" key={index}>
            <div className="img-wrapper">
              <img src={item.img} alt={item.name} />
            </div>
            <h3>{item.name}</h3>
            <p>{item.desc}</p>
            <div className="card-footer">
              <span className="price">₹{item.price}</span>
              <button 
                className="add-btn" 
                onClick={() => onAddToCart(item)}
                title="Add to Cart"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Menu;