import express from "express";
import {
  getCart,
  addItemToCart,
  updateItemCart,
  removeFromCart,
  clearAllCart,

} from "../controllers/cart-controller.js";
const router = express.Router();

// GET user's cart
router.get("/:userId", getCart);

// POST add product to cart
router.post("/:userId/add", addItemToCart);

// PUT update product quantity
router.put("/:userId/update", updateItemCart);

// DELETE remove single product
router.delete("/:userId/remove/:productId", removeFromCart);

// DELETE clear entire cart
router.delete("/:userId/clear", clearAllCart);


export default router;
