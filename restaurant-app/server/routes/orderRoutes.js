import express from "express";
import mongoose from "mongoose";
import Order from "../models/Order.js";
import menu from "../data/menu.js";

const router = express.Router();
const demoOrders = [];

router.post("/", async (req, res) => {
  try {
    const { customer, items } = req.body;

    if (!customer?.name || !customer?.email || !customer?.phone) {
      return res.status(400).json({ success: false, message: "Please provide your name, email and phone number." });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: "Your cart is empty." });
    }

    const verifiedItems = items.map(item => {
      const menuItem = menu.find(food => food.id === item.menuItemId);
      const quantity = Number(item.quantity);
      if (!menuItem || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
        throw new Error("One of the cart items is invalid.");
      }
      return { menuItemId: menuItem.id, name: menuItem.name, quantity, price: menuItem.price };
    });

    const total = verifiedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const payload = { customer, items: verifiedItems, total };

    if (mongoose.connection.readyState === 1) {
      const order = await Order.create(payload);
      return res.status(201).json({ success: true, message: "Your order has been placed!", data: order });
    }

    const demoOrder = { ...payload, _id: `DEMO-${Date.now()}`, status: "Received", createdAt: new Date() };
    demoOrders.push(demoOrder);
    return res.status(201).json({ success: true, message: "Order placed in demo mode (MongoDB is not connected).", data: demoOrder });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message || "Could not place order." });
  }
});

router.get("/", async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const orders = await Order.find().sort({ createdAt: -1 }).limit(50);
      return res.json({ success: true, data: orders });
    }
    res.json({ success: true, demoMode: true, data: demoOrders });
  } catch {
    res.status(500).json({ success: false, message: "Could not load orders." });
  }
});

export default router;
