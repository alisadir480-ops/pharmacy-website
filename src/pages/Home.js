import { useNavigate } from "react-router-dom";
import { FaTruck, FaShieldAlt, FaStar } from "react-icons/fa";
import "./Home.css";

function Home({ cart, setCart }) {
  const navigate = useNavigate();

  const featuredProducts = [
    { id: 1, name: "Vitamin C", price: 50, description: "Boost your immune system", image: "/vitc.png" },
    { id: 2, name: "Baby Care Kit", price: 120, description: "Safe products for babies", image: "/Bebe.jpg" },
    { id: 3, name: "Blood Pressure Monitor", price: 300, description: "Monitor your health at home", image: "/blood.png" }
  ];

  const handleBuy = (product) => {
    setCart([...cart, product]);
    navigate("/products");
  };

  const testimonials = [
    { name: "Fatima M.", text: "Fast delivery, great quality vitamins!" },
    { name: "Ahmed S.", text: "The website is easy to use and reliable." },
    { name: "Bisar L.", text: "Love the discounts and quick checkout!" }
  ];

  return (
    <div className="home-container">

      {/* Hero Banner */}
      <section
        className="hero-banner"
        style={{
          backgroundImage: "url('/home.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        {/* Dark overlay for readability */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.4)", // semi-transparent black
            zIndex: 1,
          }}
        ></div>

        {/* Text and button, above overlay */}
        <h1 className="hero-title" style={{ position: "relative", zIndex: 2 }}>
          Welcome to Atlas Pharmacy
        </h1>
        <p className="hero-subtitle" style={{ position: "relative", zIndex: 2 }}>
          Stay Healthy, Stay Safe – Quality Products Delivered to Your Doorstep
        </p>
        <button
          className="cta-button"
          style={{ position: "relative", zIndex: 2 }}
          onClick={() => navigate("/products")}
        >
          Shop Now
        </button>
      </section>

      {/* Trust / Quick Info */}
      <section className="trust-section">
        <div className="trust-card">
          <FaTruck size={40} color="#4a90e2" />
          <p>Fast Delivery</p>
        </div>
        <div className="trust-card">
          <FaShieldAlt size={40} color="#4a90e2" />
          <p>Verified Products</p>
        </div>
        <div className="trust-card">
          <FaStar size={40} color="#4a90e2" />
          <p>Customer Satisfaction</p>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <h2>Featured Products</h2>
        <div className="home-products-grid">
          {featuredProducts.map(product => (
            <div className="home-product-card" key={product.id}>
              <div className="home-image-container">
                <img src={product.image} alt={product.name} />
              </div>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <p>{product.price} DH</p>
              <button className="buy-button" onClick={() => handleBuy(product)}>Buy</button>
            </div>
          ))}
        </div>
      </section>

      {/* Promotions */}
      <section className="promotions">
        <h2>Special Deals</h2>
        <div className="promo-cards">
          <div className="promo-card">
            <h3>Vitamin C - 20% Off</h3>
            <p>Boost your immunity this week!</p>
          </div>
          <div className="promo-card">
            <h3>Baby Care Bundle</h3>
            <p>Hand sanitizer + baby kit combo</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <h2>What Our Customers Say</h2>
        <div className="testimonial-cards">
          {testimonials.map((t, i) => (
            <div className="testimonial-card" key={i}>
              <p>"{t.text}"</p>
              <strong>- {t.name}</strong>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter">
        <h2>Subscribe for Health Tips & Discounts</h2>
        <div className="newsletter-form">
          <input type="email" placeholder="Enter your email" />
          <button>Subscribe</button>
        </div>
      </section>

    </div>
  );
}

export default Home;