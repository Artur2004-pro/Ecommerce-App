import { useEffect, useState } from "react";
import api from "../api/api.js";
import DeleteOrder from "../components/delete-order.jsx"; 

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/orders/user/1`);
        console.log(response.data);
        setOrders(response.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) return <p>Loading orders...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!orders.length) return <p>No orders found.</p>;

  return (
    <div className="order-history-container">
      <h1>Order History</h1>
      {orders.map((order) => (
        <div
          className="order-card"
          key={order.id}
          style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}
        >
          <h2>Order #{order.id}</h2>
          <p>Total: ${order.totalAmount}</p>
          <p>Shipping: {order.shippingAddress}</p>
          <p>Status: {order.status}</p>
          <p>Date: {new Date(order.orderDate).toLocaleString()}</p>
          <ul>
            {order.items.map((item, idx) => (
              <li key={idx}>
                Product ID: {item.productId}, Price: ${item.price}, Qty:{" "}
                {item.quantity}
              </li>
            ))}
          </ul>
          <DeleteOrder onOrderId={order.id} onOrders={orders} onSetOrders={setOrders}/>
        </div>
      ))}
    </div>
  );
}
