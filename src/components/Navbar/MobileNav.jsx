/* eslint-disable react/prop-types */
import { CgClose } from "react-icons/cg";
import { navLinks } from "./NavLink";
import { Link } from "react-router-dom";

const MobileNav = ({ closeNav, showNav }) => {
  const navOpen = showNav ? "translate-x-0" : "translate-x-[-100%]";

  return (
    <div>
      <div
        className={`fixed ${navOpen} top-0 transform transition-all duration-500 z-[10000] left-0 right-0 bottom-0 bg-black opacity-70 w-auto h-[100vh]`}
        onClick={closeNav}></div>
      <div
        className={`text-white ${navOpen} fixed flex flex-col h-full transform transition-all duration-500 delay-300 w-[80%] sm:w-[60%] bg-[#002b63] space-y-9 z-[10006]`}>
        {/* Header with logo and close button */}
        <div className="flex items-center justify-between px-2 py-4">
          {/* Logo */}
          <Link to="/">
            <img
              src="/images/logo.png"
              alt="Pusat bimbingan belajar dan les privat berkualitas dengan tutor terbaik untuk jenjang pendidikan TK hingga SMA"
              className="w-[90px] h-[30px] sm:w-[107px] sm:h-[40px]"
              width="214"
              height="80"
              loading="lazy"
            />
          </Link>
          {/* Close button */}
          <CgClose
            onClick={closeNav}
            className="sm:w-8 w-6 h-6 text-white cursor-pointer"
          />
        </div>

        {/* navlinks */}
        <div className="flex flex-col space-y-9">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              to={link.to}
              onClick={closeNav} // Add this line to close the menu when a link is clicked
            >
              <p className="nav_link text-[20px] ml-12 border-b-[1.5px] pb-2 border-white sm:text-[30px]">
                {link.label}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MobileNav;
