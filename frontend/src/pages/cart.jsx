import { useEffect, useState } from "react";
import api from "../api/api.js";
import CartProduct from "../components/cart-product.jsx";
import BackToProductBtn from "../components/back-to-products-btn.jsx";
import BuyBtn from "../components/buy-btn.jsx";
import { useNavigate } from "react-router-dom";

export default function Cart({ id, cart, setCart }) {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      try {
        const url = id ? `/cart/${id}` : "/cart";
        const res = await api.get(url);
        setCart(res.data);

        if (res.data?.items?.length) {
          const productRequests = res.data.items.map((item) =>
            api.get(`/products/${item.productId}`)
          );

          const responses = await Promise.all(productRequests);

          const prodWithQty = responses.map((r, i) => ({
            ...r.data,
            productId: r.data.id,
            quantity: res.data.items[i].quantity,
            totalAmount: r.data.price * res.data.items[i].quantity,
          }));

          setProducts(prodWithQty);
          setTotal(prodWithQty.reduce((sum, p) => sum + p.totalAmount, 0));
        } else {
          setTotal(0);
        }
      } catch (err) {
        console.error(err);
      }
    }

    fetchData();
  }, [id]);

  const handleIncrease = (productId) => {
    setProducts((prev) => {
      const newProducts = prev.map((p) => {
        if (p.productId === productId) {
          const updated = { ...p, quantity: p.quantity + 1 };
          updated.totalAmount = updated.price * updated.quantity;
          return updated;
        }
        return p;
      });
      setTotal(newProducts.reduce((sum, p) => sum + p.totalAmount, 0));
      return newProducts;
    });

    api.put(`/cart/${id}/update`, { productId, quantity: 1 }).catch((err) => {
      console.error(err);
    });
  };

  const handleDecrease = async (productId) => {
    try {
      await api.put(`/cart/${id}/update`, { productId, quantity: -1 });

      setProducts((prev) => {
        let newProducts = prev
          .map((p) => {
            if (p.productId === productId) {
              const updated = { ...p, quantity: p.quantity - 1 };
              updated.totalAmount = updated.price * updated.quantity;
              return updated;
            }
            return p;
          })
          .filter((p) => p.quantity > 0);

        setTotal(newProducts.reduce((sum, p) => sum + p.totalAmount, 0));
        return newProducts;
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemove = async (productId) => {
    try {
      await api.delete(`/cart/${id}/remove/${productId}`);
      setProducts((prev) => {
        const newProducts = prev.filter((p) => p.productId !== productId);
        setTotal(newProducts.reduce((sum, p) => sum + p.totalAmount, 0));
        return newProducts;
      });
    } catch (err) {
      console.error(err);
    }
  };

  if (!cart) return <p>Loading cart...</p>;

  return (
    <div className="cartProducts">
      {products.map((item) => (
        <CartProduct
          key={item.productId}
          product={item}
          onDecrease={handleDecrease}
          onIncrease={handleIncrease}
          onRemove={handleRemove}
        />
      ))}
      <div className="infoOnCart">
        <b>{total.toFixed(2)}</b>
      </div>
      <BackToProductBtn />
      <BuyBtn onCart={cart} onCartUpdate={setProducts} onSetCart={setCart} />

    </div>
  );
}
