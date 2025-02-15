import { useState } from "react";
import MobileNav from "./MobileNav";
import Nav from "./Nav";

const ResponsiveNav = () => {
  const [showNav, setShowNavNav] = useState(false);

  const showNavHandler = () => setShowNavNav(true);
  const hideNavHandler = () => setShowNavNav(false);
  return (
    <>
      <Nav openNav={showNavHandler} />
      <MobileNav showNav={showNav} closeNav={hideNavHandler} />
    </>
  );
};

export default ResponsiveNav;
