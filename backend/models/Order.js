import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, unique: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    customerName: { type: String },
    customerPhone: { type: String },
    tab: { type: String, enum: ["ongoing", "upcoming", "past"], default: "ongoing" },
    status: { type: String, default: "Confirmed" },
    eta: { type: String, default: "Arriving in 35-45 mins" },
    progressStep: { type: Number, default: 0 },
    transactionId: { type: String },
    deliveryPartner: {
      name: { type: String, default: "Suresh Patidar" },
      rating: { type: Number, default: 4.9 },
      phone: { type: String, default: "+91 97550 43219" },
      vehicle: { type: String, default: "MP 09 ET 7721" },
    },
    deliveryOtp: { type: String },
    items: [
      {
        id: Number,
        name: String,
        price: Number,
        quantity: Number,
        image: String,
        customizations: mongoose.Schema.Types.Mixed,
      },
    ],
    itemsSummary: { type: String },
    totalAmount: { type: Number, required: true },
    deliveryAddress: { type: String, required: true },
    paymentMethod: { type: String, default: "UPI" },
    ratingGiven: { type: Number },
    reviewGiven: { type: String },
  },
  { timestamps: true }
);

export const Order = mongoose.model("Order", orderSchema);

