import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";
import CarouselHight from "../../components/CarouselHight";
import Features from "../../components/Features";
import SekolahSiswa from "../../components/SekolahSiswa";
import ContactCs from "../home/components/ContactCs";

import { useEffect, useState } from "react";
import Accordion from "../../components/AccordionFAQ";
import CustomCarousel from "../../components/Carousel";
import DaftarSekolah from "../../components/DaftarSekolah";
import GoldenTicketShowcase from "../../components/GoldenTicketShowcase";
import HighlightSekolahLokal from "../../components/HighlightSekolahLokal";
import ListSiswaOSN from "../../components/ListSiswaOSN";
import MediaMassa from "../../components/MediaMassa";
import PaketBelajarOsn from "../../components/PaketBelajar";
import ImpactStatisticsOSN from "../../components/StatisticOSNEdumatrix/StatisticOSNEdumatrix";
import SubjectExplorer from "../../components/SubjectExplorer";
import SuccessStoryGrid from "../../components/SucessStoryGrid";
import TestimoniOrangTua from "../../components/TestimoniOrtu";
import TransformationOSN from "../../components/TransformationOSN";
import YouTubeShortEmbed from "../../components/YouTubeShortEmbed";
import { getKecamatanBySlugUseSEO } from "../../request/kecamatan/getKecamatanBySlugUseSEO";
import Gallery from "../home/components/Gallery";
import JumlahSiswa from "../home/components/JumlahSiswa";
import MengapaHarusEdumatrix from "../home/components/MengapaHarusEdumatrix";
import Pengajar from "../home/components/Pengajar";
import Pilihan from "../home/components/Pilihan";
import Program from "../home/components/Program";
import Promo from "../home/components/Promo";
import TingkatPendidikan from "../home/components/TingkatPendidikan";
import HeroKecamatan from "./components/HeroKecamatan";
import KelurahanList from "./components/ListKelurahan";

const BimbelKecamatan = () => {
  const { kotaSlug, kabupatenSlug, kecamatanSlug } = useParams();
  const [dataKecamatan, setDataKecamatan] = useState(null);
  const isJakarta = kotaSlug?.trim().toLowerCase() === "jakarta";

  const formatSlugToTitle = (slug) => {
    return slug
      ? slug
          .split("-")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ")
      : "";
  };

  const dynamicKotaName = formatSlugToTitle(kotaSlug) || "Indonesia";
  const dynamicKabupatenName = formatSlugToTitle(kabupatenSlug) || "Indonesia";
  const dynamicKecamatanName = formatSlugToTitle(kecamatanSlug) || "Indonesia";

  useEffect(() => {
    const fetchKecamatanData = async () => {
      try {
        const result = await getKecamatanBySlugUseSEO(kecamatanSlug);
        setDataKecamatan(result.data);
      } catch (error) {
        console.error("Error fetching kecamatan data:", error);
        setDataKecamatan({});
      }
    };

    if (kecamatanSlug) {
      fetchKecamatanData();
    } else {
      setDataKecamatan({});
    }
  }, [kecamatanSlug]);

  const ogTwitterImage =
    "https://olimpiade.edumatrix-indonesia.com/images/osn-thumbnail.webp";

  const baseUrl = "https://olimpiade.edumatrix-indonesia.com";

  const canonicalUrl =
    kotaSlug && kabupatenSlug && kecamatanSlug
      ? `${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${encodeURIComponent(kotaSlug)}/${encodeURIComponent(kabupatenSlug)}/${encodeURIComponent(kecamatanSlug)}`
      : `${baseUrl}/`;

  const pageTitle = `Bimbel Les Privat OSN KSN IMO JISMO SD SMP SMA di ${dynamicKecamatanName} Terbaik #1`;
  const descriptionContent = `Bimbel Les Privat OSN KSN IMO JISMO SD SMP SMA di ${dynamicKecamatanName} untuk Matematika, Fisika, Kimia, Biologi, IPA, Astronomi dan bidang sains lainnya. Dibimbing mentor berpengalaman dengan kurikulum intensif, tryout rutin, evaluasi berkala, serta pendampingan terarah untuk persiapan olimpiade tingkat nasional.`;
  const ogTitle = `Bimbel Les Privat OSN KSN IMO JISMO SD SMP SMA di ${dynamicKecamatanName} Terbaik #1`;
  const ogDescription = `Program Bimbel Les Privat OSN KSN IMO JISMO SD SMP SMA di ${dynamicKecamatanName} untuk Matematika, Fisika, Kimia, Biologi, IPA dan Astronomi. Pembinaan intensif bersama mentor profesional, evaluasi rutin, dan strategi belajar terarah.`;
  const twitterTitle = `Bimbel Les Privat OSN KSN IMO JISMO SD SMP SMA di ${dynamicKecamatanName} Terbaik #1`;
  const twitterDescription = `Bimbel Les Privat OSN KSN IMO JISMO SD SMP SMA di ${dynamicKecamatanName} dengan pembinaan Matematika, Fisika, IPA, Astronomi dan sains lainnya. Program intensif dengan mentor berpengalaman dan strategi persiapan olimpiade.`;
  const ogImageAlt = `Bimbel Les Privat OSN KSN IMO JISMO SD SMP SMA di ${dynamicKecamatanName} Terbaik #1`;

  const articleTags = [
    `bimbel les privat osn ${dynamicKecamatanName.toLowerCase()}`,
    `bimbel osn ${dynamicKecamatanName.toLowerCase()}`,
    `les privat osn ${dynamicKecamatanName.toLowerCase()}`,
    `bimbel ksn ${dynamicKecamatanName.toLowerCase()}`,
    `les privat imo ${dynamicKecamatanName.toLowerCase()}`,
    `bimbel jismo ${dynamicKecamatanName.toLowerCase()}`,
    `bimbel iso ${dynamicKecamatanName.toLowerCase()}`,

    `osn matematika ${dynamicKecamatanName.toLowerCase()}`,
    `osn fisika ${dynamicKecamatanName.toLowerCase()}`,
    `osn kimia ${dynamicKecamatanName.toLowerCase()}`,
    `osn biologi ${dynamicKecamatanName.toLowerCase()}`,
    `osn ipa ${dynamicKecamatanName.toLowerCase()}`,
    `osn astronomi ${dynamicKecamatanName.toLowerCase()}`,

    `bimbel olimpiade sd ${dynamicKecamatanName.toLowerCase()}`,
    `bimbel olimpiade smp ${dynamicKecamatanName.toLowerCase()}`,
    `bimbel olimpiade sma ${dynamicKecamatanName.toLowerCase()}`,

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
          content={`bimbel les privat osn ${dynamicKecamatanName},
  bimbel osn ${dynamicKecamatanName},
  les privat osn ${dynamicKecamatanName},
  olimpiade sains nasional ${dynamicKecamatanName},
  bimbel ksn ${dynamicKecamatanName},
  les privat imo ${dynamicKecamatanName},
  bimbel jismo ${dynamicKecamatanName},
  bimbel iso ${dynamicKecamatanName},
  osn matematika ${dynamicKecamatanName},
  osn fisika ${dynamicKecamatanName},
  osn kimia ${dynamicKecamatanName},
  osn biologi ${dynamicKecamatanName},
  osn ipa ${dynamicKecamatanName},
  osn astronomi ${dynamicKecamatanName},
  bimbel olimpiade sd ${dynamicKecamatanName},
  bimbel olimpiade smp ${dynamicKecamatanName},
  bimbel olimpiade sma ${dynamicKecamatanName},
  les privat sd ${dynamicKecamatanName},
  les privat smp ${dynamicKecamatanName},
  les privat sma ${dynamicKecamatanName},
  program persiapan osn ${dynamicKecamatanName},
  program persiapan ksn ${dynamicKecamatanName},
  program persiapan imo ${dynamicKecamatanName},
  program persiapan jismo ${dynamicKecamatanName},
  program persiapan iso ${dynamicKecamatanName},
  guru privat olimpiade ${dynamicKecamatanName},
  bimbingan belajar terbaik ${dynamicKecamatanName},
  edumatrix indonesia ${dynamicKecamatanName}`}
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
                "@id": "${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}/${kabupatenSlug}/",
                "name": "Bimbel Olimpiade di ${dynamicKabupatenName}"
              }
            },
            {
              "@type": "ListItem",
              "position": 5,
              "item": {
                "@id": "${canonicalUrl}",
                "name": "Les Privat Olimpiade di ${dynamicKecamatanName}"
              }
            }
          ]
        },

    {
  "@type": "EducationalOrganization",
  "@id": "${canonicalUrl}#organization",
  "name": "Edumatrix Indonesia",
  "description": "Edumatrix Indonesia adalah lembaga bimbel dan les privat Olimpiade Sains Nasional (OSN), KSN, IMO, JISMO, dan ISO untuk jenjang SD, SMP, dan SMA di ${dynamicKecamatanName}. Program pembinaan meliputi Matematika, Fisika, Kimia, Biologi, IPA, dan Astronomi dengan sistem belajar intensif, tryout rutin, serta pendampingan langsung oleh mentor berpengalaman dan peraih medali olimpiade tingkat nasional maupun internasional.",
  "url": "${baseUrl}",
  "areaServed": "${dynamicKecamatanName}",
  "sameAs": [
    "${baseUrl}",
    "https://www.instagram.com/edumatrix.indonesia/",
    "https://www.youtube.com/@EdumatrixIndonesia"
  ],
  "brand": {
    "@type": "Brand",
    "name": "Edumatrix Indonesia",
    "logo": "${baseUrl}/images/logo-edumatrix.webp"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+62-857-2454-3040",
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
            "name": "Les Privat Olimpiade (OSN/KSN) di ${dynamicKecamatanName}, ${dynamicKabupatenName}",
            "provider": { "@id": "${canonicalUrl}#organization" },
            "serviceType": "Bimbingan Belajar Olimpiade Sains",
            "areaServed": "${dynamicKecamatanName}, ${dynamicKabupatenName}",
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
              "name": "Apakah Les Privat Olimpiade tersedia di seluruh area ${dynamicKecamatanName}?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Ya, Edumatrix Indonesia melayani Les Privat Tatap Muka (guru datang ke rumah) maupun Les Privat Online untuk siswa di seluruh wilayah ${dynamicKecamatanName}. Silakan konsultasikan alamat lengkap Anda dengan CS kami."
              }
            },
            {
              "@type": "Question",
              "name": "Berapa biaya Les Privat Olimpiade di ${dynamicKecamatanName}?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Biaya privat sangat fleksibel dan tergantung pada jenjang siswa, bidang studi Olimpiade yang diambil, dan paket pertemuan yang dipilih. Silakan hubungi Customer Service kami untuk mendapatkan rincian biaya yang berlaku di ${dynamicKecamatanName}."
              }
            },
            {
              "@type": "Question",
              "name": "Apakah ada program Garansi Medali untuk Bimbel Olimpiade di ${dynamicKecamatanName}?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Kami fokus pada peningkatan kualitas belajar siswa dan memiliki program bimbingan intensif yang dirancang oleh peraih medali OSN/KSN. Garansi kami berupa peningkatan pemahaman materi dan laporan kemajuan (Report Card) yang transparan, bukan garansi kelulusan absolut, karena prestasi juga bergantung pada dedikasi siswa."
              }
            }
          ]
        }
      ]
    }
  `}
        </script>
      </Helmet>
      <HeroKecamatan dataKecamatan={dataKecamatan} />
      <JumlahSiswa />
      {/* Highlight sekolah hanya tampil untuk wilayah Jakarta yang memiliki data */}
      {isJakarta &&
        Array.isArray(dataKecamatan?.schools) &&
        dataKecamatan.schools.length > 0 && (
          <HighlightSekolahLokal
            schools={dataKecamatan.schools}
            namaWilayah={dynamicKecamatanName}
          />
        )}
      <ListSiswaOSN namaWilayah={dynamicKecamatanName} />
      <SubjectExplorer namaWilayah={dynamicKecamatanName} />

      <Features />
      <Program namaWilayah={dynamicKecamatanName} />
      <YouTubeShortEmbed namaWilayah={dynamicKecamatanName} />
      <PaketBelajarOsn namaWilayah={dynamicKecamatanName} />
      <div>
        <div className=" block md:hidden">
          <CarouselHight />
        </div>
        <div className=" hidden md:block">
          <CustomCarousel />
        </div>
      </div>
      <TingkatPendidikan namaWilayah={dynamicKecamatanName} />
      <Pilihan namaWilayah={dynamicKecamatanName} />
      <MengapaHarusEdumatrix />
      <Gallery namaWilayah={dynamicKecamatanName} />
      <Pengajar namaWilayah={dynamicKecamatanName} />
      {/* <SuccessStorySlider /> */}
      <SuccessStoryGrid namaWilayah={dynamicKecamatanName} />
      <TestimoniOrangTua />

      <TransformationOSN namaWilayah={dynamicKecamatanName} />
      <DaftarSekolah
        schools={dataKecamatan?.schools}
        namaWilayah={dynamicKecamatanName}
      />
      <GoldenTicketShowcase />
      {/* <AsalSekolahSiswaEdumatrix /> */}
      <SekolahSiswa />
      <KelurahanList />
      <ImpactStatisticsOSN />
      <Accordion />
      <Promo />
      <ContactCs />
      <MediaMassa />
      {/* <FomoTicker namaWilayah={dynamicKecamatanName} /> */}
    </div>
  );
};

export default BimbelKecamatan;
