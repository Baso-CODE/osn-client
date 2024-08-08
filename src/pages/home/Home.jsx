import { Helmet } from "react-helmet";
import Hero from "./components/Hero";
import JumlahSiswa from "./components/JumlahSiswa";
import MengapaHarusEdumatrix from "./components/MengapaHarusEdumatrix";
import Pengajar from "./components/Pengajar";
import Pilihan from "./components/Pilihan";
import Program from "./components/Program";
import SuccessStory from "./components/SuccesStory";
import TingkatPendidikan from "./components/TingkatPendidikan";
import AsalSekolahSiswaEdumatrix from "./components/AsalSekolahSiswaEdumatrix";
import Promo from "./components/Promo";
import ContactCs from "./components/ContactCs";
import MediaMassa from "./components/MediaMassa";

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Home | OSN Edumatrix</title>
        <meta
          name="description"
          content="Selamat datang di homepage kami. Temukan informasi terbaru tentang program, siswa, dan cerita sukses di website kami."
        />
        <meta
          name="keywords"
          content="homepage, program, siswa, cerita sukses, pendidikan"
        />
        <meta property="og:title" content="Home | OSN Edumatrix" />
        <meta
          property="og:description"
          content="Selamat datang di homepage kami. Temukan informasi terbaru tentang program, siswa, dan cerita sukses di website kami."
        />
        <meta property="og:image" content="URL_IMAGE_THUMBNAIL" />
        <meta property="og:url" content="URL_Halaman_Home" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Home | OSN Edumatrix" />
        <meta
          name="twitter:description"
          content="Selamat datang di homepage kami. Temukan informasi terbaru tentang program, siswa, dan cerita sukses di website kami."
        />
        <meta name="twitter:image" content="URL_IMAGE_THUMBNAIL" />
      </Helmet>
      {/* Hero section */}
      <Hero />
      {/*siswa  */}
      <JumlahSiswa />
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

      {/* succes story  */}
      <SuccessStory />

      {/* asal sekolah siswa */}
      <AsalSekolahSiswaEdumatrix />

      {/* promo */}
      <Promo />

      {/* Contact */}
      <ContactCs />
      {/* Media massa */}
      <MediaMassa />
    </>
  );
};

export default Home;
