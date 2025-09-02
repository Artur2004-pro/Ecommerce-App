import { useState } from "react";
import api from "../api/api.js";

export default function AddToCartButton({ product, userId, onSetQty, onQty }) {
  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {
    if (loading) return; 
    setLoading(true);

    try {
      await api.post(`/cart/${userId}/add`, { product });
      onSetQty(onQty - 1);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false); 
    }
  };

  return (
    <button
      className={`addToCartBtn ${loading ? "loading" : ""}`}
      disabled={!product.inStock || onQty <= 0 || loading}
      onClick={handleAdd}
    >
      {loading ? <span className="spinner"></span> : "Add to Cart"}
    </button>
  );
}
