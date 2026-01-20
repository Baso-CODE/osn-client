import { Helmet } from "react-helmet";
import { useParams } from "react-router-dom";
import CarouselHight from "../../components/CarouselHight";
import Features from "../../components/Features";
import SekolahSiswa from "../../components/SekolahSiswa";
import AsalSekolahSiswaEdumatrix from "../home/components/AsalSekolahSiswaEdumatrix";
import ContactCs from "../home/components/ContactCs";

import { useEffect, useState } from "react";
import Accordion from "../../components/AccordionFAQ";
import CustomCarousel from "../../components/Carousel";
import GoldenTicketShowcase from "../../components/GoldenTicketShowcase";
import ListSiswaOSN from "../../components/ListSiswaOSN";
import MediaMassa from "../../components/MediaMassa";
import PaketBelajarOsn from "../../components/PaketBelajar";
import ImpactStatisticsOSN from "../../components/StatisticOSNEdumatrix/StatisticOSNEdumatrix";
import SuccessStorySlider from "../../components/SuccessStorySlider/SuccessStorySlider";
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
    "https://olimpiade.edumatrix-indonesia.com/images/images-cta.webp";

  const baseUrl = "https://olimpiade.edumatrix-indonesia.com";
  // Membangun canonical URL dengan semua slug
  const canonicalUrl =
    kotaSlug && kabupatenSlug && kecamatanSlug
      ? `${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}/${kabupatenSlug}/${kecamatanSlug}/`
      : baseUrl;

  // --- Penyesuaian Judul dan Deskripsi hanya dengan nama Kecamatan ---
  const pageTitle = `📚 Les Privat Olimpiade ${dynamicKecamatanName} • OSN IMO ISO Unggulan`;
  const descriptionContent = `Kursus Les Privat Olimpiade ${dynamicKecamatanName} Terbaik ✔️ Dibimbing GURU BERPENGALAMAN ✔️ Peraih Lisensi OSN ✔️ Garansi REPORT CARD ✍️ Daftar? Segera kunjungi situs kami...`;
  const ogTitle = `Les Privat Olimpiade ${dynamicKecamatanName} • OSN IMO ISO Unggulan`; // Tanpa emoji di OG title
  const ogDescription = `Kursus Les Privat Olimpiade ${dynamicKecamatanName} Terbaik ✔️ Dibimbing GURU BERPENGALAMAN ✔️ Peraih Lisensi OSN ✔️ Garansi REPORT CARD ✍️ Daftar? Segera kunjungi situs kami...`;
  const twitterTitle = `Les Privat Olimpiade ${dynamicKecamatanName} • OSN IMO ISO Unggulan`;
  const twitterDescription = `Kursus Les Privat Olimpiade ${dynamicKecamatanName} Terbaik ✔️ Dibimbing GURU BERPENGALAMAN ✔️ Peraih Lisensi OSN ✔️ Garansi REPORT CARD ✍️ Daftar? Segera kunjungi situs kami...`;
  // --- Akhir Penyesuaian ---

  const ogImageAlt = `les privat olimpiade ${dynamicKecamatanName}`;
  const articleTags = [
    "les privat",
    dynamicKecamatanName.toLowerCase(),
    "olimpiade",
    "bimbel",
    "ksn",
    "imo",
    "jismo",
    "iso",
    "sd",
    "smp",
    "sma",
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
          content={`bimbel di ${dynamicKecamatanName}, les privat OSN ${dynamicKecamatanName}, Olimpiade Sains Nasional ${dynamicKecamatanName}, IMO ${dynamicKecamatanName}, KSN ${dynamicKecamatanName}, bimbingan belajar ${dynamicKecamatanName}, les privat SD SMP SMA ${dynamicKecamatanName}, guru privat ${dynamicKecamatanName}, Edumatrix Indonesia ${dynamicKecamatanName}`}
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
        <meta property="og:image:width" content="800" />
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
          "description": "Edumatrix Indonesia adalah penyedia Les Privat Olimpiade (OSN, KSN, IMO, ISO) terbaik di ${dynamicKecamatanName}, ${dynamicKabupatenName}. Dibimbing oleh peraih medali olimpiade.",
          "url": "${baseUrl}",
          "areaServed": "${dynamicKecamatanName}, ${dynamicKabupatenName}", 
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
      <ListSiswaOSN />
      <Features />
      <Program />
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
      <Gallery />
      <Pengajar />
      <SuccessStorySlider />
      <TransformationOSN />
      <GoldenTicketShowcase />
      <AsalSekolahSiswaEdumatrix />
      <SekolahSiswa />
      <KelurahanList />
      <ImpactStatisticsOSN />
      <Accordion />
      <Promo />
      <ContactCs />
      <MediaMassa />
    </div>
  );
};

export default BimbelKecamatan;
