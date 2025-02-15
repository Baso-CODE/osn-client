import { Helmet } from "react-helmet";
import AllContactCS from "./component/AllContactCS";
import HeroContactCS from "./component/HeroContactCS";

const ContactUs = () => {
  return (
    <div className="overflow-hidden">
      <Helmet>
        <title>Contact Us | OSN Edumatrix</title>
        <meta property="og:url" content={window.location.href} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={window.location.href} />

        <meta
          name="description"
          content="Hubungi kami untuk mendapatkan informasi lebih lanjut tentang Edumatrix Indonesia. Kami siap membantu Anda dengan pertanyaan atau kebutuhan terkait program kami."
        />
        <meta
          name="keywords"
          content="kontak Edumatrix, hubungi kami, informasi Edumatrix, bantuan Edumatrix, layanan pelanggan"
        />
        <meta property="og:title" content="Contact Us | OSN Edumatrix" />
        <meta
          property="og:description"
          content="Hubungi kami untuk mendapatkan informasi lebih lanjut tentang Edumatrix Indonesia. Kami siap membantu Anda dengan pertanyaan atau kebutuhan terkait program kami."
        />
        <meta property="og:image" content="URL_IMAGE_THUMBNAIL" />
        <meta property="og:url" content="URL_Halaman_ContactUs" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact Us | OSN Edumatrix" />
        <meta
          name="twitter:description"
          content="Hubungi kami untuk mendapatkan informasi lebih lanjut tentang Edumatrix Indonesia. Kami siap membantu Anda dengan pertanyaan atau kebutuhan terkait program kami."
        />
        <meta name="twitter:image" content="URL_IMAGE_THUMBNAIL" />
      </Helmet>

      <section className="min-h-screen bg-[#04397D] ">
        <HeroContactCS />
        <AllContactCS />
      </section>
    </div>
  );
};

export default ContactUs;
