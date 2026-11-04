import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Splash.css";
import logo from "../../assets/logo/loogo.png";

function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/home");
    }, 4000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="splash">
      <div className="logo-box">
        <img src={logo} alt="SHRIPRA Logo" className="logo" />

        <h1 className="title">SHRIPRA</h1>
        <h3>Tiffin Service Portal</h3>

        <p>Fresh • Healthy • Homemade</p>

        <div className="loader"></div>
      </div>
    </div>
  );
}

export default Splash;