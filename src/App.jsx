import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import ReactGA from "react-ga";
import { Route, Routes, useLocation } from "react-router-dom";
import Floatingcta from "./components/FloatingCTA";
import FooterEduMatrix from "./components/FooterEduMatrix";

import BottomNavigationBarOSN from "./components/Navbar/BottomNavigationBarOSN";
import { navLinks } from "./components/Navbar/NavLink";
import ResponsiveNav from "./components/Navbar/ResponsiveNav";
import ScrollToTopButton from "./components/ScrollToTopButton";
import { fetchContactCs } from "./lib/features/contactCsSlice";
import { useAppDispatch } from "./lib/hooks";
import About from "./pages/about/About";
import ScrollToTop from "./pages/about/components/ScrollToTop";
import BimbelKabupaten from "./pages/bimbel-kabupaten/BimbelKabupaten";
import BimbelKecamatan from "./pages/bimbel-kecamatan/BimbelKecamatan";
import BimbelKelurahan from "./pages/bimbel-kelurahan/BimbelKelurahan";
import BimbelKota from "./pages/bimbel-kota/BimbelKota";
import BlogPage from "./pages/blog/BlogPage";
import DetailBlogArticleWithQuill from "./pages/blog/components/DetailBlogWithQuill";
import ContactUs from "./pages/contact/ContactUs";
import Home from "./pages/home/Home";
import OurProgram from "./pages/program/OurProgram";

const TRACKING_ID = "G-YRW8GE9BC5";
ReactGA.initialize(TRACKING_ID);

function App() {
  const location = useLocation();

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchContactCs());
  }, [dispatch]);

  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
    });
  }, []);

  const isDetailBlog = location.pathname.includes("/blog/detail-blog");

  return (
    <>
      <ScrollToTop />
      <ScrollToTopButton />
      {!isDetailBlog && <ResponsiveNav />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/program" element={<OurProgram />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route
            path="/blog/detail-blog/:slug"
            element={<DetailBlogArticleWithQuill />}
          />
          <Route
            path="/bimbel-osn-imo-jismo-iso-ksn-di-kota/:kotaSlug"
            element={<BimbelKota />}
          />
          <Route
            path="/bimbel-osn-imo-jismo-iso-ksn-di-kota/:kotaSlug/:kabupatenSlug"
            element={<BimbelKabupaten />}
          />
          <Route
            path="/bimbel-osn-imo-jismo-iso-ksn-di-kota/:kotaSlug/:kabupatenSlug/:kecamatanSlug"
            element={<BimbelKecamatan />}
          />
          <Route
            path="/bimbel-osn-imo-jismo-iso-ksn-di-kota/:kotaSlug/:kabupatenSlug/:kecamatanSlug/:kelurahanSlug"
            element={<BimbelKelurahan />}
          />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Floatingcta />
      <FooterEduMatrix />

      <BottomNavigationBarOSN navLinksData={navLinks} />
    </>
  );
}

export default App;
