import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";

import FooterEduMatrix from "./components/FooterEduMatrix";
import Navbar from "./components/Navbar";
import About from "./pages/about/About";
import ContactUs from "./pages/contact/ContactUs";
import OurProgram from "./pages/program/OurProgram";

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
      <FooterEduMatrix />
    </>
  );
}

export default App;
