import {
  getAllOrders,
  getOrderById,
  getUserOrders,
  addOrder,
  deleteOrder,
  updateShippingAddress,
  updateOrderStatus
} from "../models/orders-model.js";

export async function createOrder(req, res) {
  try {
    const { userId, items, totalAmount, shippingAddress } = req.body;
    if (!userId || !items || !totalAmount || !shippingAddress) {
      return res.status(400).json({ error: "Missing order data" });
    }

    const order = {
      userId,
      items,
      totalAmount,
      shippingAddress
    };

    const newOrder = await addOrder(order);
    res.status(201).json(newOrder);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function getOrder(req, res) {
  try {
    const orderId = req.params.id;
    const order = await getOrderById(orderId);
    if (!order) return res.status(404).json({ error: "Order not found" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function getUserOrder(req, res) {
  try {
    const userId = req.params.userId;
    const orders = await getUserOrders(userId);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function updateOrderAddress(req, res) {
  try {
    const orderId = req.params.id;
    const newAddress = req.body.shippingAddress;
    const updated = await updateShippingAddress(orderId, newAddress);
    if (!updated) return res.status(404).json({ error: "Order not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function changeOrderStatus(req, res) {
  try {
    const orderId = req.params.id;
    const { status } = req.body;
    const updated = await updateOrderStatus(orderId, status);
    if (!updated) return res.status(404).json({ error: "Order not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function removeOrder(req, res) {
  try {
    const orderId = Number(req.params.id);
    const deleted = await deleteOrder(orderId);
    if (!deleted) return res.status(404).json({ error: "Order not found" });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
