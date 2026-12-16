import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "https://tiffin-service-backend-muxb.onrender.com/api";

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

export const supplierAPI = {
  signup: (data) => api.post("/supplier/signup", data),
  login: (data) => api.post("/supplier/login", data),
  getProfile: (id) => api.get(`/supplier/profile/${id}`),
  updateProfile: (id, data) => api.put(`/supplier/profile/${id}`, data),
  getDashboard: () => api.get("/supplier/dashboard"),
  getOrders: (status) => api.get("/supplier/orders", { params: { status } }),
  updateOrderStatus: (orderId, status) => api.put(`/supplier/orders/${orderId}/status`, { status }),
  getTiffins: () => api.get("/supplier/tiffins"),
  createTiffin: (data) => api.post("/supplier/tiffins", data),
  updateTiffin: (id, data) => api.put(`/supplier/tiffins/${id}`, data),
  deleteTiffin: (id) => api.delete(`/supplier/tiffins/${id}`),
};

export const adminAPI = {
  getOverview: () => api.get("/admin/overview"),
  getUsers: () => api.get("/admin/users"),
  updateUserRole: (id, role) => api.put(`/admin/users/${id}/role`, { role }),
  getSuppliers: () => api.get("/admin/suppliers"),
  addSupplier: (data) => api.post("/admin/suppliers", data),
  updateSupplierStatus: (id, data) => api.put(`/admin/suppliers/${id}/status`, data),
  getOrders: () => api.get("/admin/orders"),
};

export default api;

