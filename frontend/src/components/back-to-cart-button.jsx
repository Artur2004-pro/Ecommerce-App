import { Link } from "react-router-dom";

export default function BackToCartBtn({ userId }) {
  return (
    <div className="backToCartBtn">
      <Link to={`/cart/${userId}`}>
        <button>back to cart</button>
      </Link>
    </div>
  );
}
