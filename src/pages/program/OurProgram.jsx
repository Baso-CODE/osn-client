import { Helmet } from "react-helmet";
import HeroOurProgram from "./components/HeroOurProgram";

import Promo from "../home/components/Promo";
import MediaMassa from "../../components/MediaMassa";
import Accordion from "../../components/AccordionFAQ";
import ContactCs from "../home/components/ContactCs";

const OurProgram = () => {
  return (
    <div className="overflow-hidden">
      <Helmet>
        <title>Our Program | OSN Edumatrix</title>
        <meta
          property="og:url"
          content={"https://olimpiade.edumatrix-indonesia.com/program"}
        />
        <meta property="og:type" content="website" />
        <link
          rel="canonical"
          href={"https://olimpiade.edumatrix-indonesia.com/program"}
        />
        <meta
          name="description"
          content="Jelajahi berbagai program yang ditawarkan oleh Edumatrix Indonesia. Temukan cara kami membantu siswa mencapai potensi penuh mereka melalui program-program inovatif kami."
        />
        <meta
          name="keywords"
          content="program Edumatrix, program pendidikan, program siswa, pengembangan siswa, program inovatif"
        />
        <meta property="og:title" content="Our Program | OSN Edumatrix" />
        <meta
          property="og:description"
          content="Jelajahi berbagai program yang ditawarkan oleh Edumatrix Indonesia. Temukan cara kami membantu siswa mencapai potensi penuh mereka melalui program-program inovatif kami."
        />
        <meta
          property="og:image"
          content="https://olimpiade.edumatrix-indonesia.com/images/learning-methode/promise.webp"
        />
        <meta
          property="og:url"
          content="https://olimpiade.edumatrix-indonesia.com/program"
        />
        <meta
          name="twitter:card"
          content="https://olimpiade.edumatrix-indonesia.com/images/learning-methode/promise.webp"
        />
        <meta name="twitter:title" content="Our Program | OSN Edumatrix" />
        <meta
          name="twitter:description"
          content="Jelajahi berbagai program yang ditawarkan oleh Edumatrix Indonesia. Temukan cara kami membantu siswa mencapai potensi penuh mereka melalui program-program inovatif kami."
        />
        <meta
          name="twitter:image"
          content="https://olimpiade.edumatrix-indonesia.com/images/learning-methode/promise.webp"
        />
      </Helmet>
      {/* hero about */}
      <HeroOurProgram />

      <Accordion />
      <Promo />
      <ContactCs />
      <MediaMassa />
    </div>
  );
};

export default OurProgram;
