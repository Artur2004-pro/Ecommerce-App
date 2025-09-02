import api from "../api/api.js";

export default function DeleteOrder({ onOrderId, onOrders, onSetOrders}) {
  async function handleRemove() {
    try {
      await api.delete(`/orders/${onOrderId}`);
      onSetOrders(onOrders.filter(order => order.id != onOrderId));
    } catch (err) {
      console.error(err);
    }
  }

  return <button onClick={() => handleRemove()}>delete order</button>;
}
