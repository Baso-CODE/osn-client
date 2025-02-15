import { Helmet } from "react-helmet";
import Accordion from "../../components/AccordionFAQ";
import CarouselHight from "../../components/CarouselHight";
import SekolahSiswa from "../../components/SekolahSiswa";
import AsalSekolahSiswaEdumatrix from "./components/AsalSekolahSiswaEdumatrix";
import ContactCs from "./components/ContactCs";
import Hero from "./components/Hero";
import JumlahSiswa from "./components/JumlahSiswa";
import Kota from "./components/Kota";

import MengapaHarusEdumatrix from "./components/MengapaHarusEdumatrix";
import Pengajar from "./components/Pengajar";
import Pilihan from "./components/Pilihan";
import Program from "./components/Program";
import Promo from "./components/Promo";
import SuccessStory from "./components/SuccesStory";
import TingkatPendidikan from "./components/TingkatPendidikan";
import CustomCarousel from "../../components/Carousel";
import Gallery from "./components/Gallery";
import MediaMassa from "../../components/MediaMassa";

const Home = () => {
  return (
    <div className="overflow-hidden">
      <Helmet>
        <title>
          Bimbel dan Les Privat OSN, IMO, JISMO, & ISO KSN • SD-SMP-SMA Terbaik
          #1 - Edumatrix Indonesia
        </title>
        <meta property="og:url" content={window.location.href} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={window.location.href} />

        <meta
          name="description"
          content="Selamat datang di homepage kami. Temukan informasi terbaru tentang program Bimbel olimpiade sains nasional sd,smp,sma , siswa, dan cerita sukses di website kami."
        />
        <meta
          name="keywords"
          content="homepage, program Bimbel olimpiade sains nasional sd,smp,sma , siswa, cerita sukses, pendidikan"
        />
        <meta property="og:title" content="Home | OSN Edumatrix" />
        <meta
          property="og:description"
          content="Selamat datang di homepage kami. Temukan informasi terbaru tentang program Bimbel olimpiade sains nasional sd,smp,sma , siswa, dan cerita sukses di website kami."
        />
        <meta
          property="og:image"
          content="https://olimpiade.edumatrix-indonesia.com/images/image-preview-landing-page.webp"
        />
        <meta
          property="og:url"
          content="https://olimpiade.edumatrix-indonesia.com/"
        />
        <meta
          name="twitter:card"
          content="https://olimpiade.edumatrix-indonesia.com/images/image-preview-landing-page.webp"
        />
        <meta name="twitter:title" content="Home | OSN Edumatrix" />
        <meta
          name="twitter:description"
          content="Selamat datang di homepage kami. Temukan informasi terbaru tentang program Bimbel olimpiade sains nasional sd,smp,sma , siswa, dan cerita sukses di website kami."
        />
        <meta
          name="twitter:image"
          content="https://olimpiade.edumatrix-indonesia.com/images/image-preview-landing-page.webp"
        />
      </Helmet>
      {/* Hero section */}
      <Hero />
      {/*siswa  */}
      <JumlahSiswa />
      {/* 
      <CarouselHight /> */}
      <div>
        <div className=" block md:hidden">
          <CarouselHight />
        </div>
        <div className=" hidden md:block">
          <CustomCarousel />
        </div>
      </div>
      {/* our program */}
      <Program />
      {/* tingkat pendidikan */}
      <TingkatPendidikan />
      {/* pilihan */}
      <Pilihan />
      {/* mengapa harus edumatrix */}
      <MengapaHarusEdumatrix />
      {/* Pengajar */}
      <Pengajar />
      <Gallery />
      {/* succes story  */}
      <SuccessStory />
      {/* asal sekolah siswa */}
      <AsalSekolahSiswaEdumatrix />
      <SekolahSiswa />
      {/* daftar kota */}
      <Kota />
      {/* Accordion FaQ */}
      <Accordion />
      {/* promo */}
      <Promo />
      {/* Contact */}
      <ContactCs />
      {/* Media massa */}
      <MediaMassa />
    </div>
  );
};

export default Home;
