import { getAll, getById } from "../models/products-model.js";

async function getAllProducts(req, res) {
  try {
    const data = await getAll();
    if (!data) return res.status(500).json({ error: "Internal server error" });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getProductById(req, res) {
  try {
    const { id } = req.params;
    const product = await getById(Number(id));
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export {getAllProducts, getProductById};