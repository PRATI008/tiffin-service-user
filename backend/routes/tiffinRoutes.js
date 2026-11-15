import express from "express";
import { Tiffin } from "../models/Tiffin.js";

const router = express.Router();

export const initialTiffins = [
  {
    id: 1,
    name: "Paneer Deluxe Tiffin",
    image: "./veg-minithali.png",
    rating: 4.8,
    reviews: 120,
    category: "North Indian",
    type: "Veg",
    mealType: "Lunch",
    price: 149,
    originalPrice: 180,
    badge: "Best Seller",
    hasOffer: true,
    isPopular: true,
    description: "Paneer Butter Masala, Dal Makhani, 4 Butter Tawa Roti, Jeera Rice, Gulab Jamun & Salad",
  },
  {
    id: 2,
    name: "Rajma Rice Combo",
    image: "./rajma-chawal1.jpg",
    rating: 4.7,
    reviews: 98,
    category: "North Indian",
    type: "Veg",
    mealType: "Lunch",
    price: 100,
    originalPrice: 120,
    badge: "Popular",
    hasOffer: true,
    isPopular: true,
    description: "Authentic Punjabi Rajma curry cooked with desi spices, Basmati steamed rice, Papad & Onion salad",
  },
  {
    id: 3,
    name: "Dal Fry Rice Meal",
    image: "./dal-fry-rice.jpg",
    rating: 4.6,
    reviews: 86,
    category: "North Indian",
    type: "Veg",
    mealType: "Dinner",
    price: 90,
    originalPrice: 100,
    badge: "Best Value",
    hasOffer: false,
    isPopular: true,
    description: "Yellow Arhar Dal Tadka with desi ghee tempering, Basmati Rice, Pickle & Fresh Salad",
  },
  {
    id: 4,
    name: "Special Veg Thali",
    image: "./veg-thali.jpg",
    rating: 4.7,
    reviews: 75,
    category: "Thali",
    type: "Veg",
    mealType: "Lunch",
    price: 110,
    originalPrice: 140,
    badge: "Popular",
    hasOffer: true,
    isPopular: true,
    description: "Seasonal Sabzi, Yellow Dal, 4 Soft Phulkas, Steamed Rice, Raita & Gulab Jamun",
  },
  {
    id: 5,
    name: "South Indian Special Feast",
    image: "./south.png",
    rating: 4.8,
    reviews: 64,
    category: "South Indian",
    type: "Veg",
    mealType: "Lunch",
    price: 129,
    originalPrice: 150,
    badge: "New",
    hasOffer: true,
    isPopular: false,
    description: "Sambhar, Rasam, Poriyal, Lemon Rice, 2 Idli or Wada, Papad, Curd & Coconut Chutney",
  },
  {
    id: 6,
    name: "Healthy Diet Tiffin",
    image: "./healthy.png",
    rating: 4.9,
    reviews: 58,
    category: "Healthy",
    type: "Veg",
    mealType: "Dinner",
    price: 139,
    originalPrice: 170,
    badge: "Healthy",
    hasOffer: false,
    isPopular: true,
    description: "High protein sprouts salad, Brown rice, Low-oil boiled Dal, 3 Multigrain Rotis & Curd",
  },
  {
    id: 7,
    name: "Steamed Idli Sambar",
    image: "./idli.jpg",
    rating: 4.6,
    reviews: 52,
    category: "Breakfast",
    type: "Veg",
    mealType: "Breakfast",
    price: 79,
    originalPrice: 90,
    badge: "Popular",
    hasOffer: false,
    isPopular: true,
    description: "4 soft fluffy steamed idlis served with hot drumstick sambhar and fresh coconut chutney",
  },
  {
    id: 8,
    name: "Indori Poha Breakfast",
    image: "./poha.jpg",
    rating: 4.5,
    reviews: 45,
    category: "Breakfast",
    type: "Veg",
    mealType: "Breakfast",
    price: 69,
    originalPrice: 80,
    badge: "Best Value",
    hasOffer: true,
    isPopular: false,
    description: "Traditional Indori Poha topped with Ratlami Sev, pomegranate seeds, roasted peanuts & lemon",
  },
  {
    id: 9,
    name: "Chicken Curry Meal",
    image: "./non.veg.jpg",
    rating: 4.8,
    reviews: 110,
    category: "Dinner",
    type: "Non-Veg",
    mealType: "Dinner",
    price: 189,
    originalPrice: 220,
    badge: "Best Seller",
    hasOffer: true,
    isPopular: true,
    description: "Homestyle succulent chicken curry in aromatic gravy, 4 Tawa Rotis, Jeera Rice & sliced onions",
  },
  {
    id: 10,
    name: "Egg Curry & Rice Tiffin",
    image: "./non.veg.jpg",
    rating: 4.6,
    reviews: 72,
    category: "Dinner",
    type: "Non-Veg",
    mealType: "Dinner",
    price: 129,
    originalPrice: 150,
    badge: "Popular",
    hasOffer: false,
    isPopular: true,
    description: "2 boiled eggs in rich tomato-onion masala gravy, Steamed Basmati Rice & 3 Butter Rotis",
  },
  {
    id: 11,
    name: "Mini Quick Tiffin",
    image: "./veg-minithali.png",
    rating: 4.4,
    reviews: 67,
    category: "Mini Tiffin",
    type: "Veg",
    mealType: "Lunch",
    price: 85,
    originalPrice: 100,
    badge: "Best Value",
    hasOffer: true,
    isPopular: false,
    description: "Dal Tadka, 3 Phulkas, Rice portion and seasonal pickle — perfect for light eaters",
  },
  {
    id: 12,
    name: "Royal Maharaja Thali",
    image: "./premium.jpg",
    rating: 4.9,
    reviews: 145,
    category: "Premium",
    type: "Veg",
    mealType: "Lunch",
    price: 220,
    originalPrice: 260,
    badge: "Special",
    hasOffer: true,
    isPopular: true,
    description: "Paneer Lababdar, Dal Bukhara, Veg Pulao, 2 Laccha Paratha, Raita, Rasgulla & Roasted Papad",
  },
  {
    id: 13,
    name: "Chole Bhature Special Combo",
    image: "./combo.png",
    rating: 4.7,
    reviews: 89,
    category: "Combo",
    type: "Veg",
    mealType: "Breakfast",
    price: 119,
    originalPrice: 140,
    badge: "Special",
    hasOffer: true,
    isPopular: true,
    description: "2 fluffy Bhature, Pindi style spicy Chole, Pickled carrots, Green chilies & mint chutney",
  },
  {
    id: 14,
    name: "High Protein Sprout Bowl",
    image: "./protien.png",
    rating: 4.8,
    reviews: 43,
    category: "Healthy",
    type: "Veg",
    mealType: "Breakfast",
    price: 99,
    originalPrice: 120,
    badge: "Healthy",
    hasOffer: false,
    isPopular: false,
    description: "Sprouted Moong & Kala Chana with chopped veggies, paneer cubes, roasted seeds & lemon dressing",
  },
  {
    id: 15,
    name: "Special Shahi Paneer Thali",
    image: "./special.jpg",
    rating: 4.9,
    reviews: 130,
    category: "Special",
    type: "Veg",
    mealType: "Dinner",
    price: 169,
    originalPrice: 199,
    badge: "Special",
    hasOffer: true,
    isPopular: true,
    description: "Rich Mughlai Shahi Paneer, Dal Makhani, Veg Biryani, 4 Butter Rotis & Gulab Jamun",
  },
];

// Get All Tiffins
router.get("/", async (req, res) => {
  try {
    const { category, type, search } = req.query;
    let query = {};

    if (category && category !== "All") {
      query.category = new RegExp(category, "i");
    }
    if (type && type !== "All") {
      query.type = type;
    }
    if (search) {
      query.name = new RegExp(search, "i");
    }

    let tiffins = await Tiffin.find(query);

    if (tiffins.length === 0 && Object.keys(query).length === 0) {
      await Tiffin.insertMany(initialTiffins);
      tiffins = await Tiffin.find({});
    }

    res.json({ success: true, count: tiffins.length, data: tiffins });
  } catch (error) {
    let fallback = [...initialTiffins];
    const { category, type, search } = req.query;
    if (category && category !== "All") {
      fallback = fallback.filter((t) => t.category.toLowerCase() === category.toLowerCase());
    }
    if (type && type !== "All") {
      fallback = fallback.filter((t) => t.type.toLowerCase() === type.toLowerCase());
    }
    if (search) {
      fallback = fallback.filter((t) => t.name.toLowerCase().includes(search.toLowerCase()));
    }
    res.json({ success: true, count: fallback.length, data: fallback, offlineMode: true });
  }
});

// Seed/Reset database endpoint
router.post("/seed", async (req, res) => {
  try {
    await Tiffin.deleteMany({});
    const inserted = await Tiffin.insertMany(initialTiffins);
    res.json({ success: true, message: `Seeded ${inserted.length} items successfully` });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
