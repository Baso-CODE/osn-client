import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";
import { getImageKotaBySlug } from "../../request/kota/getImageKotaBySlugRequest";

import ListSiswaOSN from "../../components/ListSiswaOSN";
import JumlahSiswa from "../home/components/JumlahSiswa";
import HeroKota from "./components/HeroKota";

import Accordion from "../../components/AccordionFAQ";
import CustomCarousel from "../../components/Carousel";
import CarouselHight from "../../components/CarouselHight";
import Features from "../../components/Features";
import GoldenTicketShowcase from "../../components/GoldenTicketShowcase";
import HighlightSekolahLokal from "../../components/HighlightSekolahLokal";
import MediaMassa from "../../components/MediaMassa";
import PaketBelajarOsn from "../../components/PaketBelajar";
import SekolahSiswa from "../../components/SekolahSiswa";
import ImpactStatisticsOSN from "../../components/StatisticOSNEdumatrix/StatisticOSNEdumatrix";
import SuccessStoryGrid from "../../components/SucessStoryGrid";
import TestimoniOrangTua from "../../components/TestimoniOrtu";
import TransformationOSN from "../../components/TransformationOSN";
import YouTubeShortEmbed from "../../components/YouTubeShortEmbed";
import AsalSekolahSiswaEdumatrix from "../home/components/AsalSekolahSiswaEdumatrix";
import ContactCs from "../home/components/ContactCs";
import Gallery from "../home/components/Gallery";
import MengapaHarusEdumatrix from "../home/components/MengapaHarusEdumatrix";
import Pengajar from "../home/components/Pengajar";
import Pilihan from "../home/components/Pilihan";
import Program from "../home/components/Program";
import Promo from "../home/components/Promo";
import TingkatPendidikan from "../home/components/TingkatPendidikan";
import KabupatenKota from "./components/KabupatenKota";

const BimbelKota = () => {
  const { kotaSlug } = useParams();
  const [kotaData, setKotaData] = useState(null);
  const isJakarta = kotaSlug?.trim().toLowerCase() === "jakarta";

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
  const baseUrl = "https://olimpiade.edumatrix-indonesia.com";

  const canonicalUrl = kotaSlug
    ? `${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${encodeURIComponent(kotaSlug)}`
    : `${baseUrl}/`;

  const imageUrl = kotaData?.foto_kota
    ? new URL(kotaData.foto_kota, "https://osn-api.edumatrix-indonesia.com/")
        .href
    : "https://olimpiade.edumatrix-indonesia.com/images/osn-thumbnail.webp";
  // --- Penyesuaian Judul dan Deskripsi disamakan dengan pola Kota ---
  const pageTitle = `Bimbel Les Privat OSN KSN IMO JISMO ISO SD SMP SMA di ${dynamicCityName} Terbaik #1`;
  const descriptionContent = `Bimbel Les Privat OSN KSN IMO JISMO ISO SD SMP SMA di ${dynamicCityName} untuk Matematika, Fisika, Kimia, Biologi, IPA, Astronomi dan bidang sains lainnya. Tersedia program intensif, tryout rutin, evaluasi berkala, dan pendampingan terarah bersama mentor berpengalaman untuk persiapan olimpiade tingkat nasional.`;
  const ogTitle = `Bimbel Les Privat OSN KSN IMO JISMO ISO SD SMP SMA di ${dynamicCityName} Terbaik #1`;
  const ogDescription = `Program Bimbel Les Privat OSN KSN IMO JISMO ISO SD SMP SMA di ${dynamicCityName}. Pembinaan Matematika, Fisika, Kimia, Biologi, IPA dan Astronomi dengan kurikulum terstruktur, mentor profesional, tryout, serta evaluasi rutin.`;
  const twitterTitle = `Bimbel Les Privat OSN KSN IMO JISMO ISO SD SMP SMA di ${dynamicCityName} Terbaik #1`;
  const twitterDescription = `Bimbel Les Privat OSN KSN IMO JISMO ISO SD SMP SMA di ${dynamicCityName} dengan pembinaan intensif, mentor berpengalaman, evaluasi rutin, dan strategi persiapan olimpiade tingkat nasional.`;

  // --- Akhir Penyesuaian ---

  const ogImageAlt = `Bimbel Les Privat OSN KSN IMO JISMO ISO SD SMP SMA di ${dynamicCityName} Terbaik #1`;

  const articleTags = [
    `bimbel les privat osn ${dynamicCityName.toLowerCase()}`,
    `bimbel osn ${dynamicCityName.toLowerCase()}`,
    `les privat osn ${dynamicCityName.toLowerCase()}`,
    `bimbel ksn ${dynamicCityName.toLowerCase()}`,
    `les privat imo ${dynamicCityName.toLowerCase()}`,
    `bimbel jismo ${dynamicCityName.toLowerCase()}`,
    `bimbel iso ${dynamicCityName.toLowerCase()}`,
    `bimbel osn sd ${dynamicCityName.toLowerCase()}`,
    `bimbel osn smp ${dynamicCityName.toLowerCase()}`,
    `bimbel osn sma ${dynamicCityName.toLowerCase()}`,
    `osn matematika ${dynamicCityName.toLowerCase()}`,
    `osn fisika ${dynamicCityName.toLowerCase()}`,
    `osn kimia ${dynamicCityName.toLowerCase()}`,
    `osn biologi ${dynamicCityName.toLowerCase()}`,
    `osn ipa ${dynamicCityName.toLowerCase()}`,
    `osn astronomi ${dynamicCityName.toLowerCase()}`,
    `bimbel olimpiade sd ${dynamicCityName.toLowerCase()}`,
    `bimbel olimpiade smp ${dynamicCityName.toLowerCase()}`,
    `bimbel olimpiade sma ${dynamicCityName.toLowerCase()}`,
    `bimbel olimpiade ${dynamicCityName.toLowerCase()}`,
    `les privat olimpiade ${dynamicCityName.toLowerCase()}`,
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
        <title>{pageTitle}</title>
        <meta name="description" content={descriptionContent} />
        <meta name="keywords" content={articleTags.join(", ")} />
        <link rel="canonical" href={canonicalUrl} />
        <meta
          name="robots"
          content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"
        />
        <meta property="og:locale" content="id_ID" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={ogTitle} />
        <meta property="og:description" content={ogDescription} />
        <meta property="og:url" content={canonicalUrl} />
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

        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={twitterTitle} />
        <meta name="twitter:description" content={twitterDescription} />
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
                    { "@type": "ListItem", "position": 1, "item": { "@id": "${baseUrl}", "name": "Home" } },
                    { "@type": "ListItem", "position": 2, "item": { "@id": "${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-terbaik", "name": "Bimbel & Les Privat Olimpiade" } },
                    { "@type": "ListItem", "position": 3, "item": { "@id": "${canonicalUrl}", "name": "Les Privat Olimpiade di ${dynamicCityName}" } }
                  ]
                },
                {
                  "@type": "EducationalOrganization",
                  "@id": "${canonicalUrl}#organization",
                  "name": "Edumatrix Indonesia",
                  "description": "Edumatrix Indonesia adalah lembaga bimbel dan les privat Olimpiade Sains Nasional (OSN), KSN, IMO, JISMO, dan ISO untuk jenjang SD, SMP, dan SMA di ${dynamicCityName}. Program mencakup Matematika, Fisika, Kimia, Biologi, IPA, dan Astronomi dengan pendampingan intensif oleh mentor berpengalaman.",
                  "url": "${baseUrl}",
                  "areaServed": "${dynamicCityName}",
                  "sameAs": ["${baseUrl}", "https://www.instagram.com/edumatrix.indonesia/", "https://www.youtube.com/@EdumatrixIndonesia"],
                  "brand": {
                    "@type": "Brand",
                    "name": "Edumatrix Indonesia",
                    "logo": "${baseUrl}/images/logo-edumatrix.webp"
                  },
                  "contactPoint": { "@type": "ContactPoint", "telephone": "+62-821-7414-4728", "contactType": "Customer Service", "areaServed": "ID", "availableLanguage": ["Indonesian", "English"] },
                  "keywords": "${articleTags.join(", ")}"
                },
                {
                  "@type": "WebPage",
                  "@id": "${canonicalUrl}#webpage",
                  "url": "${canonicalUrl}",
                  "name": "${pageTitle.replace(/<\/?[^>]+(>|$)/g, "")}",
                  "inLanguage": "id-ID",
                  "description": "${descriptionContent}",
                  "isPartOf": { "@id": "${baseUrl}" },
                  "about": { "@id": "${canonicalUrl}#organization" },
                  "mainEntity": {
                    "@type": "Service",
                    "name": "Les Privat Olimpiade (OSN/KSN) di ${dynamicCityName}",
                    "provider": { "@id": "${canonicalUrl}#organization" },
                    "serviceType": "Bimbingan Belajar Olimpiade Sains",
                    "areaServed": "${dynamicCityName}",
                    "offers": { "@type": "Offer", "priceCurrency": "IDR", "availability": "https://schema.org/InStock", "url": "${canonicalUrl}" }
                  }
                },
                {
                  "@type": "FAQPage",
                  "@id": "${canonicalUrl}#faq",
                  "mainEntity": [
                    { "@type": "Question", "name": "Apakah Les Privat Olimpiade Edumatrix dapat dijangkau di Kota ${dynamicCityName}?", "acceptedAnswer": { "@type": "Answer", "text": "Ya, Edumatrix Indonesia melayani Les Privat Tatap Muka (guru datang ke rumah) maupun Les Privat Online untuk siswa di seluruh wilayah Kota ${dynamicCityName}. Kami memastikan guru profesional tersedia di lokasi Anda." } },
                    { "@type": "Question", "name": "Bagaimana kualifikasi guru Olimpiade di ${dynamicCityName}?", "acceptedAnswer": { "@type": "Answer", "text": "Guru-guru kami adalah lulusan PTN ternama dan sebagian besar merupakan peraih medali Olimpiade Sains Nasional (OSN/KSN), memiliki strategi pengajaran yang terbukti efektif untuk kompetisi Olimpiade." } },
                    { "@type": "Question", "name": "Materi apa yang dipelajari dalam bimbingan Olimpiade?", "acceptedAnswer": { "@type": "Answer", "text": "Materi mencakup bidang-bidang kompetisi Olimpiade seperti Matematika, Fisika, Kimia, Biologi, dan bidang lainnya, disesuaikan dengan jenjang SD, SMP, atau SMA serta tingkat kesulitan OSN, KSN, IMO, dan ISO." } }
                  ]
                }
              ]
            }
          `}
        </script>
      </Helmet>

      <HeroKota kotaData={kotaData} />
      <JumlahSiswa />
      {isJakarta &&
        Array.isArray(kotaData?.schools) &&
        kotaData.schools.length > 0 && (
          <HighlightSekolahLokal
            schools={kotaData.schools.slice(0, 15)}
            namaWilayah={formattedKotaName}
          />
        )}

      <ListSiswaOSN namaWilayah={formattedKotaName} />

      <Program namaWilayah={formattedKotaName} />
      <Features />
      <YouTubeShortEmbed namaWilayah={formattedKotaName} />
      <PaketBelajarOsn namaWilayah={formattedKotaName} />

      <div>
        <div className="block md:hidden">
          <CarouselHight />
        </div>
        <div className="hidden md:block">
          <CustomCarousel />
        </div>
      </div>

      <TingkatPendidikan namaWilayah={formattedKotaName} />
      <Pilihan namaWilayah={formattedKotaName} />
      <MengapaHarusEdumatrix />
      <Pengajar namaWilayah={formattedKotaName} />
      <Gallery namaWilayah={formattedKotaName} />
      <SuccessStoryGrid namaWilayah={formattedKotaName} />
      <TestimoniOrangTua />

      <TransformationOSN namaWilayah={formattedKotaName} />
      <GoldenTicketShowcase />
      <AsalSekolahSiswaEdumatrix />
      <SekolahSiswa />
      <KabupatenKota />
      <ImpactStatisticsOSN />
      <Accordion />
      <Promo />
      <ContactCs />
      <MediaMassa />
      {/* <FomoTicker namaWilayah={dynamicCityName} /> */}
    </div>
  );
};

export default BimbelKota;
