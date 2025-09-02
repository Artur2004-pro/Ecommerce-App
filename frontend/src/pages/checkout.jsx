import { useState } from "react";
import api from "../api/api.js";
import { useNavigate } from "react-router-dom";

export default function Checkout({ cart, onOrderPlaced }) {
  const [shippingAddress, setShippingAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [err, setErr] = useState("");
  const handleBuy = async () => {
    if (!cart || !cart.items?.length) return;

    setLoading(true);
    setError(null);

    try {
      const orderData = {
        userId: cart.userId,
        items: cart.items,
        totalAmount: cart.totalAmount,
        shippingAddress: shippingAddress || "Default Address",
      };

      await api.post("/orders", orderData);
      await api.delete(`/cart/${cart.userId}/clear`); 

      onOrderPlaced();
      alert("Order successfully placed!");
      navigate("/orders"); 
    } catch (err) {
      console.error(err);
      setError("Failed to place order.");
    } finally {
      setLoading(false);
    }
  };

  if (!cart || !cart.items?.length) return <p>Your cart is empty.</p>;

  return (
    <div className="checkout-container">
      <h1>Checkout</h1>
      <div className="checkout-form">
        <label>
          Shipping Address:
          <input
            type="text"
            value={shippingAddress}
            onChange={(e) => setShippingAddress(e.target.value)}
            placeholder="Enter your address"
          />
        </label>

        <h2>Order Summary</h2>
        <ul>
          {cart.items.map((item, idx) => (
            <li key={idx}>
              Product ID: {item.productId}, Price: ${item.price}, Qty:{" "}
              {item.quantity}
            </li>
          ))}
        </ul>

        <p>
          <b>Total: ${cart.totalAmount}</b>
        </p>
        {error && <p style={{ color: "red" }}>{error}</p>}

        <button
            className={err?"error": "ok"}
          onClick={() => {
            if(!shippingAddress) {
                setError("please fill the address");
                return;
            }
            setErr("");
            handleBuy();
          }}
          disabled={loading}
        >
          {loading ? "Processing..." : "Place Order"}
        </button>
      </div>
    </div>
  );
}
