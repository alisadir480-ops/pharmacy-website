import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Contact from "./pages/Contact";
import Register from "./pages/Register";
import Products from "./pages/Products";

function App() {
  const [cart, setCart] = useState([]);

  return (
    <Router>
      <div className="app-container">
        {/* Navbar stays at top */}
        <Navbar />

        {/* Main content grows */}
        <div className="content">
          <Routes>
            <Route path="/" element={<Home cart={cart} setCart={setCart} />} />
            <Route path="/login" element={<Login />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/register" element={<Register />} />
            <Route path="/products" element={<Products cart={cart} setCart={setCart} />} />
          </Routes>
        </div>

        {/* Footer always at bottom */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;