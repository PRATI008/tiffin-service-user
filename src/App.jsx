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
import Toast from "./component/Toast";
import AuthModal from "./component/AuthModal";
import ChatSupport from "./component/ChatSupport";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <CartProvider>
      <Toast />
      <AuthModal />
      <ChatSupport />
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
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </CartProvider>
  );
}

export default App;