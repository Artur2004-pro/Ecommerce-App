import { read, write } from "../utils/file-handler.js";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";
import { updateQuantity } from "./products-model.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const cartsFilePath = resolve(__dirname, "../db/carts.json");
const productsFilePath = resolve(__dirname, "../db/products.json");

export async function isProductInStock(productId, quantity = 1) {
  const products = await read(productsFilePath);
  const product = products.find((p) => p.id === productId);
  if (!product) return false;
  if (product.quantity <= 0) product.inStock = false;
  else product.inStock = true;
  return product.quantity >= quantity;
}

export async function getUserCart(userId) {
  if (!userId) return null;
  const data = (await read(cartsFilePath)) || [];
  return data.find((cart) => cart.userId === userId) || null;
}

export async function addToCart(userId, product) {
  if (!userId || !product) return null;

  const data = (await read(cartsFilePath)) || [];
  let userCart = data.find((c) => c.userId === userId);

  if (!userCart) {
    userCart = { userId, items: [], totalAmount: 0 };
    data.push(userCart);
  }

  if (!(await isProductInStock(product.id))) return null;

  await updateQuantity(product.id, -1);

  let item = userCart.items.find((i) => i.productId === product.id);
  if (item) {
    item.quantity += 1;
    item.totalAmount = item.price * item.quantity;
  } else {
    item = {
      productId: product.id,
      price: product.price,
      quantity: 1,
      totalAmount: product.price,
    };
    userCart.items.push(item);
  }

  userCart.totalAmount = userCart.items.reduce(
    (sum, i) => sum + i.totalAmount,
    0
  );

  await write(cartsFilePath, data);
  return userCart;
}

export async function updateCartItem(userId, productId, quantityChange) {
  if (!userId || !productId || quantityChange === 0) return null;

  const data = (await read(cartsFilePath)) || [];
  const userCart = data.find((c) => c.userId === userId);
  if (!userCart) return null;

  const itemIndex = userCart.items.findIndex((i) => i.productId === productId);
  if (itemIndex === -1) return null;

  const item = userCart.items[itemIndex];

  if (quantityChange < 0 && Math.abs(quantityChange) >= item.quantity) {
    await updateQuantity(productId, item.quantity);
    userCart.items.splice(itemIndex, 1);
  } else if (quantityChange > 0) {
    if (!(await isProductInStock(productId, quantityChange))) return null;
    await updateQuantity(productId, -quantityChange);
    item.quantity += quantityChange;
    item.totalAmount = item.price * item.quantity;
  } else if (quantityChange < 0) {
    await updateQuantity(productId, Math.abs(quantityChange));
    item.quantity += quantityChange;
    item.totalAmount = item.price * item.quantity;
  }

  userCart.totalAmount = userCart.items.reduce(
    (sum, i) => sum + i.totalAmount,
    0
  );
  await write(cartsFilePath, data);
  return userCart;
}

export async function removeCartItem(userId, productId) {
  const data = (await read(cartsFilePath)) || [];
  const userCart = data.find((c) => c.userId === userId);
  if (!userCart) return null;
  
  const index = userCart.items.findIndex((i) => i.productId === productId);
  if (index === -1) return null;

  const [removedItem] = userCart.items.splice(index, 1);
  await updateQuantity(productId, removedItem.quantity);

  userCart.totalAmount = userCart.items.reduce(
    (sum, i) => sum + i.totalAmount,
    0
  );
  await write(cartsFilePath, data);
  return userCart;
}

export async function clearCart(userId) {
  if (!userId) return null;

  const data = (await read(cartsFilePath)) || [];
  const userCart = data.find((c) => c.userId === userId);
  if (!userCart) return null;

  for (const item of userCart.items) {
    await updateQuantity(item.productId, item.quantity);
  }

  userCart.items = [];
  userCart.totalAmount = 0;

  await write(cartsFilePath, data);
  return userCart;
}
