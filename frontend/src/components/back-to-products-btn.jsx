import { Link } from "react-router-dom";

export default function BackToProductBtn() {
  return (
    <div className="backToProductsBtn">
      <Link to={"/"}>
        <button>Back to products 🔙</button>
      </Link>
    </div>
  );
}
