import React, { useState } from "react";
import { FaShoppingCart, FaTrash, FaTruck } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./Products.css";

function Products({ cart, setCart }) {
  const [showCart, setShowCart] = useState(false);
  const [showDelivery, setShowDelivery] = useState(false);
  const [deliveryDate, setDeliveryDate] = useState(null);
  const [showLoginPopup, setShowLoginPopup] = useState(false);

  const navigate = useNavigate();

  const products = [
    { id: 1, name: "Vitamin C", price: 50, description: "Boost your immune system", image: "/vitc.png" },
    { id: 2, name: "Baby Care Kit", price: 120, description: "Safe products for babies", image: "/Bebe.jpg" },
    { id: 3, name: "Blood Pressure Monitor", price: 300, description: "Monitor your health at home", image: "/blood.png" },
    { id: 4, name: "Pain Relief Gel", price: 80, description: "Relieve muscle and joint pain", image: "/paingel.png" },
    { id: 5, name: "Hand Sanitizer", price: 25, description: "Keep your hands clean", image: "/hand.png" },
    { id: 6, name: "Face Mask Pack", price: 40, description: "Protect yourself from germs", image: "/face.jpg" },
    { id: 7, name: "Vitamin D", price: 60, description: "Maintain strong bones", image: "/VitaminD.png" },
    { id: 8, name: "Cough Syrup", price: 70, description: "Relieve cough quickly", image: "/cough.png" },
    { id: 9, name: "Multivitamin Tablets", price: 150, description: "Complete daily vitamins", image: "/multi.png" },
    { id: 10, name: "First Aid Kit", price: 250, description: "Essential for emergencies", image: "/firstaid.jpg" },
    { id: 11, name: "Argan Oil Capsules", price: 90, description: "Natural supplement from Morocco", image: "/argan.png" },
    { id: 12, name: "Eucabroncosol", price: 65, description: "Traditional Moroccan remedy for cough", image: "/Eucarboncosal.webp" }
  ];

  // Instead of adding to cart → show login popup
  const addToCart = () => {
    setShowLoginPopup(true);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  const calculateDeliveryDate = () => {
    const today = new Date();
    today.setDate(today.getDate() + 2);
    const day = today.getDate().toString().padStart(2, "0");
    const month = (today.getMonth() + 1).toString().padStart(2, "0");
    const year = today.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0) return alert("Your cart is empty!");
    const newDate = calculateDeliveryDate();
    setDeliveryDate(newDate);
    setCart([]);
    setShowCart(false);
    setShowDelivery(true);
  };

  return (
    <div className="products-container">
      
      {/* Header */}
      <div className="header-with-cart">
        <h1>Our Products</h1>

        <div className="icons-right">
          <div className="cart-icon" onClick={() => setShowCart(!showCart)}>
            <FaShoppingCart size={30} />
            {cart.length > 0 && <span className="cart-count">{cart.length}</span>}
          </div>

          {deliveryDate && (
            <div className="delivery-icon" onClick={() => setShowDelivery(!showDelivery)}>
              <FaTruck size={30} />
            </div>
          )}
        </div>

        {/* Cart Dropdown */}
        {showCart && (
          <div className="cart-dropdown">
            {cart.length === 0 ? (
              <p>Your cart is empty</p>
            ) : (
              <>
                <ul>
                  {cart.map((item, index) => (
                    <li key={index}>
                      {item.name} - {item.price} DH
                      <button className="delete-item" onClick={() => removeFromCart(index)}>
                        <FaTrash size={12} />
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="cart-footer">
                  <p className="cart-total">Total: {totalPrice} DH</p>
                  <div className="cart-actions">
                    <button className="delete-all" onClick={() => setCart([])}>Delete All</button>
                    <button className="place-order" onClick={handlePlaceOrder}>Place Order</button>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* Delivery Dropdown */}
        {showDelivery && deliveryDate && (
          <div className="delivery-dropdown">
            <FaTruck size={20} style={{ marginRight: "8px" }} />
            Your delivery will arrive on <strong>{deliveryDate}</strong>
          </div>
        )}
      </div>

      {/* Products Grid */}
      <div className="products-grid">
        {products.map(product => (
          <div className="product-card" key={product.id}>
            <div className="image-container">
              <img src={product.image} alt={product.name} className="product-image" />
            </div>
            <h3 className="product-name">{product.name}</h3>
            <p className="product-description">{product.description}</p>
            <p className="product-price">{product.price} DH</p>
            <button className="add-to-cart" onClick={addToCart}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* LOGIN POPUP */}
      {showLoginPopup && (
        <div className="login-overlay">
          <div className="login-popup">
            <h3>You need to login first to continue the command</h3>
            <button
              className="login-btn"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
            <button
              className="close-btn"
              onClick={() => setShowLoginPopup(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Products;