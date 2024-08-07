import { Helmet } from "react-helmet";
import Hero from "./components/Hero";
import JumlahSiswa from "./components/JumlahSiswa";
import MengapaHarusEdumatrix from "./components/MengapaHarusEdumatrix";
import Pilihan from "./components/Pilihan";
import OurTeachers from "./components/ProfesionalMaster";
import Program from "./components/Program";
import SuccessStory from "./components/SuccesStory";
import TingkatPendidikan from "./components/TingkatPendidikan";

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
      {/* profesional master */}
      <OurTeachers />
      {/* succes story  */}
      <SuccessStory />
    </>
  );
};

export default Home;
