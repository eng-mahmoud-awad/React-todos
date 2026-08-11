import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar";
// import Landing from "../Components/Landing";
import "../Components/Landing.css";

const RootLayout = () => {
  return (
    <div className="root-layout">
      <div className="container ">
      <Navbar />
      {/* <Landing /> */}
        <div className="min-h-screen min-w-screen  flex  justify-center items-center  bg-[#050810] text-white/95  text-2xl font-bold ">
        <Outlet  />
        <div className="hero-grid overflow-hidden relative">
        <div className="glow-1"></div>
      <div className="glow-2"></div>
      <div className="glow-3"></div>
      </div>
        
        </div>
      </div>
    </div>
  );
};

export default RootLayout;
