/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { navLinks } from "./NavLink";
import { Link, useLocation } from "react-router-dom";
import { HiBars3BottomRight } from "react-icons/hi2";

const Nav = ({ openNav }) => {
  const [navBg, setNavBg] = useState(false);
  const [visible, setVisible] = useState(true);
  const location = useLocation();

  useEffect(() => {
    let timeout = null;
    let lastScrollY = window.pageYOffset;

    const handleScroll = () => {
      const currentScrollY = window.pageYOffset;

      if (currentScrollY > 50) {
        setNavBg("bg-[#002b63] shadow-md");
      } else {
        setNavBg("");
      }

      if (currentScrollY > lastScrollY) {
        setVisible(false);
      } else {
        setVisible(true);
      }

      lastScrollY = currentScrollY;

      if (timeout) {
        clearTimeout(timeout);
      }

      timeout = setTimeout(() => {
        setVisible(true);
      }, 800);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      if (timeout) {
        clearTimeout(timeout);
      }
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={` fixed top-4 z-[10000] w-full transition-opacity duration-500 px-1 ${
        visible ? "opacity-100" : "opacity-0"
      }`}>
      <div className={`rounded-full max-w-[1240px] mx-auto ${navBg}`}>
        <div className="flex justify-between items-center h-20 px-3 text-white">
          {/* logo */}
          <Link to="/">
            <img
              src="/images/logo.png"
              alt="Pusat bimbingan belajar dan les privat berkualitas dengan tutor terbaik untuk jenjang pendidikan TK hingga SMA"
              className="w-[107px] h-[40px]"
              width="214"
              height="80"
              loading="eager"
            />
          </Link>
          {/* nav links */}
          <div className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.to;

              return (
                <Link key={link.id} to={link.to}>
                  <p
                    className={`nav_link ${
                      isActive
                        ? "text-[#FAAE17] font-bold"
                        : "hover:text-[#FAAE17]"
                    } font-desc font-normal text-[15px] cursor-pointer duration-300`}>
                    {link.label}
                  </p>
                </Link>
              );
            })}
          </div>
          {/* burger menu */}
          <HiBars3BottomRight
            onClick={openNav}
            className="w-8 h-8 cursor-pointer text-white lg:hidden"
          />
        </div>
      </div>
    </div>
  );
};

export default Nav;
