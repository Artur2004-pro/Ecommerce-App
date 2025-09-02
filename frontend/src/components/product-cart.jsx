import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import AddToCartButton from "./add-to-cart-button";
import ProductDetail from "../pages/product-detail";

export default function ProductCard({ product, setProducts, id}) {
  const [showDetail, setShowDetail] = useState(false);
  const [qty, setQty] = useState(product.quantity);
  return (
    <div className="product">
      {!showDetail ? (
        <div>
          <Link to={`/products/${product.id}`}>
            <img src={product.imageUrl} alt={product.name} />
          </Link>
          <h3>{product.name}</h3>
          <b>{product.category}</b>
          <span>{product.price} USD</span>
          <span>{qty} qty</span>
          <p>{product.description}</p>
          <AddToCartButton product={product} userId={1} onSetQty={setQty} onQty={qty} />
        </div>
      ) : (
        <ProductDetail id={product.id} />
      )}
    </div>
  );
}
