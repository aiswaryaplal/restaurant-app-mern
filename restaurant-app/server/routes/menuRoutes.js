import express from "express";
import menu from "../data/menu.js";

const router = express.Router();

router.get("/", (req, res) => {
  const { category, search } = req.query;
  let result = [...menu];

  if (category && category !== "All") {
    result = result.filter(item => item.category.toLowerCase() === String(category).toLowerCase());
  }
  if (search) {
    const term = String(search).toLowerCase();
    result = result.filter(item =>
      item.name.toLowerCase().includes(term) ||
      item.description.toLowerCase().includes(term)
    );
  }
  res.json({ success: true, count: result.length, data: result });
});

export default router;
