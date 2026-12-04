import { Router } from "express";
import Order from "../models/Order.js";
import auth from "../middleware/auth.js";
const router = Router();
router.post("/", auth, async (req, res, next) => {
  try {
    const { items, deliveryAddress, subtotal, deliveryFee } = req.body;
    if (!items?.length || !deliveryAddress?.trim()) return res.status(400).json({ message: "Cart and delivery address are required" });
    const safeItems = items.map(i => ({
      restaurantId: String(i.restaurantId), restaurantName: i.restaurantName,
      itemId: String(i.itemId), name: i.name, price: Number(i.price), quantity: Number(i.quantity)
    }));
    if (safeItems.some(i => !i.name || !Number.isFinite(i.price) || i.price < 0 || !Number.isInteger(i.quantity) || i.quantity < 1))
      return res.status(400).json({ message: "Invalid cart item" });
    const sub = safeItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const fee = Math.max(0, Number(deliveryFee) || 0);
    const order = await Order.create({ user: req.user.id, items: safeItems, deliveryAddress, subtotal: sub, deliveryFee: fee, total: sub + fee });
    res.status(201).json(order);
  } catch (e) { next(e); }
});
router.get("/my", auth, async (req, res, next) => {
  try { res.json(await Order.find({ user: req.user.id }).sort({ createdAt: -1 })); }
  catch (e) { next(e); }
});
export default router;
