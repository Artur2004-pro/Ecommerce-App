import { useState, useEffect } from "react";
import api from "../api/api.js";

export default function CategoryFilter({ selectedCategory, onCategoryChange }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await api.get("/categories");
        if (res.data?.length) {
          setCategories(res.data);
        } else {
          setCategories(["all"]);
        }
      } catch (err) {
        console.error("Failed to fetch categories:", err);
        setCategories(["all"]);
      }
    }

    fetchData();
  }, []);
  return (
    <div className="category-filter" style={{ marginBottom: "1rem" }}>
      {categories.map((category) => (
        <button
          className={selectedCategory === category.name ? "active" : ""}
          key={category.id}
          onClick={() => onCategoryChange(category.name)}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}
