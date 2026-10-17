import AOS from "aos";
import "aos/dist/aos.css";
import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import Floatingcta from "./components/FloatingCTA";
import FooterEduMatrix from "./components/FooterEduMatrix";
import BottomNavigationBarOSN from "./components/Navbar/BottomNavigationBarOSN";
import { navLinks } from "./components/Navbar/NavLink";
import ResponsiveNav from "./components/Navbar/ResponsiveNav";
import ScrollToTopButton from "./components/ScrollToTopButton";
import ScrollToTop from "./pages/about/components/ScrollToTop";

// Redux
import { fetchContactCs } from "./lib/features/contactCsSlice";
import { useAppDispatch } from "./lib/hooks";
import DaftarOSN from "./pages/daftar/DaftarPage";
const NotFound = lazy(() => import("./pages/notFound/NotFound"));
const Home = lazy(() => import("./pages/home/Home"));
const About = lazy(() => import("./pages/about/About"));
const OurProgram = lazy(() => import("./pages/program/OurProgram"));
const ContactUs = lazy(() => import("./pages/contact/ContactUs"));
const BlogPage = lazy(() => import("./pages/blog/BlogPage"));
const DetailBlogArticleWithQuill = lazy(
  () => import("./pages/blog/components/DetailBlogWithQuill"),
);
const BimbelKota = lazy(() => import("./pages/bimbel-kota/BimbelKota"));
const BimbelKabupaten = lazy(
  () => import("./pages/bimbel-kabupaten/BimbelKabupaten"),
);
const BimbelKecamatan = lazy(
  () => import("./pages/bimbel-kecamatan/BimbelKecamatan"),
);
const BimbelKelurahan = lazy(
  () => import("./pages/bimbel-kelurahan/BimbelKelurahan"),
);

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen bg-white">
    <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
  </div>
);

function App() {
  const location = useLocation();
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchContactCs());
  }, [dispatch]);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;

    AOS.init({
      duration: isMobile ? 300 : 600,
      once: true,
      offset: isMobile ? 50 : 120,
      delay: isMobile ? 0 : 100,
    });
  }, []);

  const isDetailBlog = location.pathname.includes("/blog/detail-blog");

  return (
    <>
      <ScrollToTop />
      <ScrollToTopButton />
      {!isDetailBlog && <ResponsiveNav />}
      <main>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/program" element={<OurProgram />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/daftar" element={<DaftarOSN />} />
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
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Floatingcta />
      <FooterEduMatrix />
      <BottomNavigationBarOSN navLinksData={navLinks} />
    </>
  );
}

export default App;
