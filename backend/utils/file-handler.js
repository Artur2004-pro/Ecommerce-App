// utils/fileHandler.js

import fs from "fs/promises";

export async function read(path) {
  if (!path) return null;
  try {
    const data = await fs.readFile(path, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    console.log(err);
    return null;
  }
}

export async function write(path, data) {
  if (!path) {
    console.error("path not found");
    return null;
  }
  try {
    await fs.writeFile(path, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error(err);
  }
}
