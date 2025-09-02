import { read } from "../utils/file-handler.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.resolve(__dirname, "../db/categories.json");

export default async function categories(req, res) {
  try {
    const data = await read(filePath);
    if (!data || !data.length) {
      return res.status(404).json({ message: "No categories found" });
    }
    res.json(data);
  } catch (err) {
    console.error("Error reading categories:", err);
    res.status(500).json({ message: "Internal server error" });
  }
}
