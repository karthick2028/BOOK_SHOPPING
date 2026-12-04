import { Router } from "express";
import Restaurant from "../models/Restaurant.js";
const router = Router();
router.get("/", async (req, res, next) => {
  try {
    const filter = req.query.cuisine && req.query.cuisine !== "All" ? { cuisine: req.query.cuisine } : {};
    if (req.query.search) filter.name = { $regex: req.query.search, $options: "i" };
    res.json(await Restaurant.find(filter).sort({ rating: -1 }));
  } catch (e) { next(e); }
});
router.get("/:id", async (req, res, next) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    if (!restaurant) return res.status(404).json({ message: "Restaurant not found" });
    res.json(restaurant);
  } catch (e) { next(e); }
});
export default router;
