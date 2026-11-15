import express from "express";
import { Order } from "../models/Order.js";

const router = express.Router();

// Get Orders for user / all orders
router.get("/", async (req, res) => {
  try {
    const { phone } = req.query;
    let query = {};
    if (phone) {
      query.customerPhone = phone;
    }
    const orders = await Order.find(query).sort({ createdAt: -1 });
    res.json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Create New Order
router.post("/", async (req, res) => {
  try {
    const {
      deliveryAddress,
      paymentMethod,
      transactionId,
      items,
      totalAmount,
      customerPhone,
      customerName,
      scheduledSlot,
    } = req.body;

    const orderId = `SP${Math.floor(1000 + Math.random() * 9000)}`;
    const itemsSummary = (items || []).map((i) => `${i.quantity}x ${i.name}`).join(" • ");
    const deliveryOtp = `${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder = new Order({
      orderId,
      tab: scheduledSlot && scheduledSlot.includes("Tomorrow") ? "upcoming" : "ongoing",
      status: scheduledSlot ? "Scheduled" : "Confirmed",
      eta: scheduledSlot || "Arriving in 35-45 mins",
      progressStep: 0,
      transactionId: transactionId || `TXN_${Date.now()}`,
      items: items || [],
      itemsSummary,
      totalAmount,
      deliveryAddress,
      paymentMethod,
      customerPhone,
      customerName,
      deliveryOtp,
    });

    const savedOrder = await newOrder.save();
    res.status(201).json({
      success: true,
      data: savedOrder,
      message: "Order placed successfully!",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Cancel Order
router.put("/:orderId/cancel", async (req, res) => {
  try {
    const order = await Order.findOneAndUpdate(
      { orderId: req.params.orderId },
      {
        status: "Cancelled",
        tab: "past",
        progressStep: -1,
        eta: "Order cancelled",
      },
      { new: true }
    );
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    res.json({ success: true, data: order, message: "Order cancelled" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Rate Order
router.put("/:orderId/rate", async (req, res) => {
  try {
    const { rating, feedback } = req.body;
    const order = await Order.findOneAndUpdate(
      { orderId: req.params.orderId },
      {
        ratingGiven: rating,
        reviewGiven: feedback,
      },
      { new: true }
    );
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });
    res.json({ success: true, data: order, message: "Rating submitted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;

