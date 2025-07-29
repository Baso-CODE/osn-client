import { Helmet } from "react-helmet";
import AsalSekolahSiswaEdumatrix from "../home/components/AsalSekolahSiswaEdumatrix";
import ContactCs from "../home/components/ContactCs";

import MengapaHarusEdumatrix from "../home/components/MengapaHarusEdumatrix";
import Pengajar from "../home/components/Pengajar";
import Pilihan from "../home/components/Pilihan";
import Program from "../home/components/Program";
import Promo from "../home/components/Promo";
import TingkatPendidikan from "../home/components/TingkatPendidikan";
import HeroKabupaten from "./components/HeroKabupaten";
import KecamatanList from "./components/ListKecamatan";
import { useParams } from "react-router-dom";
import Features from "../../components/Features";
import CarouselHight from "../../components/CarouselHight";
import SekolahSiswa from "../../components/SekolahSiswa";
import MediaMassa from "../../components/MediaMassa";
import { useEffect } from "react";
import { getKabupatenKotaBySlugUseSEO } from "../../request/kabupaten/geKotaKabupatenBySlugUseSEO";
import { useState } from "react";
import JumlahSiswa from "../home/components/JumlahSiswa";
import Gallery from "../home/components/Gallery";
import SuccessStorySlider from "../../components/SuccessStorySlider/SuccessStorySlider";
import GoldenTicketShowcase from "../../components/GoldenTicketShowcase";
import CustomCarousel from "../../components/Carousel";
import ImpactStatisticsOSN from "../../components/StatisticOSNEdumatrix/StatisticOSNEdumatrix";
import Accordion from "../../components/AccordionFAQ";
import YouTubeShortEmbed from "../../components/YouTubeShortEmbed";

const BimbelKabupaten = () => {
  const { kotaSlug, kabupatenSlug } = useParams();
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
    "https://olimpiade.edumatrix-indonesia.com/images/images-cta.webp";

  const baseUrl = "https://olimpiade.edumatrix-indonesia.com";
  const canonicalUrl =
    kabupatenSlug && kotaSlug
      ? `${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}/${kabupatenSlug}/`
      : baseUrl;

  // --- Penyesuaian Judul dan Deskripsi hanya dengan nama Kabupaten ---
  const pageTitle = `📚 Les Privat Olimpiade ${dynamicKabupatenName} • OSN IMO ISO Unggulan`;
  const descriptionContent = `Kursus Les Privat Olimpiade ${dynamicKabupatenName} Terbaik ✔️ Dibimbing GURU BERPENGALAMAN ✔️ Peraih Lisensi OSN ✔️ Garansi REPORT CARD ✍️ Daftar? Segera kunjungi situs kami...`;
  const ogTitle = `Les Privat Olimpiade ${dynamicKabupatenName} • OSN IMO ISO Unggulan`; // Tidak ada emoji di OG title
  const ogDescription = `Kursus Les Privat Olimpiade ${dynamicKabupatenName} Terbaik ✔️ Dibimbing GURU BERPENGALAMAN ✔️ Peraih Lisensi OSN ✔️ Garansi REPORT CARD ✍️ Daftar? Segera kunjungi situs kami...`;
  const twitterTitle = `Les Privat Olimpiade ${dynamicKabupatenName} • OSN IMO ISO Unggulan`;
  const twitterDescription = `Kursus Les Privat Olimpiade ${dynamicKabupatenName} Terbaik ✔️ Dibimbing GURU BERPENGALAMAN ✔️ Peraih Lisensi OSN ✔️ Garansi REPORT CARD ✍️ Daftar? Segera kunjungi situs kami...`;
  // --- Akhir Penyesuaian ---

  const ogImageAlt = `les privat olimpiade ${dynamicKabupatenName}`;
  const articleTags = [
    "les privat",
    dynamicKabupatenName.toLowerCase(),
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
          content={`bimbel di ${dynamicKabupatenName}, les privat OSN ${dynamicKabupatenName}, Olimpiade Sains Nasional ${dynamicKabupatenName}, IMO ${dynamicKabupatenName}, KSN ${dynamicKabupatenName}, bimbingan belajar ${dynamicKabupatenName}, les privat SD SMP SMA ${dynamicKabupatenName}, guru privat ${dynamicKabupatenName}, Edumatrix Indonesia ${dynamicKabupatenName}`}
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
                        "@id": "${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}/",
                        "name": "${dynamicKotaName}"
                      }
                    },
                    {
                      "@type": "ListItem",
                      "position": "3",
                      "item": {
                        "@id": "${canonicalUrl}",
                        "name": "${pageTitle.replace(/<\/?[^>]+(>|$)/g, "")}"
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
      <Program />
      <TingkatPendidikan />
      <Pilihan />
      <MengapaHarusEdumatrix />
      <Pengajar />
      <Gallery />
      <SuccessStorySlider />
      <GoldenTicketShowcase />
      <AsalSekolahSiswaEdumatrix />
      <SekolahSiswa />
      <KecamatanList />
      <ImpactStatisticsOSN />
      <Accordion />
      <Promo />
      <ContactCs />
      <MediaMassa />
    </div>
  );
};

export default BimbelKabupaten;
