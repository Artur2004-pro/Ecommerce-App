import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import ProductDetail from "./pages/product-detail.jsx";
import Header from "./components/header.jsx";
import ProductList from "./pages/product-list.jsx";
import Footer from "./components/footer.jsx";
import Cart from "./pages/cart.jsx";
import CategoryFilter from "./components/category-filter.jsx";
import OrderHistory from "./pages/order-history.jsx";
import Checkout from "./pages/checkout.jsx";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [cart, setCart] = useState(null);
  const location = useLocation();

  return (
    <>
      <main className="mainContent">
        <Header />
        {location.pathname === "/" && (
          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        )}

        <Routes>
          <Route
            path="/"
            element={<ProductList selectedCategory={selectedCategory} />}
          />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route
            path="/cart"
            element={<Cart id={1} cart={cart} setCart={setCart} />}
          />
          <Route path="/orders" element={<OrderHistory />} />
          <Route
            path="/checkout"
            element={
              <Checkout
                cart={cart}
                onOrderPlaced={() => setCart(null)} 
              />
            }
          />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
