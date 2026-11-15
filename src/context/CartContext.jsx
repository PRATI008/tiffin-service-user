import React, { createContext, useContext, useState, useEffect } from "react";
import { authAPI, tiffinAPI, orderAPI } from "../services/api";

const CartContext = createContext();

const INITIAL_PROFILE = {
  isLoggedIn: true,
  name: "Gourav Sharma",
  phone: "+91 98765 43210",
  email: "gourav.sharma@example.com",
  dietPreference: "Pure Veg",
  walletBalance: 150,
  referralCode: "SHRIPRA100",
  activeSubscription: {
    planName: "Monthly Executive Lunch Plan",
    status: "Active",
    mealsLeft: 18,
    renewalDate: "15 Nov 2026",
    deliverSlot: "12:30 PM - 01:15 PM",
  },
  addresses: [
    {
      id: "addr-1",
      tag: "Home",
      address: "Flat 402, Sunshine Residency, Ring Road, Indore",
      isDefault: true,
    },
    {
      id: "addr-2",
      tag: "Office",
      address: "Tower B, 3rd Floor, Tech Park, Vijay Nagar, Indore",
      isDefault: false,
    },
  ],
};

const INITIAL_ORDERS = [
  {
    id: "SP1024",
    date: "Today, 12:30 PM",
    tab: "ongoing",
    status: "Out for Delivery",
    eta: "Arriving in 15 mins",
    transactionId: "TXN_77492193",
    deliveryPartner: {
      name: "Ramesh Singh",
      rating: 4.9,
      phone: "+91 98260 11223",
      vehicle: "MP 09 CZ 4821",
    },
    deliveryOtp: "4821",
    progressStep: 2,
    items: [
      {
        id: 1,
        name: "Paneer Deluxe Tiffin",
        price: 149,
        quantity: 1,
        image: "./veg-minithali.png",
      },
    ],
    itemsSummary: "Paneer Butter Masala • Dal Makhani • 4 Roti • Jeera Rice • Salad",
    totalAmount: 149,
    deliveryAddress: "Flat 402, Sunshine Residency, Ring Road, Indore",
    paymentMethod: "UPI (Google Pay)",
  },
  {
    id: "SP1023",
    date: "Tomorrow, 01:00 PM",
    tab: "upcoming",
    status: "Scheduled",
    eta: "Tomorrow Lunch",
    transactionId: "TXN_68392011",
    deliveryPartner: {
      name: "Assigned Soon",
      rating: 5.0,
      phone: "",
      vehicle: "Delivery Scooter",
    },
    deliveryOtp: "3190",
    progressStep: 0,
    items: [
      {
        id: 4,
        name: "Special Veg Thali",
        price: 110,
        quantity: 2,
        image: "./veg-thali.jpg",
      },
    ],
    itemsSummary: "2x Special Veg Thali • Seasonal Sabzi • Dal • Phulkas • Rice",
    totalAmount: 220,
    deliveryAddress: "Tower B, 3rd Floor, Tech Park, Vijay Nagar, Indore",
    paymentMethod: "Monthly Plan Deduction",
  },
  {
    id: "SP1019",
    date: "28 Oct 2026, 08:30 PM",
    tab: "past",
    status: "Delivered",
    eta: "Delivered on time",
    transactionId: "TXN_55481920",
    deliveryPartner: {
      name: "Vikas Verma",
      rating: 4.8,
      phone: "+91 98260 55443",
      vehicle: "MP 09 BD 1044",
    },
    deliveryOtp: "8821",
    ratingGiven: 5,
    reviewGiven: "Bahut badhiya taste aur packaging bilkul clean thi!",
    progressStep: 3,
    items: [
      {
        id: 2,
        name: "Rajma Rice Combo",
        price: 100,
        quantity: 1,
        image: "./rajma-chawal1.jpg",
      },
      {
        id: 8,
        name: "Indori Poha Breakfast",
        price: 69,
        quantity: 1,
        image: "./poha.jpg",
      },
    ],
    itemsSummary: "Rajma Rice Combo + Indori Poha Breakfast",
    totalAmount: 169,
    deliveryAddress: "Flat 402, Sunshine Residency, Ring Road, Indore",
    paymentMethod: "Cash on Delivery",
  },
];

export const CartProvider = ({ children }) => {
  // 1. Cart State
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("shripra_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // 2. Orders State
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem("shripra_orders");
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  // 3. User Profile State (Includes Auth State)
  const [userProfile, setUserProfile] = useState(() => {
    try {
      const saved = localStorage.getItem("shripra_profile");
      return saved ? JSON.parse(saved) : INITIAL_PROFILE;
    } catch {
      return INITIAL_PROFILE;
    }
  });

  // 4. Favorites State (Wishlist)
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("shripra_favorites");
      return saved ? JSON.parse(saved) : [1, 4, 12];
    } catch {
      return [1, 4, 12];
    }
  });

  // 5. Selected Delivery Location
  const [selectedLocation, setSelectedLocation] = useState(() => {
    try {
      const saved = localStorage.getItem("shripra_location");
      return saved || "Detecting location...";
    } catch {
      return "Vijay Nagar, Indore";
    }
  });

  const [isFetchingLocation, setIsFetchingLocation] = useState(false);

  // 6. Toast Notification State
  const [toast, setToast] = useState({ visible: false, message: "", type: "info" });

  // 7. Auth Modal State
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // 8. Backend online status
  const [isBackendOnline, setIsBackendOnline] = useState(false);

  const showToast = (message, type = "info") => {
    setToast({ visible: true, message, type });
    setTimeout(() => {
      setToast({ visible: false, message: "", type: "info" });
    }, 2800);
  };

  // GPS Auto Fetch Location Function
  const autoFetchLocation = async () => {
    setIsFetchingLocation(true);

    if (!navigator.geolocation) {
      const fallbackLoc = "Vijay Nagar, Indore";
      setSelectedLocation(fallbackLoc);
      setIsFetchingLocation(false);
      showToast("GPS not supported, set to Vijay Nagar", "info");
      return fallbackLoc;
    }

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            // Reverse geocode via OpenStreetMap Nominatim (Free, no API key needed)
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`
            );
            const data = await res.json();

            let area =
              data.address?.suburb ||
              data.address?.neighbourhood ||
              data.address?.residential ||
              data.address?.road ||
              data.address?.city_district ||
              "Indore Area";

            let city = data.address?.city || data.address?.town || data.address?.state_district || "Indore";
            const fullAddress = `${area}, ${city}`;

            setSelectedLocation(fullAddress);
            setIsFetchingLocation(false);
            showToast(`Location detected: ${fullAddress} 📍`, "success");
            resolve(fullAddress);
          } catch (err) {
            const indoreLoc = "Vijay Nagar, Indore";
            setSelectedLocation(indoreLoc);
            setIsFetchingLocation(false);
            showToast(`Location set to ${indoreLoc} 📍`, "info");
            resolve(indoreLoc);
          }
        },
        (error) => {
          // If user denies permission or timeout
          const defaultLoc = "Vijay Nagar, Indore";
          setSelectedLocation(defaultLoc);
          setIsFetchingLocation(false);
          showToast(`Default location set to ${defaultLoc} 📍`, "info");
          resolve(defaultLoc);
        },
        { enableHighAccuracy: true, timeout: 6000 }
      );
    });
  };

  // Run auto-fetch on initial mount if not already stored
  useEffect(() => {
    const saved = localStorage.getItem("shripra_location");
    if (!saved || saved === "Detecting location...") {
      autoFetchLocation();
    }
  }, []);

  // Check Backend health on load
  useEffect(() => {
    fetch("http://localhost:5000/api/health")
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "online") {
          setIsBackendOnline(true);
        }
      })
      .catch(() => {
        setIsBackendOnline(false);
      });
  }, []);

  // Sync with Backend if available
  useEffect(() => {
    if (isBackendOnline && userProfile?.phone) {
      orderAPI
        .getAll(userProfile.phone)
        .then((res) => {
          if (res.data?.data && res.data.data.length > 0) {
            setOrders(res.data.data);
          }
        })
        .catch(() => {});
    }
  }, [isBackendOnline, userProfile?.phone]);

  // LocalStorage Sync
  useEffect(() => {
    localStorage.setItem("shripra_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("shripra_orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("shripra_profile", JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem("shripra_favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("shripra_location", selectedLocation);
  }, [selectedLocation]);

  // Auth Operations
  const loginUser = async (userData) => {
    try {
      if (isBackendOnline) {
        await authAPI.verifyOtp({
          phone: userData.phone,
          otp: "1234",
          name: userData.name,
        });
      }
    } catch (e) {
      console.log("Backend offline fallback:", e.message);
    }

    setUserProfile((prev) => ({
      ...prev,
      ...userData,
      isLoggedIn: true,
    }));
    setAuthModalOpen(false);
    showToast(`Welcome back, ${userData.name || "Customer"}! 🎉`, "success");
  };

  const logoutUser = () => {
    setUserProfile((prev) => ({
      ...prev,
      isLoggedIn: false,
    }));
    showToast("Logged out successfully", "info");
  };

  // Favorites Operations
  const toggleFavorite = (productId) => {
    setFavorites((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast("Removed from favorites", "info");
        return prev.filter((id) => id !== productId);
      } else {
        showToast("Added to favorites ❤️", "success");
        return [...prev, productId];
      }
    });
  };

  const isFavorite = (productId) => favorites.includes(productId);

  // Cart Operations
  const addToCart = (product, customizations = null) => {
    setCart((prevCart) => {
      const cartItemId = customizations ? `${product.id}-${JSON.stringify(customizations)}` : `${product.id}`;
      const existing = prevCart.find((item) => (item.cartItemId || `${item.id}`) === cartItemId);

      if (existing) {
        showToast(`Increased quantity of ${product.name}`, "info");
        return prevCart.map((item) =>
          (item.cartItemId || `${item.id}`) === cartItemId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      showToast(`Added ${product.name} to cart! 🍱`, "success");
      return [
        ...prevCart,
        {
          id: product.id,
          cartItemId,
          name: product.name,
          price: product.price,
          image: product.image,
          category: product.category,
          type: product.type,
          quantity: 1,
          customizations: customizations || null,
        },
      ];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === productId);
      if (!existing) return prevCart;
      if (existing.quantity <= 1) {
        showToast(`Removed ${existing.name} from cart`, "info");
        return prevCart.filter((item) => item.id !== productId);
      }
      return prevCart.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
    });
  };

  const deleteFromCart = (productId) => {
    const item = cart.find((i) => i.id === productId);
    if (item) {
      showToast(`Deleted ${item.name}`, "info");
    }
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
    showToast("Cart cleared", "info");
  };

  const getItemQuantity = (productId) => {
    return cart
      .filter((i) => i.id === productId)
      .reduce((sum, i) => sum + i.quantity, 0);
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Orders Operations with Backend Integration
  const placeOrder = async ({ deliveryAddress, paymentMethod, transactionId, discount = 0, deliveryFee = 0, walletUsed = 0, scheduledSlot = null }) => {
    if (cart.length === 0) return null;

    const newOrderId = `SP${Math.floor(1000 + Math.random() * 9000)}`;
    const itemsSummary = cart.map((i) => `${i.quantity}x ${i.name}`).join(" • ");
    const finalAmount = Math.max(0, cartSubtotal + deliveryFee - discount - walletUsed + Math.round(cartSubtotal * 0.05));

    if (walletUsed > 0) {
      setUserProfile((prev) => ({
        ...prev,
        walletBalance: Math.max(0, prev.walletBalance - walletUsed),
      }));
    }

    const orderPayload = {
      orderId: newOrderId,
      date: scheduledSlot ? `Scheduled: ${scheduledSlot}` : "Just now",
      tab: scheduledSlot && scheduledSlot.includes("Tomorrow") ? "upcoming" : "ongoing",
      status: scheduledSlot ? "Scheduled" : "Confirmed",
      eta: scheduledSlot ? scheduledSlot : "Arriving in 35-45 mins",
      progressStep: 0,
      transactionId: transactionId || `TXN_${Math.floor(10000000 + Math.random() * 90000000)}`,
      deliveryPartner: {
        name: "Suresh Patidar",
        rating: 4.9,
        phone: "+91 97550 43219",
        vehicle: "MP 09 ET 7721",
      },
      deliveryOtp: `${Math.floor(1000 + Math.random() * 9000)}`,
      items: [...cart],
      itemsSummary,
      totalAmount: finalAmount,
      deliveryAddress: deliveryAddress || userProfile.addresses[0]?.address || "Home Address",
      paymentMethod: paymentMethod || "UPI (Google Pay)",
      customerPhone: userProfile.phone,
      customerName: userProfile.name,
    };

    try {
      if (isBackendOnline) {
        await orderAPI.create(orderPayload);
      }
    } catch (err) {
      console.log("Order saved locally (Backend fallback):", err.message);
    }

    const newOrder = {
      ...orderPayload,
      id: newOrderId,
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    showToast("Order Placed Successfully! 🎉", "success");
    return newOrder;
  };

  const cancelOrder = async (orderId) => {
    try {
      if (isBackendOnline) {
        await orderAPI.cancel(orderId);
      }
    } catch (err) {
      console.log("Order cancelled locally");
    }

    setOrders((prev) =>
      prev.map((order) =>
        (order.id === orderId || order.orderId === orderId)
          ? {
              ...order,
              tab: "past",
              status: "Cancelled",
              eta: "Order cancelled",
              progressStep: -1,
            }
          : order
      )
    );
    showToast("Order was cancelled", "info");
  };

  const reorder = (order) => {
    order.items.forEach((item) => {
      for (let i = 0; i < item.quantity; i++) {
        addToCart(item);
      }
    });
    showToast("Items added back to cart! 🛒", "success");
  };

  const rateOrder = async (orderId, rating, feedback) => {
    try {
      if (isBackendOnline) {
        await orderAPI.rate(orderId, rating, feedback);
      }
    } catch (err) {
      console.log("Rating saved locally");
    }

    setOrders((prev) =>
      prev.map((order) =>
        (order.id === orderId || order.orderId === orderId)
          ? {
              ...order,
              ratingGiven: rating,
              reviewGiven: feedback,
            }
          : order
      )
    );
    showToast("Thank you for your rating! ⭐", "success");
  };

  // Subscription Plan Creator
  const createSubscription = ({ planName, duration, mealType, slot, price, address }) => {
    const newOrderId = `SUB${Math.floor(1000 + Math.random() * 9000)}`;
    const newSubOrder = {
      id: newOrderId,
      date: `Starts Tomorrow, ${slot}`,
      tab: "upcoming",
      status: "Active Subscription",
      eta: `${duration} plan starting tomorrow`,
      progressStep: 0,
      transactionId: `SUB_TXN_${Math.floor(10000000 + Math.random() * 90000000)}`,
      deliveryPartner: {
        name: "Dedicated Tiffin Rider",
        rating: 5.0,
        phone: "+91 98765 43210",
        vehicle: "SHRIPRA Delivery Van",
      },
      deliveryOtp: "SUB1",
      items: [
        {
          id: 999,
          name: `${planName} (${mealType})`,
          price: price,
          quantity: 1,
          image: "./veg-thali.jpg",
        },
      ],
      itemsSummary: `${duration} Plan • ${mealType} • Daily slot: ${slot}`,
      totalAmount: price,
      deliveryAddress: address || userProfile.addresses[0]?.address,
      paymentMethod: "Subscription Prepaid (Online)",
    };

    setOrders((prev) => [newSubOrder, ...prev]);
    updateUserProfileSilent({
      activeSubscription: {
        planName: `${planName} (${duration})`,
        status: "Active",
        mealsLeft: duration.includes("30") ? 30 : duration.includes("15") ? 15 : 7,
        renewalDate: "Next Month",
        deliverSlot: slot,
      },
    });

    showToast("Meal Subscription Activated! 📅", "success");
    return newSubOrder;
  };

  const updateUserProfileSilent = (updatedFields) => {
    setUserProfile((prev) => ({
      ...prev,
      ...updatedFields,
    }));
  };

  const updateUserProfile = async (updatedFields) => {
    try {
      if (isBackendOnline && userProfile?.phone) {
        await authAPI.updateProfile(userProfile.phone, updatedFields);
      }
    } catch (e) {
      console.log("Profile updated locally");
    }

    setUserProfile((prev) => ({
      ...prev,
      ...updatedFields,
    }));
    showToast("Profile details updated", "success");
  };

  const addAddress = async (newAddress) => {
    try {
      if (isBackendOnline && userProfile?.phone) {
        await authAPI.addAddress(userProfile.phone, newAddress);
      }
    } catch (e) {
      console.log("Address updated locally");
    }

    setUserProfile((prev) => ({
      ...prev,
      addresses: [
        ...prev.addresses,
        { ...newAddress, id: `addr-${Date.now()}` },
      ],
    }));
    showToast("New address added successfully", "success");
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        deleteFromCart,
        clearCart,
        getItemQuantity,
        cartCount,
        cartSubtotal,
        orders,
        placeOrder,
        cancelOrder,
        reorder,
        rateOrder,
        createSubscription,
        favorites,
        toggleFavorite,
        isFavorite,
        selectedLocation,
        setSelectedLocation,
        userProfile,
        updateUserProfile,
        addAddress,
        toast,
        showToast,
        authModalOpen,
        setAuthModalOpen,
        loginUser,
        logoutUser,
        isBackendOnline,
        autoFetchLocation,
        isFetchingLocation,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
