import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";

const Navbar = () => {
  const [nav, setNav] = useState(false);
  const [bgColor, setBgColor] = useState("bg-[#04397D]");

  const [visible, setVisible] = useState(true);

  const handleNav = () => {
    setNav(!nav);
  };

  const navItems = [
    { id: 1, text: "Home", to: "/" },
    { id: 2, text: "About Us", to: "/about" },
    { id: 3, text: "Our Program", to: "/program" },
    { id: 4, text: "Contact Us", to: "/contact" },
  ];

  useEffect(() => {
    let timeout = null;
    let lastScrollY = window.pageYOffset;

    const handleScroll = () => {
      const currentScrollY = window.pageYOffset;

      if (currentScrollY > 50) {
        setBgColor("bg-[#002b63] shadow-md");
      } else {
        setBgColor("bg-[#04397D]");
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
      }, 600);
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
      className={`fixed top-2 left-0 w-full z-20 transition-opacity duration-500  ${
        visible ? "opacity-100" : "opacity-0"
      }`}>
      <div className={`rounded-full  max-w-[1240px] mx-auto ${bgColor}`}>
        <div className="flex justify-between items-center h-20 mx-auto px-4 text-white">
          <img
            src="/images/logo.png"
            alt="Logo"
            className="w-[107px] h-[40px]"
          />
          <ul className="hidden md:flex">
            {navItems.map((item) => (
              <Link key={item.id} to={item.to}>
                <li className="p-4 hover:text-[#FAAE17] font-desc font-normal text-[15px] cursor-pointer duration-300">
                  {item.text}
                </li>
              </Link>
            ))}
          </ul>
          <div onClick={handleNav} className="block md:hidden cursor-pointer">
            {nav ? <AiOutlineClose size={20} /> : <AiOutlineMenu size={20} />}
          </div>
          <ul
            className={
              nav
                ? "fixed md:hidden left-0 top-0 w-[60%] h-full border-r border-r-[#133B79] bg-[#04397D] ease-in-out duration-500"
                : "ease-in-out w-[60%] duration-500 fixed top-0 bottom-0 left-[-100%]"
            }>
            <img
              src="/images/logo.png"
              alt="Logo"
              className="w-[107px] h-[40px] m-4"
            />
            {navItems.map((item) => (
              <Link key={item.id} to={item.to}>
                <li className="p-4 border-b rounded-xl font-desc font-normal text-[14px] hover:bg-[#FAAE17] duration-300 cursor-pointer border-gray-600">
                  {item.text}
                </li>
              </Link>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
