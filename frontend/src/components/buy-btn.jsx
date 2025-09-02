import { useNavigate } from "react-router-dom";

export default function BuyBtn({ onCart }) {
  const navigate = useNavigate();

  return (
    <div className="buy-btn-container" style={{ marginTop: "1rem" }}>
      <button
        onClick={() => navigate("/checkout")}
        disabled={!onCart?.items?.length}
      >
        Go to Checkout
      </button>
    </div>
  );
}
