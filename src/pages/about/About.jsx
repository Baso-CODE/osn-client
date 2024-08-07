import { Helmet } from "react-helmet";

const About = () => {
  return (
    <div>
      <Helmet>
        <title>About Us | OSN Edumatrix</title>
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
        <meta property="og:image" content="URL_IMAGE_THUMBNAIL" />
        <meta property="og:url" content="URL_Halaman_About" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Us | OSN Edumatrix" />
        <meta
          name="twitter:description"
          content="Pelajari lebih lanjut tentang Edumatrix Indonesia, visi, misi, dan tim kami. Temukan bagaimana kami mendukung pendidikan dan perkembangan siswa."
        />
        <meta name="twitter:image" content="URL_IMAGE_THUMBNAIL" />
      </Helmet>
      <div className="min-h-screen bg-[#04397D] flex items-center justify-center">
        <h1 className=" font-bold text-[60px] text-white font-title">
          About Edumatrix Indonesia
        </h1>
      </div>
    </div>
  );
};

export default About;
