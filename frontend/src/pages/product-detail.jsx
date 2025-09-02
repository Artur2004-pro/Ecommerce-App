import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api.js";
import AddToCartButton from "../components/add-to-cart-button.jsx";
import BackToProductBtn from "../components/back-to-products-btn.jsx";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [qty, setQty] = useState(0);
  useEffect(() => {
    async function fetchSpecData() {
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
        setQty(response.data.quantity)
      } catch (err) {
        console.error(err);
      }
    }
    if (id) fetchSpecData();
  }, [id]);

  if (!product.id) return <p>Loading...</p>;

  return (
    <div className="specItem">
      <img src={product.imageUrl} alt={product.name} />
      <h2>{product.name}</h2>
      <br />
      <p>{product.description}</p>
      <span>Category: {product.category}</span>
      <br />
      <b>{product.price} USD</b>
      <br />
      <span>Quantity {qty}</span>
      <BackToProductBtn />
      <AddToCartButton product={product} userId={1} onQty={qty} onSetQty={setQty} />
    </div>
  );
}
