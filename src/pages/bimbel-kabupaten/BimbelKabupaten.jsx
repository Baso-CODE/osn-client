import { Helmet } from "react-helmet-async";
import ContactCs from "../home/components/ContactCs";

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Accordion from "../../components/AccordionFAQ";
import CustomCarousel from "../../components/Carousel";
import CarouselHight from "../../components/CarouselHight";
import DaftarSekolah from "../../components/DaftarSekolah";
import Features from "../../components/Features";
import GoldenTicketShowcase from "../../components/GoldenTicketShowcase";
import HighlightSekolahLokal from "../../components/HighlightSekolahLokal";
import ListSiswaOSN from "../../components/ListSiswaOSN";
import MediaMassa from "../../components/MediaMassa";
import PaketBelajarOsn from "../../components/PaketBelajar";
import SekolahSiswa from "../../components/SekolahSiswa";
import ImpactStatisticsOSN from "../../components/StatisticOSNEdumatrix/StatisticOSNEdumatrix";
import SubjectExplorer from "../../components/SubjectExplorer";
import SuccessStoryGrid from "../../components/SucessStoryGrid";
import TestimoniOrangTua from "../../components/TestimoniOrtu";
import TransformationOSN from "../../components/TransformationOSN";
import YouTubeShortEmbed from "../../components/YouTubeShortEmbed";
import { getKabupatenKotaBySlugUseSEO } from "../../request/kabupaten/geKotaKabupatenBySlugUseSEO";
import Gallery from "../home/components/Gallery";
import JumlahSiswa from "../home/components/JumlahSiswa";
import MengapaHarusEdumatrix from "../home/components/MengapaHarusEdumatrix";
import Pengajar from "../home/components/Pengajar";
import Pilihan from "../home/components/Pilihan";
import Program from "../home/components/Program";
import Promo from "../home/components/Promo";
import TingkatPendidikan from "../home/components/TingkatPendidikan";
import HeroKabupaten from "./components/HeroKabupaten";
import KecamatanList from "./components/ListKecamatan";

const BimbelKabupaten = () => {
  const { kotaSlug, kabupatenSlug } = useParams();
  const isJakarta = kotaSlug?.trim().toLowerCase() === "jakarta";
  const [kotaKabupatenData, setKotaKabupatenData] = useState(null);

  const formatSlugToTitle = (slug) => {
    return slug
      ? slug
          .split("-")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ")
      : "";
  };

  const dynamicKotaName = formatSlugToTitle(kotaSlug) || "Indonesia"; // Tetap ambil untuk breadcrumb
  const dynamicKabupatenName = formatSlugToTitle(kabupatenSlug) || "Indonesia";

  useEffect(() => {
    const fetchKabupatenData = async () => {
      try {
        const result = await getKabupatenKotaBySlugUseSEO(kabupatenSlug);
        setKotaKabupatenData(result.data);
      } catch (error) {
        console.error("Error fetching kabupaten data:", error);
        setKotaKabupatenData({});
      }
    };

    if (kabupatenSlug) {
      fetchKabupatenData();
    } else {
      setKotaKabupatenData({});
    }
  }, [kabupatenSlug]);

  const ogTwitterImage =
    "https://olimpiade.edumatrix-indonesia.com/images/osn-thumbnail.webp";

  const baseUrl = "https://olimpiade.edumatrix-indonesia.com";

  const canonicalUrl =
    kotaSlug && kabupatenSlug
      ? `${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${encodeURIComponent(kotaSlug)}/${encodeURIComponent(kabupatenSlug)}`
      : `${baseUrl}/`;

  // --- Penyesuaian Judul dan Deskripsi hanya dengan nama Kabupaten ---
  const pageTitle = `Bimbel Les Privat OSN KSN IMO JISMO SD SMP SMA di ${dynamicKabupatenName} Terbaik #1`;
  const descriptionContent = `Bimbel Les Privat OSN KSN IMO JISMO SD SMP SMA di ${dynamicKabupatenName} dengan program intensif, tryout rutin, evaluasi berkala, dan pendampingan terarah. Dibimbing mentor berpengalaman untuk persiapan olimpiade tingkat kabupaten, provinsi, hingga nasional.`;
  const ogTitle = `Bimbel Les Privat OSN KSN IMO JISMO SD SMP SMA di ${dynamicKabupatenName} Terbaik #1`;
  const ogDescription = `Program Bimbel Les Privat OSN KSN IMO JISMO SD SMP SMA di ${dynamicKabupatenName}. Pembinaan terstruktur bersama mentor berpengalaman, tryout, evaluasi rutin, dan strategi persiapan olimpiade tingkat nasional.`;
  const twitterTitle = `Bimbel Les Privat OSN KSN IMO JISMO SD SMP SMA di ${dynamicKabupatenName} Terbaik #1`;
  const twitterDescription = `Bimbel Les Privat OSN KSN IMO JISMO SD SMP SMA di ${dynamicKabupatenName} dengan program intensif, mentor berpengalaman, evaluasi rutin, dan pendampingan menuju olimpiade tingkat nasional.`;
  const ogImageAlt = `Bimbel Les Privat OSN KSN IMO JISMO SD SMP SMA di ${dynamicKabupatenName} Terbaik #1`;

  const articleTags = [
    `bimbel les privat osn ${dynamicKabupatenName.toLowerCase()}`,
    `bimbel osn ${dynamicKabupatenName.toLowerCase()}`,
    `les privat osn ${dynamicKabupatenName.toLowerCase()}`,
    `bimbel ksn ${dynamicKabupatenName.toLowerCase()}`,
    `les privat imo ${dynamicKabupatenName.toLowerCase()}`,
    `bimbel jismo ${dynamicKabupatenName.toLowerCase()}`,
    `bimbel iso ${dynamicKabupatenName.toLowerCase()}`,
    `bimbel osn sd ${dynamicKabupatenName.toLowerCase()}`,
    `bimbel osn smp ${dynamicKabupatenName.toLowerCase()}`,
    `bimbel osn sma ${dynamicKabupatenName.toLowerCase()}`,
    `osn matematika ${dynamicKabupatenName.toLowerCase()}`,
    `osn fisika ${dynamicKabupatenName.toLowerCase()}`,
    `osn ipa ${dynamicKabupatenName.toLowerCase()}`,
    `osn astronomi ${dynamicKabupatenName.toLowerCase()}`,
    `osn kimia ${dynamicKabupatenName.toLowerCase()}`,
    `osn biologi ${dynamicKabupatenName.toLowerCase()}`,
    `bimbel olimpiade sd ${dynamicKabupatenName.toLowerCase()}`,
    `bimbel olimpiade smp ${dynamicKabupatenName.toLowerCase()}`,
    `bimbel olimpiade sma ${dynamicKabupatenName.toLowerCase()}`,
    `bimbel olimpiade ${dynamicKabupatenName.toLowerCase()}`,
    "program persiapan olimpiade nasional",
    "mentor olimpiade berpengalaman",
    "edumatrix indonesia",
  ];
  return (
    <div className="overflow-hidden">
      <Helmet>
        {/* Basic SEO Meta Tags */}
        <title>{pageTitle}</title>
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="article" />
        <link rel="canonical" href={canonicalUrl} />
        <meta name="description" content={descriptionContent} />
        <meta
          name="keywords"
          content={`bimbel les privat osn ${dynamicKabupatenName},
  bimbel osn ${dynamicKabupatenName},
  les privat osn ${dynamicKabupatenName},
  olimpiade sains nasional ${dynamicKabupatenName},
  bimbel ksn ${dynamicKabupatenName},
  les privat imo ${dynamicKabupatenName},
  bimbel jismo ${dynamicKabupatenName},
  bimbel iso ${dynamicKabupatenName},
  osn matematika ${dynamicKabupatenName},
  osn fisika ${dynamicKabupatenName},
  osn kimia ${dynamicKabupatenName},
  osn biologi ${dynamicKabupatenName},
  osn ipa ${dynamicKabupatenName},
  osn astronomi ${dynamicKabupatenName},
  bimbel olimpiade sd ${dynamicKabupatenName},
  bimbel olimpiade smp ${dynamicKabupatenName},
  bimbel olimpiade sma ${dynamicKabupatenName},
  les privat sd ${dynamicKabupatenName},
  les privat smp ${dynamicKabupatenName},
  les privat sma ${dynamicKabupatenName},
  program persiapan osn ${dynamicKabupatenName},
  program persiapan ksn ${dynamicKabupatenName},
  program persiapan imo ${dynamicKabupatenName},
  program persiapan jismo ${dynamicKabupatenName},
  program persiapan iso ${dynamicKabupatenName},
  guru privat olimpiade ${dynamicKabupatenName},
  bimbingan belajar terbaik ${dynamicKabupatenName},
  edumatrix indonesia ${dynamicKabupatenName}`}
        />
        <meta
          name="robots"
          content="follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large"
        />

        {/* Open Graph Tags (for social media sharing) */}
        <meta property="og:title" content={ogTitle} />
        <meta property="og:description" content={ogDescription} />
        <meta property="og:image" content={ogTwitterImage} />
        <meta property="og:image:secure_url" content={ogTwitterImage} />
        <meta property="og:image:width" content="600" />
        <meta property="og:image:height" content="600" />
        <meta property="og:image:alt" content={ogImageAlt} />
        <meta property="og:image:type" content="image/webp" />
        <meta property="og:locale" content="id_ID" />
        {articleTags.map((tag) => (
          <meta key={tag} property="og:article:tag" content={tag} />
        ))}
        <meta property="article:section" content="Olimpiade" />

        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={twitterTitle} />
        <meta name="twitter:description" content={twitterDescription} />
        <meta name="twitter:image" content={ogTwitterImage} />

        {/* Schema Markup (JSON-LD) - BreadcrumbList */}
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
                "@id": "${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}/",
                "name": "Bimbel Olimpiade di ${dynamicKotaName}"
              }
            },
            {
              "@type": "ListItem",
              "position": 4,
              "item": {
                "@id": "${canonicalUrl}",
                "name": "Les Privat Olimpiade di ${dynamicKabupatenName}"
              }
            }
          ]
        },

        {
  "@type": "EducationalOrganization",
  "@id": "${canonicalUrl}#organization",
  "name": "Edumatrix Indonesia",
  "description": "Edumatrix Indonesia adalah lembaga bimbel dan les privat Olimpiade Sains Nasional (OSN), KSN, IMO, JISMO, dan ISO untuk jenjang SD, SMP, dan SMA di ${dynamicKabupatenName}. Program pembinaan mencakup Matematika, Fisika, Kimia, Biologi, IPA, dan Astronomi dengan kurikulum intensif, tryout berkala, serta pendampingan oleh mentor berpengalaman dan peraih medali olimpiade tingkat nasional maupun internasional.",
  "url": "${baseUrl}",
  "areaServed": "${dynamicKabupatenName}",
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
    "telephone": "+62-857-1221-7876",
    "contactType": "Customer Service",
    "areaServed": "ID",
    "availableLanguage": ["Indonesian", "English"]
  },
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
            "name": "Les Privat Olimpiade (OSN/KSN) di ${dynamicKabupatenName}",
            "provider": { "@id": "${canonicalUrl}#organization" },
            "serviceType": "Bimbingan Belajar Olimpiade Sains",
            "areaServed": "${dynamicKabupatenName}",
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
              "name": "Bagaimana cara mendaftar Les Privat Olimpiade di ${dynamicKabupatenName}?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Anda bisa mendaftar dengan menghubungi Customer Service Edumatrix Indonesia melalui WhatsApp yang tertera di website. Kami akan memproses pendaftaran dan mencocokkan tutor terbaik di wilayah ${dynamicKabupatenName}."
              }
            },
            {
              "@type": "Question",
              "name": "Jenjang pendidikan apa saja yang dilayani Edumatrix di ${dynamicKabupatenName}?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Kami melayani bimbingan Olimpiade untuk siswa SD, SMP, dan SMA/Sederajat di ${dynamicKabupatenName}, mempersiapkan mereka dari tingkat sekolah, kabupaten, hingga nasional."
              }
            },
            {
              "@type": "Question",
              "name": "Apakah tutor dapat datang ke rumah siswa di ${dynamicKabupatenName}?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Ya, kami menawarkan opsi Les Privat Tatap Muka (guru datang ke rumah) maupun Les Privat Online. Pilihan ini disesuaikan dengan ketersediaan guru di area ${dynamicKabupatenName} dan preferensi siswa."
              }
            }
          ]
        }
      ]
    }
  `}
        </script>
      </Helmet>
      <HeroKabupaten kotaKabupatenData={kotaKabupatenData} />
      <JumlahSiswa />
      {/* Hanya tampil untuk wilayah Jakarta yang mempunyai data sekolah */}
      {isJakarta &&
        Array.isArray(kotaKabupatenData?.schools) &&
        kotaKabupatenData.schools.length > 0 && (
          <HighlightSekolahLokal
            schools={kotaKabupatenData.schools.slice(0, 15)}
            namaWilayah={dynamicKabupatenName}
          />
        )}
      <ListSiswaOSN namaWilayah={dynamicKabupatenName} />
      <SubjectExplorer namaWilayah={dynamicKabupatenName} />

      <Program namaWilayah={dynamicKabupatenName} />
      <Features />
      <YouTubeShortEmbed namaWilayah={dynamicKabupatenName} />
      <PaketBelajarOsn namaWilayah={dynamicKabupatenName} />
      <div>
        <div className=" block md:hidden">
          <CarouselHight />
        </div>
        <div className=" hidden md:block">
          <CustomCarousel />
        </div>
      </div>
      <TingkatPendidikan namaWilayah={dynamicKabupatenName} />
      <Pilihan namaWilayah={dynamicKabupatenName} />
      <MengapaHarusEdumatrix />
      <Pengajar namaWilayah={dynamicKabupatenName} />
      <Gallery namaWilayah={dynamicKabupatenName} />
      {/* <SuccessStorySlider /> */}
      <SuccessStoryGrid namaWilayah={dynamicKabupatenName} />
      <TestimoniOrangTua />
      <TransformationOSN namaWilayah={dynamicKabupatenName} />
      <DaftarSekolah
        schools={kotaKabupatenData?.schools}
        namaWilayah={dynamicKabupatenName}
      />
      <GoldenTicketShowcase />
      {/* <AsalSekolahSiswaEdumatrix /> */}
      <SekolahSiswa />
      <KecamatanList />

      <ImpactStatisticsOSN />
      <Accordion />
      <Promo />
      <ContactCs />
      <MediaMassa />
      {/* <FomoTicker namaWilayah={dynamicKabupatenName} /> */}
    </div>
  );
};

export default BimbelKabupaten;
