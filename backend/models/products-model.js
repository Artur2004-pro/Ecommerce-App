import { read, write } from "../utils/file-handler.js";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const filePath = resolve(__dirname, "../db/products.json");

async function getAll() {
  const products = await read(filePath);
  return products ?? [];
}
async function getById(id) {
  if (!id) return null;
  const products = await getAll();
  const find = products.find((product) => product.id == id);
  if (!find) return null;
  return find;
}

async function updateQuantity(id, count) {
  if (!id) return null;
  const data = await getAll();
  if (!data) return null;

  const product = data.find((item) => item.id == id);
  if (!product) return null;

  product.quantity += count;
  if (product.quantity <= 0) {
    product.inStock = false;
    product.quantity = 0;
  } else {
    product.inStock = true;
  }
  await write(filePath, data);
  return product;
}

async function backToProducts(productId, count = 1) {
  const data = await getAll();
  const item = data.find((p) => p.id == productId);
  if (!item) return null;
  item.quantity += count;
  item.inStock = item.quantity > 0;
  await write(filePath, data);
}

export { getAll, getById, updateQuantity, backToProducts };
