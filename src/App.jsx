import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import FooterEduMatrix from "./components/FooterEduMatrix";
import LoadingSpinner from "./components/LoadingSpinner";
import ResponsiveNav from "./components/Navbar/ResponsiveNav";
import { useData } from "./context/ReactContext";
import About from "./pages/about/About";
import ScrollToTop from "./pages/about/components/ScrollToTop";
import BimbelKabupaten from "./pages/bimbel-kabupaten/BimbelKabupaten";
import BimbelKecamatan from "./pages/bimbel-kecamatan/BimbelKecamatan";
import BimbelKota from "./pages/bimbel-kota/BimbelKota";
import ContactUs from "./pages/contact/ContactUs";
import Home from "./pages/home/Home";
// import NotFound from "./pages/notFound/NotFound";
import ReactGA from "react-ga";
import Floatingcta from "./components/FloatingCTA";
import ScrollToTopButton from "./components/ScrollToTopButton";
import BlogPage from "./pages/blog/BlogPage";
import DetailBlogArticleWithQuill from "./pages/blog/components/DetailBlogWithQuill";
import OurProgram from "./pages/program/OurProgram";

const TRACKING_ID = "G-YRW8GE9BC5";
ReactGA.initialize(TRACKING_ID);

function App() {
  const { loading } = useData();
  const location = useLocation(); // Mengambil informasi lokasi

  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
    });
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  // Cek apakah URL adalah untuk halaman DetailBlog
  const isDetailBlog = location.pathname.includes("/blog/detail-blog");

  return (
    <>
      <ScrollToTop />
      <ScrollToTopButton />
      {/* Jika bukan halaman DetailBlog, tampilkan navbar */}
      {!isDetailBlog && <ResponsiveNav />}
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
        {/* <Route path="*" element={<NotFound />} /> */}
        <Route path="*" element={<Home />} />
      </Routes>
      <Floatingcta />
      {/* <FloatingCTALooping /> */}
      <FooterEduMatrix />
    </>
  );
}

export default App;
