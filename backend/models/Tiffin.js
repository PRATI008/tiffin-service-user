import mongoose from "mongoose";

const tiffinSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    image: { type: String, required: true },
    rating: { type: Number, default: 4.5 },
    reviews: { type: Number, default: 0 },
    category: { type: String, required: true },
    type: { type: String, enum: ["Veg", "Non-Veg", "Jain"], default: "Veg" },
    mealType: { type: String, enum: ["Breakfast", "Lunch", "Dinner"], default: "Lunch" },
    price: { type: Number, required: true },
    originalPrice: { type: Number },
    badge: { type: String },
    hasOffer: { type: Boolean, default: false },
    isPopular: { type: Boolean, default: false },
    description: { type: String },
  },
  { timestamps: true }
);

export const Tiffin = mongoose.model("Tiffin", tiffinSchema);

