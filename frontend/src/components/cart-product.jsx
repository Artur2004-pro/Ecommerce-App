import { useState } from "react";

export default function CartProduct({
  product,
  onIncrease,
  onDecrease,
  onRemove,
}) {
  const [qty, setQty] = useState(product.quantity);
  console.log(product.quantity)
  return (
    <div className="cartProduct">
      <img src={product.imageUrl} alt={product.name} />
      <h2>{product.name}</h2>
      <b>{product.price * qty} USD</b>

      <div className="controls">
        <button
          disabled={!product.inStock || qty <= 0}
          onClick={() => {
            setQty(qty + 1);
            onIncrease(product.id);
          }}
        >
          +
        </button>
        <span>{qty}</span>
        <button 
          onClick={() => {
            if (qty <= 0) {
                onRemove(product.id);
            }
            setQty(qty - 1);
            onDecrease(product.id);
          }}
        >
          -
        </button>
        <button onClick={() => onRemove(product.id)}>x</button>
      </div>
    </div>
  );
}
