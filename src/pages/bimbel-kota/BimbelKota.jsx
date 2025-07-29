import { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { useParams } from "react-router-dom";
import CarouselHight from "../../components/CarouselHight";
import Features from "../../components/Features";
import SekolahSiswa from "../../components/SekolahSiswa";
import { getImageKotaBySlug } from "../../request/kota/getImageKotaBySlugRequest";
import AsalSekolahSiswaEdumatrix from "../home/components/AsalSekolahSiswaEdumatrix";
import ContactCs from "../home/components/ContactCs";

import Accordion from "../../components/AccordionFAQ";
import CustomCarousel from "../../components/Carousel";
import GoldenTicketShowcase from "../../components/GoldenTicketShowcase";
import MediaMassa from "../../components/MediaMassa";
import ImpactStatisticsOSN from "../../components/StatisticOSNEdumatrix/StatisticOSNEdumatrix";
import SuccessStorySlider from "../../components/SuccessStorySlider/SuccessStorySlider";
import YouTubeShortEmbed from "../../components/YouTubeShortEmbed";
import Gallery from "../home/components/Gallery";
import JumlahSiswa from "../home/components/JumlahSiswa";
import MengapaHarusEdumatrix from "../home/components/MengapaHarusEdumatrix";
import Pengajar from "../home/components/Pengajar";
import Pilihan from "../home/components/Pilihan";
import Program from "../home/components/Program";
import Promo from "../home/components/Promo";
import TingkatPendidikan from "../home/components/TingkatPendidikan";
import HeroKota from "./components/HeroKota";
import KabupatenKota from "./components/KabupatenKota";

const BimbelKota = () => {
  const { kotaSlug } = useParams();

  const [kotaData, setKotaData] = useState(null);

  const formattedKotaName = kotaSlug
    ? kotaSlug
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    : "Indonesia";

  useEffect(() => {
    const fetchKotaData = async () => {
      try {
        const result = await getImageKotaBySlug(kotaSlug);
        setKotaData(result.data);
      } catch (error) {
        console.error("Error fetching kota data:", error);
        setKotaData({});
      }
    };

    if (kotaSlug) {
      fetchKotaData();
    } else {
      setKotaData({});
    }
  }, [kotaSlug]);

  const dynamicCityName = formattedKotaName;

  const imageUrl = kotaData?.foto_kota
    ? `https://node-osn.edusmart-indonesia.com/kota-images/${kotaData.foto_kota}`
    : "https://olimpiade.edumatrix-indonesia.com/images/images-cta.webp";

  // Perbaikan di sini: Membuat canonical URL secara dinamis
  const baseUrl = "https://olimpiade.edumatrix-indonesia.com";
  const canonicalUrl = kotaSlug
    ? `${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}/`
    : baseUrl; // Fallback jika tidak ada kotaSlug

  const ogTitle = `📚 Les Privat Olimpiade ${dynamicCityName} • OSN IMO ISO Unggulan`;
  const ogDescription = `Kursus Les Privat Olimpiade ${dynamicCityName} Terbaik ✔️ Dibimbing GURU BERPENGALAMAN ✔️ Peraih Lisensi OSN ✔️ Garansi REPORT CARD ✍️ Daftar? Segera kunjungi situs kami...`;
  const ogImageAlt = `les privat olimpiade ${dynamicCityName}`;
  const articleTags = [
    "les privat",
    dynamicCityName.toLowerCase(),
    "olimpiade",
  ];

  return (
    <div className="overflow-hidden">
      <Helmet>
        {/* Basic SEO Meta Tags */}
        <title>{ogTitle}</title>
        <meta name="description" content={ogDescription} />
        <meta
          name="keywords"
          content={`bimbel di ${dynamicCityName}, les privat OSN ${dynamicCityName}, osn di ${dynamicCityName}, program bimbingan belajar di ${dynamicCityName}, pendidikan terbaik di ${dynamicCityName}, IMO ${dynamicCityName}, KSN ${dynamicCityName},les privat SD SMP SMA di ${dynamicCityName}, guru privat ${dynamicCityName}, Edumatrix Indonesia ${dynamicCityName}, olimpiade`}
        />
        <link rel="canonical" href={canonicalUrl} />{" "}
        {/* Menggunakan canonicalUrl di sini */}
        <meta
          name="robots"
          content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"
        />
        {/* Open Graph Meta Tags */}
        <meta property="og:locale" content="id_ID" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={ogTitle} />
        <meta property="og:description" content={ogDescription} />
        <meta property="og:url" content={canonicalUrl} />{" "}
        {/* Menggunakan canonicalUrl di sini */}
        <meta property="og:site_name" content="Edumatrix Indonesia" />
        <meta property="og:image" content={imageUrl} />
        <meta property="og:image:secure_url" content={imageUrl} />
        <meta property="og:image:width" content="800" />
        <meta property="og:image:height" content="600" />
        <meta property="og:image:alt" content={ogImageAlt} />
        <meta property="og:image:type" content="image/webp" />
        {articleTags.map((tag) => (
          <meta key={tag} property="og:article:tag" content={tag} />
        ))}
        <meta property="article:section" content="Olimpiade" />
        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={ogTitle} />
        <meta name="twitter:description" content={ogDescription} />
        <meta name="twitter:image" content={imageUrl} />
        {/* Schema Markup (JSON-LD) - Basic Breadcrumb as an example */}
        <script type="application/ld+json">
          {`
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          "@id": "${canonicalUrl}#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": "1",
              "item": {
                "@id": "${baseUrl}",
                "name": "Home"
              }
            },
            {
              "@type": "ListItem",
              "position": "2",
              "item": {
                "@id": "${canonicalUrl}",
                "name": "${ogTitle.replace(/<\/?[^>]+(>|$)/g, "")}"
              }
            }
          ]
        }
      ]
    }
  `}
        </script>
      </Helmet>
      {/* Hero kota */}
      <HeroKota kotaData={kotaData} />
      {/*siswa  */}
      <JumlahSiswa />
      <Features />
      <Program />
      <YouTubeShortEmbed />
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
      <MengapaHarusEdumatrix />\
      <Pengajar />
      <Gallery />
      <SuccessStorySlider />
      <GoldenTicketShowcase />
      <AsalSekolahSiswaEdumatrix />
      <SekolahSiswa />
      <KabupatenKota />
      <ImpactStatisticsOSN />
      <Accordion />
      <Promo />
      <ContactCs />
      <MediaMassa />
    </div>
  );
};

export default BimbelKota;
