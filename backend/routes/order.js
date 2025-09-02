import express from "express";
import {
  createOrder,
  getOrder,
  getUserOrder,
  updateOrderAddress,
  changeOrderStatus,
  removeOrder
} from "../controllers/orders-controller.js";

const router = express.Router();

// POST create new order
router.post("/", createOrder);

// GET order by id
router.get("/:id", getOrder);

// GET all orders for a user
router.get("/user/:userId", getUserOrder);

// PUT update shipping address
router.put("/:id/address", updateOrderAddress);

// PUT update order status
router.put("/:id/status", changeOrderStatus);

// DELETE order
router.delete("/:id", removeOrder);

export default router;
