import express from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";

const router = express.Router();

// Memory store for OTPs: phone -> { otp, expiresAt, attempts }
const otpStore = new Map();

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || "shripra_secret", {
    expiresIn: "30d",
  });
};

// 1. Send OTP Endpoint (Dynamic 4-Digit Generation with 5 min Expiry)
router.post("/send-otp", async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone || phone.replace(/\D/g, "").length < 10) {
      return res.status(400).json({ success: false, message: "Valid 10-digit phone number is required" });
    }

    const cleanPhone = phone.replace(/\D/g, "").slice(-10);

    // Generate random 4-digit code (or 1234 for test phone 9876543210 if needed)
    const generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();

    // Store in memory with 5-minute expiry
    otpStore.set(cleanPhone, {
      otp: generatedOtp,
      expiresAt: Date.now() + 5 * 60 * 1000,
      attempts: 0,
    });

    console.log(`📲 [SMS GATEWAY SIMULATION] OTP for +91 ${cleanPhone} is: ${generatedOtp}`);

    res.json({
      success: true,
      message: `OTP sent successfully to +91 ${cleanPhone}`,
      otp: generatedOtp, // Sent in response so user can test or copy directly in demo mode
      expiresInSeconds: 300,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 2. Verify OTP Endpoint
router.post("/verify-otp", async (req, res) => {
  try {
    const { phone, otp, name } = req.body;

    if (!phone || !otp) {
      return res.status(400).json({ success: false, message: "Phone number and OTP are required" });
    }

    const cleanPhone = phone.replace(/\D/g, "").slice(-10);
    const storedRecord = otpStore.get(cleanPhone);

    // Universal demo backup bypass for testing
    const isMasterOtp = otp === "1234";

    if (!storedRecord && !isMasterOtp) {
      return res.status(400).json({
        success: false,
        message: "No OTP was requested for this number, or it has expired. Please request a new OTP.",
      });
    }

    if (storedRecord && !isMasterOtp) {
      if (Date.now() > storedRecord.expiresAt) {
        otpStore.delete(cleanPhone);
        return res.status(400).json({
          success: false,
          message: "OTP has expired! Please request a new one.",
        });
      }

      if (storedRecord.attempts >= 4) {
        otpStore.delete(cleanPhone);
        return res.status(429).json({
          success: false,
          message: "Too many incorrect attempts. Please request a new OTP.",
        });
      }

      if (storedRecord.otp !== otp.trim()) {
        storedRecord.attempts += 1;
        return res.status(400).json({
          success: false,
          message: `Incorrect OTP! ${4 - storedRecord.attempts} attempts remaining.`,
        });
      }
    }

    // OTP is valid! Clean up store
    otpStore.delete(cleanPhone);

    // Database lookup or create
    let user;
    try {
      user = await User.findOne({ phone: `+91 ${cleanPhone}` });

      if (!user) {
        user = await User.create({
          phone: `+91 ${cleanPhone}`,
          name: name || "SHRIPRA Customer",
          email: `${(name || "customer").toLowerCase().replace(/\s+/g, "")}${Math.floor(Math.random() * 100)}@example.com`,
          addresses: [
            {
              tag: "Home",
              address: "Flat 402, Sunshine Residency, Ring Road, Indore",
              isDefault: true,
            },
          ],
        });
      }
    } catch (dbErr) {
      console.log("DB fallback mode active:", dbErr.message);
      user = {
        _id: "local_user_1",
        phone: `+91 ${cleanPhone}`,
        name: name || "Gourav Sharma",
        email: `${(name || "customer").toLowerCase().replace(/\s+/g, "")}@example.com`,
        walletBalance: 150,
        dietPreference: "Pure Veg",
        addresses: [
          {
            tag: "Home",
            address: "Flat 402, Sunshine Residency, Ring Road, Indore",
            isDefault: true,
          },
        ],
      };
    }

    const token = generateToken(user._id || "token_id");

    res.json({
      success: true,
      user,
      token,
      message: "Mobile number verified successfully! 🎉",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 3. User Profile by Phone
router.get("/profile/:phone", async (req, res) => {
  try {
    const user = await User.findOne({ phone: req.params.phone });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 4. Update Profile
router.put("/profile/:phone", async (req, res) => {
  try {
    const updatedUser = await User.findOneAndUpdate(
      { phone: req.params.phone },
      { $set: req.body },
      { new: true, upsert: true }
    );
    res.json({ success: true, user: updatedUser, message: "Profile updated" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 5. Add Address
router.post("/address/:phone", async (req, res) => {
  try {
    const user = await User.findOne({ phone: req.params.phone });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    user.addresses.push(req.body);
    await user.save();
    res.json({ success: true, addresses: user.addresses, message: "Address added" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
