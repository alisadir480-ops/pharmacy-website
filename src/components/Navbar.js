import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      {/* Logo + Name */}
      <h2 className="navbar-brand">
        <img
          src="/logo-pharmacie.png" // public folder image
          alt="Atlas Pharmacy Logo"
          style={{ width: "40px", height: "40px", marginRight: "10px" }}
        />
        Atlas Pharmacy
      </h2>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </div>
    </nav>
  );
}

export default Navbar;