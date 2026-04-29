/* eslint-disable react/prop-types */
import { Helmet } from "react-helmet";
import Accordion from "../../components/AccordionFAQ";
import CarouselHight from "../../components/CarouselHight";
import SekolahSiswa from "../../components/SekolahSiswa";
import AsalSekolahSiswaEdumatrix from "./components/AsalSekolahSiswaEdumatrix";
import ContactCs from "./components/ContactCs";
import Hero from "./components/Hero";
import JumlahSiswa from "./components/JumlahSiswa";
import Kota from "./components/Kota";

import CustomCarousel from "../../components/Carousel";
import GoldenTicketShowcase from "../../components/GoldenTicketShowcase";
import ListSiswaOSN from "../../components/ListSiswaOSN";
import MediaMassa from "../../components/MediaMassa";
import PaketBelajarOsn from "../../components/PaketBelajar";
import ImpactStatisticsOSN from "../../components/StatisticOSNEdumatrix/StatisticOSNEdumatrix";
import SuccessStoryGrid from "../../components/SucessStoryGrid";
import TransformationOSN from "../../components/TransformationOSN";
import YouTubeShortEmbed from "../../components/YouTubeShortEmbed";
import Gallery from "./components/Gallery";
import MengapaHarusEdumatrix from "./components/MengapaHarusEdumatrix";
import Pengajar from "./components/Pengajar";
import Pilihan from "./components/Pilihan";
import Program from "./components/Program";
import Promo from "./components/Promo";
import TingkatPendidikan from "./components/TingkatPendidikan";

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
        {/* Title Tag */}
        <title>
          📚 Les Privat Olimpiade • OSN IMO ISO Unggulan | Edumatrix
        </title>

        {/* Canonical URL & OG URL */}
        <meta property="og:url" content={currentUrl} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={currentUrl} />

        {/* Description Meta Tag */}
        <meta
          name="description"
          content="Kursus Les Privat Olimpiade Terbaik ✔️ Dibimbing GURU BERPENGALAMAN ✔️ Peraih Lisensi OSN ✔️ Garansi REPORT CARD ✍️ Daftar? Segera kunjungi situs kami..."
        />

        {/* Keywords Meta Tag */}
        <meta
          name="keywords"
          content="bimbel OSN, les privat OSN, Olimpiade Sains Nasional, IMO, JISMO, KSN, bimbingan belajar OSN SD, OSN SMP, OSN SMA, persiapan olimpiade, guru olimpiade, materi olimpiade, Edumatrix Indonesia"
        />

        {/* Open Graph Tags (for social media sharing) */}
        <meta
          property="og:title"
          content="📚 Les Privat Olimpiade • OSN IMO ISO Unggulan | Edumatrix"
        />
        <meta
          property="og:description"
          content="Kursus Les Privat Olimpiade Terbaik ✔️ Dibimbing GURU BERPENGALAMAN ✔️ Peraih Lisensi OSN ✔️ Garansi REPORT CARD ✍️ Daftar? Segera kunjungi situs kami..."
        />
        <meta property="og:image" content={ogImage} />
        <meta property="og:url" content={currentUrl} />

        {/* Twitter Card Tags */}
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
      <Program />
      <YouTubeShortEmbed />
      <PaketBelajarOsn />
      <div>
        <div className=" block md:hidden">
          <CarouselHight />
        </div>
        <div className=" hidden md:block">
          <CustomCarousel />
        </div>
      </div>

      <TingkatPendidikan />
      <Pilihan />
      <MengapaHarusEdumatrix />
      <Pengajar />
      <Gallery />
      {/* <SuccessStorySlider /> */}
      <SuccessStoryGrid />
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
    </div>
  );
};

export default Home;
