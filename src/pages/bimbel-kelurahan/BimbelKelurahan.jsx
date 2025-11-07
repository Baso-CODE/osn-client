import { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { useParams } from "react-router-dom";
import Accordion from "../../components/AccordionFAQ";
import CustomCarousel from "../../components/Carousel";
import CarouselHight from "../../components/CarouselHight";
import Features from "../../components/Features";
import GoldenTicketShowcase from "../../components/GoldenTicketShowcase";
import MediaMassa from "../../components/MediaMassa";
import SekolahSiswa from "../../components/SekolahSiswa";
import ImpactStatisticsOSN from "../../components/StatisticOSNEdumatrix/StatisticOSNEdumatrix";
import SuccessStorySlider from "../../components/SuccessStorySlider/SuccessStorySlider";
import YouTubeShortEmbed from "../../components/YouTubeShortEmbed";
import { getKelurahanBySlugUseSEO } from "../../request/kelurahan/getKelurahanBySlugUseSEO";
import AsalSekolahSiswaEdumatrix from "../home/components/AsalSekolahSiswaEdumatrix";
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
import PaketBelajarOsn from "../../components/PaketBelajar";
import ListSiswaOSN from "../../components/ListSiswaOSN";

const BimbelKelurahan = () => {
  const { kotaSlug, kabupatenSlug, kecamatanSlug, kelurahanSlug } = useParams();
  const [dataKelurahan, setDataKelurahan] = useState(null);
  console.log("ini adalah data kelurahan saya", dataKelurahan);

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
    const fetchKecamatanData = async () => {
      try {
        const result = await getKelurahanBySlugUseSEO(kelurahanSlug);
        setDataKelurahan(result.data);
      } catch (error) {
        console.error("Error fetching kelurahan data:", error);
        setDataKelurahan({});
      }
    };

    if (kelurahanSlug) {
      fetchKecamatanData();
    } else {
      setDataKelurahan({});
    }
  }, [kelurahanSlug]);

  const ogTwitterImage =
    "https://olimpiade.edumatrix-indonesia.com/images/images-cta.webp";

  const baseUrl = "https://olimpiade.edumatrix-indonesia.com";
  // Membangun canonical URL dengan semua slug
  const canonicalUrl =
    kotaSlug && kabupatenSlug && kecamatanSlug && kelurahanSlug
      ? `${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}/${kabupatenSlug}/${kecamatanSlug}/${kelurahanSlug}`
      : baseUrl;

  // --- Penyesuaian Judul dan Deskripsi hanya dengan nama Kecamatan ---
  const pageTitle = `📚 Les Privat Olimpiade ${dynamicKelurahanName} • OSN IMO ISO Unggulan`;
  const descriptionContent = `Kursus Les Privat Olimpiade ${dynamicKelurahanName} Terbaik ✔️ Dibimbing GURU BERPENGALAMAN ✔️ Peraih Lisensi OSN ✔️ Garansi REPORT CARD ✍️ Daftar? Segera kunjungi situs kami...`;
  const ogTitle = `Les Privat Olimpiade ${dynamicKelurahanName} • OSN IMO ISO Unggulan`;
  const ogDescription = `Kursus Les Privat Olimpiade ${dynamicKelurahanName} Terbaik ✔️ Dibimbing GURU BERPENGALAMAN ✔️ Peraih Lisensi OSN ✔️ Garansi REPORT CARD ✍️ Daftar? Segera kunjungi situs kami...`;
  const twitterTitle = `Les Privat Olimpiade ${dynamicKelurahanName} • OSN IMO ISO Unggulan`;
  const twitterDescription = `Kursus Les Privat Olimpiade ${dynamicKelurahanName} Terbaik ✔️ Dibimbing GURU BERPENGALAMAN ✔️ Peraih Lisensi OSN ✔️ Garansi REPORT CARD ✍️ Daftar? Segera kunjungi situs kami...`;
  // --- Akhir Penyesuaian ---

  const ogImageAlt = `les privat olimpiade ${dynamicKelurahanName}`;
  const articleTags = [
    "les privat",
    dynamicKelurahanName.toLowerCase(),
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
                        "@id": "${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}/", // Link ke halaman Kota
                        "name": "${dynamicKotaName}"
                      }
                    },
                    {
                      "@type": "ListItem",
                      "position": "3",
                      "item": {
                        "@id": "${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}/${kabupatenSlug}/", // Link ke halaman Kabupaten
                        "name": "${dynamicKabupatenName}"
                      }
                    },
                    {
                      "@type": "ListItem",
                      "position": "4",
                      "item": {
                        "@id": "${baseUrl}/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}/${kabupatenSlug}/${kecamatanSlug}", //Link ke halaman Kecamatan
                        "name": "${pageTitle.replace(/<\/?[^>]+(>|$)/g, "")}"
                      }
                    },
                    {
                      "@type": "ListItem",
                      "position": "5",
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
      <HeroKelurahan dataKelurahan={dataKelurahan} />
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
      <GoldenTicketShowcase />
      <AsalSekolahSiswaEdumatrix />
      <SekolahSiswa />
      <ImpactStatisticsOSN />
      <Accordion />
      <Promo />
      <ContactCs />
      <MediaMassa />
    </div>
  );
};

export default BimbelKelurahan;
