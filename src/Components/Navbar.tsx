import { NavLink, useLocation } from "react-router-dom";
import "./Navbar.css";
import { useEffect, useState } from "react";

const Navbar = () => {
  const storageKey = "user";
  const userDataString = localStorage.getItem(storageKey);
  const userData = userDataString ? JSON.parse(userDataString) : null;

  const handleLogout = () => {
    localStorage.removeItem(storageKey);
    window.location.href = "/login";
  };

  const location = useLocation();
  const locate = location.pathname;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const isLightPage = locate === "/todos" || locate === "/profile";
  const isSignupPage = locate === "/signup";

  let navBg = "bg-transparent";
  let textColor = "text-white hover:text-white/70";

  if (isSignupPage) {
    // if (isMobile) {
    //   if (isScrolled) {
    //     navBg = "bg-black";
    //     textColor = "text-white hover:text-white/70";
    //   } else {
    //     navBg = "bg-transparent";
    //     textColor = "text-[#050810] hover:text-[#050810]/70";
    //   }
    // } else {
    //   navBg = "bg-transparent";
    //   textColor = "text-white hover:text-white/70";
    // }

    if(isMobile){
      navBg = "bg-white";
       textColor = "text-[#050810] hover:text-[#050810]/70";
    }else {
       navBg = "bg-transparent";
       textColor = "text-white hover:text-white/70";
     }
  } else if (isLightPage) {
    navBg = "bg-white";
    textColor = "text-[#050810] hover:text-[#050810]/70";
  } else {
    if (isScrolled) {
      navBg = "bg-black";
      textColor = "text-white hover:text-white/70";
    } else {
      navBg = "bg-transparent";
      textColor = "text-white hover:text-white/70";
    }
  }

  return (
    <nav
      className={`w-full h-[70px] mb-20 ${navBg} ${textColor} z-2000 top-0 fixed left-0 transition-all duration-300`}
    >
      <ul className="flex justify-center items-center gap-10 h-full text-lg font-semibold">
        <li className={`${textColor} transition-all duration-300 cursor-pointer`}>
          <NavLink className="transition-all duration-300 cursor-pointer" to="/">
            Home
          </NavLink>
        </li>

        <li className={`${textColor} transition-all duration-300 cursor-pointer`}>
          <NavLink className="transition-all duration-300 cursor-pointer" to="/todos">
            My TODOs
          </NavLink>
        </li>

        {userData?.jwt && (
          <li className={`${textColor} transition-all duration-300 cursor-pointer`}>
            <NavLink className="transition-all duration-300 cursor-pointer" to="/profile">
              Profile
            </NavLink>
          </li>
        )}

        {!userData?.jwt ? (
          <li className={`${textColor} transition-all duration-300 cursor-pointer`}>
            <NavLink className="transition-all duration-300 cursor-pointer" to="/login">
              Login
            </NavLink>
          </li>
        ) : (
          <li className={`${textColor} transition-all duration-300 cursor-pointer`}>
            <button
              onClick={handleLogout}
              className={`${textColor} transition-all duration-300 cursor-pointer bg-transparent border-none text-lg font-semibold`}
            >
              Logout
            </button>
          </li>
        )}

        {!userData?.jwt && (
          <li className={`${textColor} transition-all duration-300 cursor-pointer`}>
            <NavLink className={`${textColor} transition-all duration-300 cursor-pointer`} to="/signup">
              Sign up
            </NavLink>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;