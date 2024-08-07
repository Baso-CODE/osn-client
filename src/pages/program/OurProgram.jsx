import { Helmet } from "react-helmet";

const OurProgram = () => {
  return (
    <div>
      <Helmet>
        <title>Our Program | OSN Edumatrix</title>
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
        <meta property="og:image" content="URL_IMAGE_THUMBNAIL" />
        <meta property="og:url" content="URL_Halaman_OurProgram" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Our Program | OSN Edumatrix" />
        <meta
          name="twitter:description"
          content="Jelajahi berbagai program yang ditawarkan oleh Edumatrix Indonesia. Temukan cara kami membantu siswa mencapai potensi penuh mereka melalui program-program inovatif kami."
        />
        <meta name="twitter:image" content="URL_IMAGE_THUMBNAIL" />
      </Helmet>
      <section className="min-h-screen bg-[#04397D] flex items-center justify-center">
        <h1 className=" font-bold text-[60px] text-white font-title">
          Our Program Edumatrix Indonesia
        </h1>
      </section>
    </div>
  );
};

export default OurProgram;
