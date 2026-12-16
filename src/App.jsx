import { Routes, Route, Navigate } from "react-router-dom";
import Splash from "./pages/Splash/Splash";
import Home from "./pages/Home/Home";
import Tiffins from "./pages/Tiffins";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import Cart from "./pages/Cart";
import CustomTiffin from "./pages/CustomTiffin";
import WeeklyMenu from "./pages/WeeklyMenu";
import Notifications from "./pages/Notifications";
import Offers from "./pages/Offers";
import Referral from "./pages/Referral";
import SupplierDashboard from "./pages/SupplierDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import VendorSplash from "./pages/VendorSplash";
import VendorAuth from "./pages/VendorAuth";
import VendorProfile from "./pages/VendorProfile";
import VendorDashboard from "./pages/VendorDashboard";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Toast from "./component/Toast";
import ScrollToTop from "./component/ScrollToTop";
import AuthModal from "./component/AuthModal";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider>
      <ScrollToTop />
      <ToastContainer position="top-right" autoClose={2500} theme="light" />
      <Toast />
      <AuthModal />
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/home" element={<Home />} />
        <Route path="/tiffins" element={<Tiffins />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/custom-tiffin" element={<CustomTiffin />} />
        <Route path="/weekly-menu" element={<WeeklyMenu />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/referral" element={<Referral />} />
        <Route path="/supplier" element={<SupplierDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/vendor" element={<VendorSplash />} />
        <Route path="/vendor/login" element={<VendorAuth mode="login" />} />
        <Route path="/vendor/signup" element={<VendorAuth mode="signup" />} />
        <Route path="/vendor/profile" element={<VendorProfile />} />
        <Route path="/vendor/dashboard" element={<VendorDashboard />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </CartProvider>
  );
}

export default App;