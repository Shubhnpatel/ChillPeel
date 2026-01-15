import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// GET /api/filters/categories?type=stickers
router.get("/categories", async (req, res) => {
  try {
    const { type } = req.query;
    const match = {};
    if (type) match.type = type;

    const categories = await Product.distinct("category", match);
    res.json(categories.filter(Boolean).sort());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/filters/collections?type=stickers&category=anime
router.get("/collections", async (req, res) => {
  try {
    const { type, category } = req.query;
    const match = {};
    if (type) match.type = type;
    if (category) match.category = category;

    const collections = await Product.distinct("collection", match);
    res.json(collections.filter(Boolean).sort());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
