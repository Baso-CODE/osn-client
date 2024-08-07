import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";

import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import About from "./pages/about/About";
import OurProgram from "./pages/program/OurProgram";
import ContactUs from "./pages/contact/ContactUs";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/program" element={<OurProgram />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
