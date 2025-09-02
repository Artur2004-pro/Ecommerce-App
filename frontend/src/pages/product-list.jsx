import api from "../api/api.js";
import { useState, useEffect } from "react";
import ProductCard from "../components/product-cart.jsx";

export default function ProductList({ selectedCategory }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get("/products");
        setProducts(response.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="productList">
      {filteredProducts.map((product) => (
        <ProductCard
          setProducts={setProducts}
          key={product.id}
          id={product.id}
          product={product}
        />
      ))}
    </div>
  );
}
