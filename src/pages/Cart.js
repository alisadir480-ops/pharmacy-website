import { useState } from "react";

function Cart() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const handleOrder = (e) => {
    e.preventDefault();
    alert("Order placed successfully!");
  };

  return (
    <div className="container">
      <h2>Your Order</h2>

      <form onSubmit={handleOrder}>
        <input
          type="text"
          placeholder="Full Name"
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Delivery Address"
          onChange={(e) => setAddress(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Phone Number"
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <button className="btn">Place Order</button>
      </form>
    </div>
  );
}

export default Cart;