import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const authAPI = {
  sendOtp: (phone) => api.post("/auth/send-otp", { phone }),
  verifyOtp: (data) => api.post("/auth/verify-otp", data),
  getProfile: (phone) => api.get(`/auth/profile/${phone}`),
  updateProfile: (phone, data) => api.put(`/auth/profile/${phone}`, data),
  addAddress: (phone, address) => api.post(`/auth/address/${phone}`, address),
};

export const tiffinAPI = {
  getAll: (params) => api.get("/tiffins", { params }),
  getById: (id) => api.get(`/tiffins/${id}`),
};

export const orderAPI = {
  getAll: (phone) => api.get("/orders", { params: { phone } }),
  create: (orderData) => api.post("/orders", orderData),
  cancel: (orderId) => api.put(`/orders/${orderId}/cancel`),
  rate: (orderId, rating, feedback) => api.put(`/orders/${orderId}/rate`, { rating, feedback }),
};

export default api;

