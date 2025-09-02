// ordersModel.js
import { read, write } from "../utils/file-handler.js";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const filePath = resolve(__dirname, "../db/orders.json");

async function getAllOrders() {
  const data = (await read(filePath)) || [];
  return data;
}

async function getOrderById(id) {
  if (!id) return null;
  const data = (await read(filePath)) || [];
  return data.find((order) => order.id === id) || null;
}

async function getUserOrders(userId) {
  if (!userId) return [];
  const data = (await read(filePath)) || [];
  const id = parseInt(userId); 
  return data.filter((order) => order.userId === id);
}

async function addOrder(order) {
  if (!order) return null;

  const data = (await read(filePath)) || [];

  if (!order.id) {
    order.id = data.length ? data.length + 1 : 1;
  }

  order.status = order.status || "pending";
  order.orderDate = order.orderDate || new Date().toISOString();

  data.push(order);
  await write(filePath, data);

  return order;
}

async function updateOrderStatus(orderId, status) {
  if (!orderId || !status) return null;

  const data = (await read(filePath)) || [];
  const order = data.find((o) => o.id === orderId);
  if (!order) return null;

  order.status = status;
  await write(filePath, data);
  return order;
}

async function updateShippingAddress(orderId, newAddress) {
  if (!orderId || !newAddress) return null;

  const data = (await read(filePath)) || [];
  const order = data.find((o) => o.id === orderId);
  if (!order) return null;

  order.shippingAddress = newAddress;
  await write(filePath, data);
  return order;
}

async function deleteOrder(orderId) {
  if (!orderId) return null;

  const data = (await read(filePath)) || [];
  const filtered = data.filter((order) => order.id !== orderId);

  if (filtered.length === data.length) return null;

  await write(filePath, filtered);
  return true;
}

export {
  getAllOrders,
  getOrderById,
  getUserOrders,
  addOrder,
  deleteOrder,
  updateShippingAddress,
  updateOrderStatus
};
