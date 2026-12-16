# 🍱 SHRIPRA Tiffin Service - Full Stack

A modern homemade tiffin delivery web application for Indore with complete Frontend and Backend.

---

## 🏗️ Architecture Overview

- **Frontend:** React 19, Vite, React Router v7, React Icons, Context API
- **Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT, CORS, Dotenv
- **Port Setup:**
  - Frontend: `http://localhost:5173`
  - Backend: `http://localhost:5000`

---

## ⚡ How to Run

### Option 1: 1-Click Launch (Recommended)
Double click on **`start-all.bat`** in the project root folder.
This opens both the Backend server and Frontend Vite server in separate windows.

### Option 2: Manual Terminal Commands

#### 1. Backend:
```bash
cd backend
npm install
npm run dev
```

#### 2. Frontend:
```bash
npm install
npm run dev
```

---

## 📡 API Endpoints

### 🔐 Authentication (`/api/auth`)
- `POST /api/auth/send-otp` - Send login OTP (`1234`)
- `POST /api/auth/verify-otp` - Verify code & return JWT token
- `GET  /api/auth/profile/:phone` - Fetch user details & saved addresses
- `PUT  /api/auth/profile/:phone` - Update profile / preferences
- `POST /api/auth/address/:phone` - Add new delivery address

### 🍱 Tiffin Menu (`/api/tiffins`)
- `GET /api/tiffins` - Get all 15 tiffin meals with category, type & search filters
- `POST /api/tiffins/seed` - Reset & seed initial 15 tiffin dishes

### 📦 Orders (`/api/orders`)
- `GET  /api/orders?phone=...` - Fetch all orders for customer
- `POST /api/orders` - Place new order with transaction ID and live tracking
- `PUT  /api/orders/:orderId/cancel` - Cancel active order
- `PUT  /api/orders/:orderId/rate` - Rate meal with feedback & stars

---

## 🛡️ Hybrid Fallback System
The frontend seamlessly works in **Online + Offline Hybrid Mode**:
- When Backend is active, data syncs directly with MongoDB.
- If MongoDB or Node server is not started, frontend automatically falls back to local data gracefully without crashing!
"# tiffin-service" 
"# tiffin-service" 
"# tiffin-service-user" 
