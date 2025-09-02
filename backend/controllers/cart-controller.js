import {
  getUserCart,
  addToCart,
  updateCartItem,
  clearCart,
  removeCartItem,
  isProductInStock,
} from "../models/cart-model.js";

export async function getCart(req, res) {
  try {
    const { userId } = req.params;
    const data = await getUserCart(Number(userId));
    if (!data) return res.status(404).json({ error: "Cart not found" });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function addItemToCart(req, res) {
  try {
    const { userId } = req.params;
    const { product } = req.body;
    if (!(await isProductInStock(product?.id)))
      return res.status(400).json({ error: "Product out of stock" });
    const cart = await addToCart(Number(userId), product);
    if (!cart)
      return res.status(400).json({ error: "Failed to add item to cart" });
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function updateItemCart(req, res) {
  try {
    const { userId } = req.params;
    const { quantity, productId } = req.body;
    const cart = await updateCartItem(
      Number(userId),
      Number(productId),
      Number(quantity)
    );
    if (!cart)
      return res.status(400).json({ error: "Failed to update cart item" });
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function removeFromCart(req, res) {
  try {
    const { userId, productId } = req.params;
    const cart = await removeCartItem(Number(userId), Number(productId));
    if (!cart) return res.status(404).json({ error: "Item not found in cart" });
    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}

export async function clearAllCart(req, res) {
  try {
    const { userId } = req.params;
    const cart = await clearCart(Number(userId));
    if (!cart) return res.status(400).json({ error: "Failed to clear cart" });
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
