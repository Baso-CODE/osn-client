import { lazy, Suspense, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";
import { getImageKotaBySlug } from "../../request/kota/getImageKotaBySlugRequest";

import ListSiswaOSN from "../../components/ListSiswaOSN";
import JumlahSiswa from "../home/components/JumlahSiswa";
import HeroKota from "./components/HeroKota";

const Program = lazy(() => import("../home/components/Program"));
const Features = lazy(() => import("../../components/Features"));
const YouTubeShortEmbed = lazy(
  () => import("../../components/YouTubeShortEmbed"),
);
const PaketBelajarOsn = lazy(() => import("../../components/PaketBelajar"));
const CarouselHight = lazy(() => import("../../components/CarouselHight"));
const CustomCarousel = lazy(() => import("../../components/Carousel"));
const TingkatPendidikan = lazy(
  () => import("../home/components/TingkatPendidikan"),
);
const Pilihan = lazy(() => import("../home/components/Pilihan"));
const MengapaHarusEdumatrix = lazy(
  () => import("../home/components/MengapaHarusEdumatrix"),
);
const Pengajar = lazy(() => import("../home/components/Pengajar"));
const Gallery = lazy(() => import("../home/components/Gallery"));
const SuccessStoryGrid = lazy(() => import("../../components/SucessStoryGrid"));
const TransformationOSN = lazy(
  () => import("../../components/TransformationOSN"),
);
const GoldenTicketShowcase = lazy(
  () => import("../../components/GoldenTicketShowcase"),
);
const AsalSekolahSiswaEdumatrix = lazy(
  () => import("../home/components/AsalSekolahSiswaEdumatrix"),
);
const SekolahSiswa = lazy(() => import("../../components/SekolahSiswa"));
const KabupatenKota = lazy(() => import("./components/KabupatenKota"));
const ImpactStatisticsOSN = lazy(
  () => import("../../components/StatisticOSNEdumatrix/StatisticOSNEdumatrix"),
);
const Accordion = lazy(() => import("../../components/AccordionFAQ"));
const Promo = lazy(() => import("../home/components/Promo"));
const ContactCs = lazy(() => import("../home/components/ContactCs"));
const MediaMassa = lazy(() => import("../../components/MediaMassa"));
const FomoTicker = lazy(() => import("../../components/FomoTicker"));

const SectionLoader = () => (
  <div className="w-full h-40 flex items-center justify-center">
    <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
  </div>
);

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
  const baseUrl = "https://olimpiade.edumatrix-indonesia.com";
  const canonicalUrl = kotaSlug
    ? `${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}/`
    : baseUrl;

  const imageUrl = kotaData?.foto_kota
    ? `https://node-osn.edusmart-indonesia.com/kota-images/${kotaData.foto_kota}`
    : "https://olimpiade.edumatrix-indonesia.com/images/osn-thumbnail.webp";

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
        <title>{ogTitle}</title>
        <meta name="description" content={ogDescription} />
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
                    { "@type": "ListItem", "position": 1, "item": { "@id": "${baseUrl}", "name": "Home" } },
                    { "@type": "ListItem", "position": 2, "item": { "@id": "${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-terbaik", "name": "Bimbel & Les Privat Olimpiade" } },
                    { "@type": "ListItem", "position": 3, "item": { "@id": "${canonicalUrl}", "name": "Les Privat Olimpiade di ${dynamicCityName}" } }
                  ]
                },
                {
                  "@type": "EducationalOrganization",
                  "@id": "${canonicalUrl}#organization",
                  "name": "Edumatrix Indonesia",
                  "description": "${ogDescription}",
                  "url": "${baseUrl}",
                  "areaServed": "${dynamicCityName}",
                  "sameAs": ["${baseUrl}", "https://www.instagram.com/edumatrix.indonesia/", "https://www.youtube.com/@EdumatrixIndonesia"],
                  "contactPoint": { "@type": "ContactPoint", "telephone": "+62-812-1552-3902", "contactType": "Customer Service", "areaServed": "ID", "availableLanguage": ["Indonesian", "English"] }
                },
                {
                  "@type": "WebPage",
                  "@id": "${canonicalUrl}#webpage",
                  "url": "${canonicalUrl}",
                  "name": "${ogTitle}",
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
                    "offers": { "@type": "Offer", "priceCurrency": "IDR", "availability": "https://schema.org/InStock", "url": "${canonicalUrl}" }
                  }
                },
                {
                  "@type": "FAQPage",
                  "@id": "${canonicalUrl}#faq",
                  "mainEntity": [
                    { "@type": "Question", "name": "Siapa pengajar untuk Les Privat Olimpiade di ${dynamicCityName}?", "acceptedAnswer": { "@type": "Answer", "text": "Pengajar kami adalah mentor-mentor pilihan yang merupakan Peraih Medali OSN atau alumni PTN ternama di Indonesia." } },
                    { "@type": "Question", "name": "Bidang Olimpiade apa saja yang dilayani Edumatrix di ${dynamicCityName}?", "acceptedAnswer": { "@type": "Answer", "text": "Kami melayani Matematika, Fisika, Kimia, Biologi, Komputer, Kebumian, Astronomi, dan Ekonomi untuk jenjang SD, SMP, dan SMA." } },
                    { "@type": "Question", "name": "Apakah Edumatrix melayani bimbingan online di ${dynamicCityName}?", "acceptedAnswer": { "@type": "Answer", "text": "Ya, kami menawarkan bimbingan tatap muka maupun online untuk siswa di ${dynamicCityName} dan seluruh Indonesia." } }
                  ]
                }
              ]
            }
          `}
        </script>
      </Helmet>

      <HeroKota kotaData={kotaData} />
      <JumlahSiswa />
      <ListSiswaOSN />

      <Suspense fallback={<SectionLoader />}>
        <Program />
        <Features />
        <YouTubeShortEmbed />
        <PaketBelajarOsn />

        <div>
          <div className="block md:hidden">
            <CarouselHight />
          </div>
          <div className="hidden md:block">
            <CustomCarousel />
          </div>
        </div>

        <TingkatPendidikan />
        <Pilihan />
        <MengapaHarusEdumatrix />
        <Pengajar />
        <Gallery />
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
      </Suspense>
    </div>
  );
};

export default BimbelKota;
