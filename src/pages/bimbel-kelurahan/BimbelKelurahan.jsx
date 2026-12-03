import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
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
import TransformationOSN from "../../components/TransformationOSN";
import YouTubeShortEmbed from "../../components/YouTubeShortEmbed";
import { getKelurahanBySlugUseSEO } from "../../request/kelurahan/getKelurahanBySlugUseSEO";
import ContactCs from "../home/components/ContactCs";
import Gallery from "../home/components/Gallery";
import JumlahSiswa from "../home/components/JumlahSiswa";
import MengapaHarusEdumatrix from "../home/components/MengapaHarusEdumatrix";
import Pengajar from "../home/components/Pengajar";
import Pilihan from "../home/components/Pilihan";
import Program from "../home/components/Program";
import Promo from "../home/components/Promo";
import TingkatPendidikan from "../home/components/TingkatPendidikan";
import HeroKelurahan from "./components/HeroKelurahan";

const BimbelKelurahan = () => {
  const { kotaSlug, kabupatenSlug, kecamatanSlug, kelurahanSlug } = useParams();
  const [dataKelurahan, setDataKelurahan] = useState(null);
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
  const dynamicKelurahanName = formatSlugToTitle(kelurahanSlug) || "Indonesia";
  useEffect(() => {
    const fetchKelurahanData = async () => {
      try {
        const result = await getKelurahanBySlugUseSEO(kelurahanSlug);

        if (result && result.data) {
          setDataKelurahan(result.data);
        } else {
          console.warn(
            "API berhasil tapi properti 'data' tidak ditemukan. Menggunakan fallback.",
          );
          setDataKelurahan(result || {});
        }
      } catch (error) {
        ``;
        console.error("Terjadi error saat fetch data kelurahan:", error); // ← Ini akan mencetak error jika API bermasalah
        setDataKelurahan({});
      }
    };

    if (kelurahanSlug) {
      fetchKelurahanData();
    } else {
      console.warn("kelurahanSlug tidak terdeteksi (undefined)");
      setDataKelurahan({});
    }
  }, [kelurahanSlug]);

  const ogTwitterImage =
    "https://olimpiade.edumatrix-indonesia.com/images/osn-thumbnail.webp";

  const baseUrl = "https://olimpiade.edumatrix-indonesia.com";

  const canonicalUrl =
    kotaSlug && kabupatenSlug && kecamatanSlug && kelurahanSlug
      ? `${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${encodeURIComponent(kotaSlug)}/${encodeURIComponent(kabupatenSlug)}/${encodeURIComponent(kecamatanSlug)}/${encodeURIComponent(kelurahanSlug)}`
      : `${baseUrl}/`;

  // --- Penyesuaian Judul dan Deskripsi hanya dengan nama kelurahan ---
  const pageTitle = `Bimbel Les Privat OSN KSN IMO JISMO ISO SD SMP SMA di ${dynamicKelurahanName} Terbaik #1`;
  const descriptionContent = `Bimbel Les Privat OSN KSN IMO JISMO ISO SD SMP SMA di ${dynamicKelurahanName} untuk Matematika, Fisika, Kimia, Biologi, IPA, Astronomi dan bidang sains lainnya. Tersedia pembinaan intensif, tryout rutin, evaluasi berkala, serta pendampingan bersama mentor berpengalaman untuk persiapan olimpiade tingkat nasional.`;

  const ogTitle = `Bimbel Les Privat OSN KSN IMO JISMO ISO SD SMP SMA di ${dynamicKelurahanName} Terbaik #1`;
  const ogDescription = `Program Bimbel Les Privat OSN KSN IMO JISMO ISO SD SMP SMA di ${dynamicKelurahanName}. Pembinaan Matematika, Fisika, Kimia, Biologi, IPA dan Astronomi dengan kurikulum terstruktur, mentor profesional, tryout, serta evaluasi rutin.`;

  const twitterTitle = `Bimbel Les Privat OSN KSN IMO JISMO ISO SD SMP SMA di ${dynamicKelurahanName} Terbaik #1`;
  const twitterDescription = `Bimbel Les Privat OSN KSN IMO JISMO ISO SD SMP SMA di ${dynamicKelurahanName} dengan pembinaan intensif, mentor berpengalaman, evaluasi rutin, dan strategi persiapan olimpiade tingkat nasional.`;

  // --- Akhir Penyesuaian ---

  const ogImageAlt = `Bimbel Les Privat OSN KSN IMO JISMO ISO SD SMP SMA di ${dynamicKelurahanName} Terbaik #1`;

  const articleTags = [
    `bimbel les privat osn ${dynamicKelurahanName.toLowerCase()}`,
    `bimbel osn ${dynamicKelurahanName.toLowerCase()}`,
    `les privat osn ${dynamicKelurahanName.toLowerCase()}`,
    `bimbel ksn ${dynamicKelurahanName.toLowerCase()}`,
    `les privat imo ${dynamicKelurahanName.toLowerCase()}`,
    `bimbel jismo ${dynamicKelurahanName.toLowerCase()}`,
    `bimbel iso ${dynamicKelurahanName.toLowerCase()}`,
    `bimbel osn sd ${dynamicKelurahanName.toLowerCase()}`,
    `bimbel osn smp ${dynamicKelurahanName.toLowerCase()}`,
    `bimbel osn sma ${dynamicKelurahanName.toLowerCase()}`,
    `osn matematika ${dynamicKelurahanName.toLowerCase()}`,
    `osn fisika ${dynamicKelurahanName.toLowerCase()}`,
    `osn kimia ${dynamicKelurahanName.toLowerCase()}`,
    `osn biologi ${dynamicKelurahanName.toLowerCase()}`,
    `osn ipa ${dynamicKelurahanName.toLowerCase()}`,
    `osn astronomi ${dynamicKelurahanName.toLowerCase()}`,
    `bimbel olimpiade sd ${dynamicKelurahanName.toLowerCase()}`,
    `bimbel olimpiade smp ${dynamicKelurahanName.toLowerCase()}`,
    `bimbel olimpiade sma ${dynamicKelurahanName.toLowerCase()}`,
    `bimbel olimpiade ${dynamicKelurahanName.toLowerCase()}`,
    `les privat olimpiade ${dynamicKelurahanName.toLowerCase()}`,
    "program persiapan olimpiade nasional",
    "mentor olimpiade berpengalaman",
    "pembinaan kompetisi sains",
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
          content={`bimbel les privat osn ${dynamicKelurahanName},
  bimbel osn ${dynamicKelurahanName},
  les privat osn ${dynamicKelurahanName},
  olimpiade sains nasional ${dynamicKelurahanName},
  bimbel ksn ${dynamicKelurahanName},
  les privat imo ${dynamicKelurahanName},
  bimbel jismo ${dynamicKelurahanName},
  bimbel iso ${dynamicKelurahanName},
  osn matematika ${dynamicKelurahanName},
  osn fisika ${dynamicKelurahanName},
  osn kimia ${dynamicKelurahanName},
  osn biologi ${dynamicKelurahanName},
  osn ipa ${dynamicKelurahanName},
  osn astronomi ${dynamicKelurahanName},
  bimbel olimpiade sd ${dynamicKelurahanName},
  bimbel olimpiade smp ${dynamicKelurahanName},
  bimbel olimpiade sma ${dynamicKelurahanName},
  les privat sd ${dynamicKelurahanName},
  les privat smp ${dynamicKelurahanName},
  les privat sma ${dynamicKelurahanName},
  program persiapan osn ${dynamicKelurahanName},
  program persiapan ksn ${dynamicKelurahanName},
  program persiapan imo ${dynamicKelurahanName},
  program persiapan jismo ${dynamicKelurahanName},
  program persiapan iso ${dynamicKelurahanName},
  guru privat olimpiade ${dynamicKelurahanName},
  bimbingan belajar terbaik ${dynamicKelurahanName},
  edumatrix indonesia ${dynamicKelurahanName}`}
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
                "name": "Olimpiade di ${dynamicKotaName}"
              }
            },
            {
              "@type": "ListItem",
              "position": 4,
              "item": {
                "@id": "${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}/${kabupatenSlug}/",
                "name": "Olimpiade di ${dynamicKabupatenName}"
              }
            },
            {
              "@type": "ListItem",
              "position": 5,
              "item": {
                "@id": "${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}/${kabupatenSlug}/${kecamatanSlug}/", 
                "name": "Olimpiade di ${dynamicKecamatanName}"
              }
            },
            {
              "@type": "ListItem",
              "position": 6,
              "item": {
                "@id": "${canonicalUrl}",
                "name": "Les Privat Olimpiade di ${dynamicKelurahanName}"
              }
            }
          ]
        },

       {
  "@type": "EducationalOrganization",
  "@id": "${canonicalUrl}#organization",
  "name": "Edumatrix Indonesia",
  "description": "Edumatrix Indonesia adalah lembaga bimbel dan les privat Olimpiade Sains Nasional (OSN), KSN, IMO, JISMO, dan ISO untuk jenjang SD, SMP, dan SMA di ${dynamicKelurahanName}. Program mencakup Matematika, Fisika, Kimia, Biologi, IPA, dan Astronomi dengan pendampingan intensif oleh mentor berpengalaman dan peraih medali olimpiade tingkat nasional maupun internasional.",
  "url": "${baseUrl}",
  "areaServed": "${dynamicKelurahanName}",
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
    "telephone": "+62-821-7414-4728",
    "contactType": "Customer Service",
    "areaServed": "ID",
    "availableLanguage": ["Indonesian","English"]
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
            "name": "Les Privat Olimpiade (OSN/KSN) di ${dynamicKelurahanName}",
            "provider": { "@id": "${canonicalUrl}#organization" },
            "serviceType": "Bimbingan Belajar Olimpiade Sains",
            "areaServed": "${dynamicKelurahanName}",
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
              "name": "Apakah Les Privat Olimpiade Edumatrix dapat dijangkau di Kelurahan ${dynamicKelurahanName}?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Ya, Edumatrix Indonesia melayani Les Privat Tatap Muka (guru datang ke rumah) maupun Les Privat Online untuk siswa di seluruh wilayah Kelurahan ${dynamicKelurahanName}. Kami memastikan guru profesional tersedia di lokasi Anda."
              }
            },
            {
              "@type": "Question",
              "name": "Bagaimana kualifikasi guru Olimpiade di ${dynamicKelurahanName}?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Guru-guru kami adalah lulusan PTN ternama dan sebagian besar merupakan peraih medali Olimpiade Sains Nasional (OSN/KSN), memiliki strategi pengajaran yang terbukti efektif untuk kompetisi Olimpiade."
              }
            },
            {
              "@type": "Question",
              "name": "Materi apa yang dipelajari dalam bimbingan Olimpiade?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Materi mencakup bidang-bidang kompetisi Olimpiade seperti Matematika, Fisika, Kimia, Biologi, dan bidang lainnya, disesuaikan dengan jenjang SD, SMP, atau SMA serta tingkat kesulitan OSN, KSN, IMO, dan ISO."
              }
            }
          ]
        }
      ]
    }
  `}
        </script>
      </Helmet>
      <HeroKelurahan dataKelurahan={dataKelurahan} />
      <JumlahSiswa />
      {/* Hanya tampil di wilayah Jakarta jika data sekolah tersedia */}
      {isJakarta &&
        Array.isArray(dataKelurahan?.schools) &&
        dataKelurahan.schools.length > 0 && (
          <HighlightSekolahLokal
            schools={dataKelurahan.schools}
            namaWilayah={dynamicKelurahanName}
          />
        )}
      <ListSiswaOSN namaWilayah={dynamicKelurahanName} />
      <SubjectExplorer namaWilayah={dynamicKelurahanName} />
      <Features />
      <Program namaWilayah={dynamicKelurahanName} />
      <YouTubeShortEmbed namaWilayah={dynamicKelurahanName} />
      <PaketBelajarOsn namaWilayah={dynamicKelurahanName} />
      <div>
        <div className=" block md:hidden">
          <CarouselHight />
        </div>
        <div className=" hidden md:block">
          <CustomCarousel />
        </div>
      </div>

      <TingkatPendidikan namaWilayah={dynamicKelurahanName} />
      <Pilihan namaWilayah={dynamicKelurahanName} />
      <MengapaHarusEdumatrix />
      <Gallery namaWilayah={dynamicKelurahanName} />
      <Pengajar namaWilayah={dynamicKelurahanName} />
      {/* <SuccessStorySlider /> */}
      <SuccessStoryGrid namaWilayah={dynamicKelurahanName} />
      <TransformationOSN namaWilayah={dynamicKelurahanName} />
      <DaftarSekolah
        schools={dataKelurahan?.schools}
        namaWilayah={dynamicKelurahanName}
      />
      <GoldenTicketShowcase />
      {/* <AsalSekolahSiswaEdumatrix /> */}
      <SekolahSiswa />
      <ImpactStatisticsOSN />
      <Accordion />
      <Promo />
      <ContactCs />
      <MediaMassa />
      {/* <FomoTicker namaWilayah={dynamicKelurahanName} /> */}
    </div>
  );
};

export default BimbelKelurahan;
