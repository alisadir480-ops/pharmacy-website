import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

function Register() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");


     const handleRegister = async (e) => {
  e.preventDefault();

  const userData = {
    username,
    email,
    phone,
    address,
    password,
  };

  try {
    const response = await fetch("http://localhost/pharmacy/php/register.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const error = await response.json();
      alert(error.message || "Registration failed");
      return;
    }

    const data = await response.json();

    if (data.status === "success") {
      alert("Registration successful! Redirecting to login...");
      navigate("/login");
    }
  } catch (error) {
    console.error("Error:", error);
    alert("Network error: " + error.message);
  }
};
  // const handleRegister = async (e) => {
  //   e.preventDefault();

  //   const userData = {
  //     username,
  //     email,
  //     phone,
  //     address,
  //     password,
  //   };

  //   try {
  //     const response = await fetch("http://localhost/pharmacy/php/register.php", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify(userData),
  //     });

  //     const data = await response.json();

  //     //alert(data.message);

  //     if (data.status === "success") {
  //       navigate("/login");
  //     }
  //   } catch (error) {
  //     console.error("Error:", error);
  //     alert("Something went wrong!");
  //   }
  // };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleRegister}>
        <h2>Create Account</h2>

        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="tel"
          placeholder="Enter your phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Enter your address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Register</button>

        <div className="auth-link">
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </form>
    </div>
  );
}

export default Register;