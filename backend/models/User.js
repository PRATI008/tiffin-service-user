import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true, unique: true },
    email: { type: String },
    dietPreference: { type: String, default: "Pure Veg" },
    walletBalance: { type: Number, default: 150 },
    referralCode: { type: String, default: "SHRIPRA100" },
    addresses: [
      {
        tag: { type: String, default: "Home" },
        address: { type: String, required: true },
        isDefault: { type: Boolean, default: false },
      },
    ],
    activeSubscription: {
      planName: String,
      status: String,
      mealsLeft: Number,
      renewalDate: String,
      deliverSlot: String,
    },
  },
  { timestamps: true }
);

export const User = mongoose.model("User", userSchema);

