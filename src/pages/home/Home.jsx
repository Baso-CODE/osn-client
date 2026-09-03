/* eslint-disable react/prop-types */
import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet-async";

import ListSiswaOSN from "../../components/ListSiswaOSN";
import Hero from "./components/Hero";
import JumlahSiswa from "./components/JumlahSiswa";
const Program = lazy(() => import("./components/Program"));
const YouTubeShortEmbed = lazy(
  () => import("../../components/YouTubeShortEmbed"),
);
const PaketBelajarOsn = lazy(() => import("../../components/PaketBelajar"));
const CarouselHight = lazy(() => import("../../components/CarouselHight"));
const CustomCarousel = lazy(() => import("../../components/Carousel"));
const TingkatPendidikan = lazy(() => import("./components/TingkatPendidikan"));
const Pilihan = lazy(() => import("./components/Pilihan"));
const MengapaHarusEdumatrix = lazy(
  () => import("./components/MengapaHarusEdumatrix"),
);
const Pengajar = lazy(() => import("./components/Pengajar"));
const Gallery = lazy(() => import("./components/Gallery"));
const SuccessStoryGrid = lazy(() => import("../../components/SucessStoryGrid"));
const TestimoniOrangTua = lazy(() => import("../../components/TestimoniOrtu"));
const TransformationOSN = lazy(
  () => import("../../components/TransformationOSN"),
);
const GoldenTicketShowcase = lazy(
  () => import("../../components/GoldenTicketShowcase"),
);
const AsalSekolahSiswaEdumatrix = lazy(
  () => import("./components/AsalSekolahSiswaEdumatrix"),
);
const SekolahSiswa = lazy(() => import("../../components/SekolahSiswa"));
const Kota = lazy(() => import("./components/Kota"));
const ImpactStatisticsOSN = lazy(
  () => import("../../components/StatisticOSNEdumatrix/StatisticOSNEdumatrix"),
);
const Accordion = lazy(() => import("../../components/AccordionFAQ"));
const Promo = lazy(() => import("./components/Promo"));
const ContactCs = lazy(() => import("./components/ContactCs"));
const MediaMassa = lazy(() => import("../../components/MediaMassa"));
// const FomoTicker = lazy(() => import("../../components/FomoTicker"));

const SectionLoader = () => (
  <div className="w-full h-40 flex items-center justify-center">
    <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
  </div>
);

const Home = () => {
  const currentUrl =
    typeof window !== "undefined"
      ? window.location.href
      : "https://olimpiade.edumatrix-indonesia.com/";
  const ogImage =
    "https://olimpiade.edumatrix-indonesia.com/images/images-cta.webp";

  return (
    <div className="overflow-hidden">
      <Helmet>
        <title>Les Privat Olimpiade - OSN IMO ISO Unggulan | Edumatrix</title>
        <meta property="og:url" content={currentUrl} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={currentUrl} />
        <meta
          name="description"
          content="Kursus Les Privat Olimpiade Terbaik ✔️ Dibimbing GURU BERPENGALAMAN ✔️ Peraih Lisensi OSN ✔️ Garansi REPORT CARD ✍️ Daftar? Segera kunjungi situs kami..."
        />
        <meta
          name="keywords"
          content="bimbel OSN, les privat OSN, Olimpiade Sains Nasional, IMO, JISMO, KSN, bimbingan belajar OSN SD, OSN SMP, OSN SMA, persiapan olimpiade, Edumatrix Indonesia"
        />
        <meta
          property="og:title"
          content="📚 Les Privat Olimpiade • OSN IMO ISO Unggulan | Edumatrix"
        />
        <meta
          property="og:description"
          content="Kursus Les Privat Olimpiade Terbaik ✔️ Dibimbing GURU BERPENGALAMAN ✔️ Peraih Lisensi OSN ✔️ Garansi REPORT CARD ✍️ Daftar? Segera kunjungi situs kami..."
        />
        <meta property="og:image" content={ogImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="📚 Les Privat Olimpiade • OSN IMO ISO Unggulan | Edumatrix"
        />
        <meta
          name="twitter:description"
          content="Kursus Les Privat Olimpiade Terbaik ✔️ Dibimbing GURU BERPENGALAMAN ✔️ Peraih Lisensi OSN ✔️ Garansi REPORT CARD ✍️ Daftar? Segera kunjungi situs kami..."
        />
        <meta name="twitter:image" content={ogImage} />
      </Helmet>

      <Hero />
      <JumlahSiswa />
      <ListSiswaOSN />

      <Suspense fallback={<SectionLoader />}>
        <Program />
        <YouTubeShortEmbed />
        <PaketBelajarOsn />

        <div>
          <div className="block md:hidden">
            <CarouselHight />
          </div>
          <div className="hidden md:block">
            <CustomCarousel />
          </div>
        </div>

        <TingkatPendidikan />
        <Pilihan />
        <MengapaHarusEdumatrix />
        <Pengajar />
        <Gallery />
        <SuccessStoryGrid />
        <TestimoniOrangTua />
        <TransformationOSN />
        <GoldenTicketShowcase />
        <AsalSekolahSiswaEdumatrix />
        <SekolahSiswa />
        <Kota />
        <ImpactStatisticsOSN />
        <Accordion />
        <Promo />
        <ContactCs />
        <MediaMassa />
        {/* <FomoTicker /> */}
      </Suspense>
    </div>
  );
};

export default Home;
