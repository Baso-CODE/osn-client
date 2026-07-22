import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";
import CarouselHight from "../../components/CarouselHight";
import Features from "../../components/Features";
import SekolahSiswa from "../../components/SekolahSiswa";
import { getImageKotaBySlug } from "../../request/kota/getImageKotaBySlugRequest";
import AsalSekolahSiswaEdumatrix from "../home/components/AsalSekolahSiswaEdumatrix";
import ContactCs from "../home/components/ContactCs";

import Accordion from "../../components/AccordionFAQ";
import CustomCarousel from "../../components/Carousel";
import FomoTicker from "../../components/FomoTicker";
import GoldenTicketShowcase from "../../components/GoldenTicketShowcase";
import ListSiswaOSN from "../../components/ListSiswaOSN";
import MediaMassa from "../../components/MediaMassa";
import PaketBelajarOsn from "../../components/PaketBelajar";
import ImpactStatisticsOSN from "../../components/StatisticOSNEdumatrix/StatisticOSNEdumatrix";
import SuccessStoryGrid from "../../components/SucessStoryGrid";
import TransformationOSN from "../../components/TransformationOSN";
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
    : "https://olimpiade.edumatrix-indonesia.com/images/osn-thumbnail.webp";

  // Perbaikan di sini: Membuat canonical URL secara dinamis
  const baseUrl = "https://olimpiade.edumatrix-indonesia.com";
  const canonicalUrl = kotaSlug
    ? `${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}/`
    : baseUrl; // Fallback jika tidak ada kotaSlug

  const ogTitle = `Bimbel Les Privat OSN KSN IMO JISMO ISO SD SMP SMA ${dynamicCityName} | Matematika Fisika Kimia Biologi Astronomi`;

  const ogDescription = `Bimbel dan Les Privat OSN, KSN, IMO, JISMO, ISO di ${dynamicCityName} untuk SD SMP SMA. Program Matematika, Fisika, Kimia, Biologi, IPA, Astronomi dengan mentor profesional, kurikulum terstruktur, tryout rutin, dan strategi lolos olimpiade tingkat kota, provinsi hingga nasional.`;
  const ogImageAlt = `Bimbel Les Privat OSN KSN IMO JISMO ISO SD SMP SMA di ${dynamicCityName} untuk Matematika, Fisika, Kimia, Biologi, IPA dan Astronomi bersama mentor berpengalaman`;

  const articleTags = [
    `bimbel les privat osn ${dynamicCityName.toLowerCase()}`,
    `bimbel osn ${dynamicCityName.toLowerCase()}`,
    `les privat osn ${dynamicCityName.toLowerCase()}`,
    `bimbel ksn ${dynamicCityName.toLowerCase()}`,
    `les privat imo ${dynamicCityName.toLowerCase()}`,
    `bimbel jismo ${dynamicCityName.toLowerCase()}`,
    `bimbel iso ${dynamicCityName.toLowerCase()}`,

    `osn matematika ${dynamicCityName.toLowerCase()}`,
    `osn fisika ${dynamicCityName.toLowerCase()}`,
    `osn kimia ${dynamicCityName.toLowerCase()}`,
    `osn biologi ${dynamicCityName.toLowerCase()}`,
    `osn ipa ${dynamicCityName.toLowerCase()}`,
    `osn astronomi ${dynamicCityName.toLowerCase()}`,

    `bimbel olimpiade sd ${dynamicCityName.toLowerCase()}`,
    `bimbel olimpiade smp ${dynamicCityName.toLowerCase()}`,
    `bimbel olimpiade sma ${dynamicCityName.toLowerCase()}`,

    "program persiapan osn",
    "program persiapan ksn",
    "program persiapan imo",
    "program persiapan jismo",
    "program persiapan iso",
    "pembinaan olimpiade sains nasional",
    "mentor olimpiade profesional",
    "bimbel olimpiade terbaik indonesia",
  ];

  return (
    <div className="overflow-hidden">
      <Helmet>
        {/* Basic SEO Meta Tags */}
        <title>{ogTitle}</title>
        <meta name="description" content={ogDescription} />
        <meta
          name="keywords"
          content={`bimbel les privat osn ${dynamicCityName},
  bimbel osn ${dynamicCityName},
  les privat osn ${dynamicCityName},
  bimbel ksn ${dynamicCityName},
  les privat imo ${dynamicCityName},
  bimbel jismo ${dynamicCityName},
  bimbel iso ${dynamicCityName},
  osn matematika ${dynamicCityName},
  osn fisika ${dynamicCityName},
  osn kimia ${dynamicCityName},
  osn biologi ${dynamicCityName},
  osn ipa ${dynamicCityName},
  osn astronomi ${dynamicCityName},
  bimbel olimpiade sd ${dynamicCityName},
  bimbel olimpiade smp ${dynamicCityName},
  bimbel olimpiade sma ${dynamicCityName},
  program persiapan osn ${dynamicCityName},
  program persiapan ksn ${dynamicCityName},
  program persiapan imo ${dynamicCityName},
  program persiapan jismo ${dynamicCityName},
  program persiapan iso ${dynamicCityName},
  guru privat olimpiade ${dynamicCityName},
  edumatrix indonesia ${dynamicCityName}`}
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
        <meta property="og:image:width" content="600" />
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
              "position": 1,
              "item": {
                "@id": "${baseUrl}",
                "name": "Home"
              }
            },
            {
              "@type": "ListItem",
              "position": 2,
              "item": {
                "@id": "${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-terbaik", 
                "name": "Bimbel & Les Privat Olimpiade"
              }
            },
            {
              "@type": "ListItem",
              "position": 3,
              "item": {
                "@id": "${canonicalUrl}",
                "name": "Les Privat Olimpiade di ${dynamicCityName}"
              }
            }
          ]
        },

        {
  "@type": "EducationalOrganization",
  "@id": "${canonicalUrl}#organization",
  "name": "Edumatrix Indonesia",
  "description": "Edumatrix Indonesia adalah lembaga bimbel dan les privat Olimpiade Sains Nasional (OSN), KSN, IMO, JISMO, dan ISO untuk jenjang SD, SMP, dan SMA di ${dynamicCityName}. Program pembinaan mencakup Matematika, Fisika, Kimia, Biologi, IPA, dan Astronomi dengan kurikulum terstruktur, kelas intensif, tryout rutin, serta pendampingan langsung oleh mentor berpengalaman dan peraih medali olimpiade tingkat nasional maupun internasional.",
  "url": "${baseUrl}",
  "areaServed": "${dynamicCityName}",
  "sameAs": [
    "${baseUrl}",
    "https://www.instagram.com/edumatrix.indonesia/",
    "https://www.youtube.com/@EdumatrixIndonesia"
  ],
  "brand": {
    "@type": "Brand",
    "name": "Edumatrix Indonesia",
    "logo": "https://olimpiade.edumatrix-indonesia.com/images/logo.png"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+62-812-1552-3902",
    "contactType": "Customer Service",
    "areaServed": "ID",
    "availableLanguage": ["Indonesian", "English"]
  },
  "keywords": "${articleTags.join(", ")}"
}
        {
          "@type": "WebPage",
          "@id": "${canonicalUrl}#webpage",
          "url": "${canonicalUrl}",
          "name": "${ogTitle.replace(/<\/?[^>]+(>|$)/g, "")}", 
          "inLanguage": "id-ID",
          "description": "${ogDescription}",
          "isPartOf": { "@id": "${baseUrl}" },
          "about": { "@id": "${canonicalUrl}#organization" },
          "mainEntity": {
            "@type": "Service",
            "name": "Les Privat Olimpiade (OSN/KSN) di ${dynamicCityName}",
            "provider": { "@id": "${canonicalUrl}#organization" },
            "serviceType": "Bimbingan Belajar Olimpiade Sains",
            "areaServed": "${dynamicCityName}",
            "offers": {
              "@type": "Offer",
              "priceCurrency": "IDR",
              "availability": "https://schema.org/InStock",
              "url": "${canonicalUrl}"
            }
          }
        },

        {
          "@type": "FAQPage",
          "@id": "${canonicalUrl}#faq",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Siapa pengajar untuk Les Privat Olimpiade di ${dynamicCityName}?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Pengajar kami adalah mentor-mentor pilihan yang merupakan Peraih Medali Olimpiade Sains Nasional (OSN/KSN) atau alumni dari PTN ternama di Indonesia, yang sangat memahami seluk-beluk materi dan strategi Olimpiade."
              }
            },
            {
              "@type": "Question",
              "name": "Bidang Olimpiade apa saja yang dilayani Edumatrix di ${dynamicCityName}?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Kami melayani seluruh bidang yang dilombakan, termasuk Matematika, Fisika, Kimia, Biologi, Komputer/Informatika, Kebumian, Astronomi, dan Ekonomi untuk jenjang SD, SMP, dan SMA."
              }
            },
            {
              "@type": "Question",
              "name": "Apakah Edumatrix Indonesia melayani bimbingan Olimpiade secara online di ${dynamicCityName}?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Ya, kami menawarkan bimbingan secara tatap muka (Privat Guru Datang ke Rumah) maupun Online, memberikan fleksibilitas penuh agar siswa di ${dynamicCityName} dan seluruh Indonesia dapat mengakses guru terbaik."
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
      <ListSiswaOSN />
      <Program />
      <Features />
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
      <KabupatenKota />
      <ImpactStatisticsOSN />
      <Accordion />
      <Promo />
      <ContactCs />
      <MediaMassa />
      <FomoTicker namaWilayah={dynamicCityName} />
    </div>
  );
};

export default BimbelKota;
