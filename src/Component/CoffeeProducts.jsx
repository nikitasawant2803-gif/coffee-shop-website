import { useState, useEffect } from "react";

const fallbackCoffees = [
  { title: "Espresso", description: "Strong, bold single shot of pure coffee perfection.", price: 120 },
  { title: "Cappuccino", description: "Equal parts espresso, steamed milk, and velvety foam.", price: 170 },
  { title: "Caramel Macchiato", description: "Freshly steamed milk with vanilla syrup, espresso, and caramel.", price: 210 },
  { title: "Mocha", description: "Rich chocolate syrup combined with espresso and steamed milk.", price: 190 },
  { title: "Americano", description: "Espresso shots topped with hot water for a rich, smooth cup.", price: 130 },
  { title: "Cold Brew", description: "Slow-steeped for 18 hours for a super smooth, low-acid taste.", price: 180 },
];

function CoffeeProducts({ onAddToCart }) {
  const [coffee, setCoffee] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://sampleapis.com")
      .then((response) => {
        if (!response.ok) throw new Error("API Error");
        return response.json();
      })
      .then((data) => {
        // फक्त पहिले 6 आयटम्स घेऊ आणि त्यांना किंमत जोडू
        const formatted = data.slice(0, 6).map((item, idx) => ({
          title: item.title,
          description: item.description,
          price: 150 + idx * 15,
        }));
        setCoffee(formatted);
      })
      .catch(() => {
        // जर API बंद असेल तर हा डेटा आपोआप दिसेल
        setCoffee(fallbackCoffees);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <section id="explore" className="coffee-section">
      <h2>Explore More Coffee</h2>

      {loading ? (
        <p>Brewing coffee menu...</p>
      ) : (
        <div className="coffee-grid">
          {coffee.map((item, index) => (
            <div className="coffee-card" key={index}>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <div className="card-footer" style={{ marginTop: "15px" }}>
                <span className="price">₹{item.price}</span>
                <button
                  className="add-btn"
                  onClick={() => onAddToCart({ name: item.title, price: item.price })}
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default CoffeeProducts;