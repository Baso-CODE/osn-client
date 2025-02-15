import { Helmet } from "react-helmet";
import HeroAbout from "./components/HeroAbout";
import LearnhingMethode from "./components/LearnhingMethode";
import ProfesionalTeam from "./components/ProfesionalTeam";
import Promo from "../home/components/Promo";
import MediaMassa from "../../components/MediaMassa";

const About = () => {
  return (
    <div className="overflow-hidden">
      <Helmet>
        <title>About Us | OSN Edumatrix</title>
        <meta
          property="og:url"
          content={"https://olimpiade.edumatrix-indonesia.com/about"}
        />
        <meta property="og:type" content="website" />
        <link
          rel="canonical"
          href={"https://olimpiade.edumatrix-indonesia.com/about"}
        />

        <meta
          name="description"
          content="Pelajari lebih lanjut tentang Edumatrix Indonesia, visi, misi, dan tim kami. Temukan bagaimana kami mendukung pendidikan dan perkembangan siswa."
        />
        <meta
          name="keywords"
          content="Edumatrix, tentang kami, visi, misi, tim, pendidikan, pengembangan siswa"
        />
        <meta property="og:title" content="About Us | OSN Edumatrix" />
        <meta
          property="og:description"
          content="Pelajari lebih lanjut tentang Edumatrix Indonesia, visi, misi, dan tim kami. Temukan bagaimana kami mendukung pendidikan dan perkembangan siswa."
        />
        <meta
          property="og:image"
          content="https://olimpiade.edumatrix-indonesia.com/images/hero-aboutus.webp"
        />
        <meta
          property="og:url"
          content="https://olimpiade.edumatrix-indonesia.com/about"
        />
        <meta
          name="twitter:card"
          content="https://olimpiade.edumatrix-indonesia.com/images/hero-aboutus.webp"
        />
        <meta name="twitter:title" content="About Us | OSN Edumatrix" />
        <meta
          name="twitter:description"
          content="Pelajari lebih lanjut tentang Edumatrix Indonesia, visi, misi, dan tim kami. Temukan bagaimana kami mendukung pendidikan dan perkembangan siswa."
        />
        <meta
          name="twitter:image"
          content="https://olimpiade.edumatrix-indonesia.com/images/hero-aboutus.webp"
        />
      </Helmet>
      {/* hero about */}
      <HeroAbout />

      {/* learnhin methode */}
      <LearnhingMethode />

      <ProfesionalTeam />

      {/* promo */}
      <Promo />

      {/* Media massa */}
      <MediaMassa />
    </div>
  );
};

export default About;
