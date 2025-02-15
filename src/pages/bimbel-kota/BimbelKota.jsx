import { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { useParams } from "react-router-dom";
import CarouselHight from "../../components/CarouselHight";
import Features from "../../components/Features";
import SekolahSiswa from "../../components/SekolahSiswa";
import { getImageKotaBySlug } from "../../request/kota/getImageKotaBySlugRequest";
import AsalSekolahSiswaEdumatrix from "../home/components/AsalSekolahSiswaEdumatrix";
import ContactCs from "../home/components/ContactCs";

import MengapaHarusEdumatrix from "../home/components/MengapaHarusEdumatrix";
import Pengajar from "../home/components/Pengajar";
import Pilihan from "../home/components/Pilihan";
import Program from "../home/components/Program";
import Promo from "../home/components/Promo";
import SuccessStory from "../home/components/SuccesStory";
import TingkatPendidikan from "../home/components/TingkatPendidikan";
import HeroKota from "./components/HeroKota";
import KabupatenKota from "./components/KabupatenKota";
import MediaMassa from "../../components/MediaMassa";
import Accordion from "../../components/AccordionFAQ";

const BimbelKota = () => {
  const { kotaSlug } = useParams();
  const [kotaData, setKotaData] = useState([]);
  const nameKota = kotaData.nama_kota || "kota";

  useEffect(() => {
    const fetchKotaData = async () => {
      try {
        const result = await getImageKotaBySlug(kotaSlug);
        setKotaData(result.data);
      } catch (error) {
        console.error("Error fetching kota data:", error);
      }
    };

    fetchKotaData();
  }, [kotaSlug]);

  const imageUrl =
    `https://node-osn.edulink-indonesia.com/kota-images${kotaData.foto_kota}` ||
    "https://olimpiade.edumatrix-indonesia.com/images/nusantara.webp";

  return (
    <div className="overflow-hidden">
      <Helmet>
        <title>
          Bimbel dan Les Privat OSN, IMO, JISMO, & ISO KSN • SD-SMP-SMA di{" "}
          {nameKota} Terbaik #1 - Edumatrix Indonesia
        </title>
        <meta property="og:url" content={window.location.href} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={window.location.href} />
        <meta
          name="description"
          content={`Jasa Bimbel dan Les Privat OSN, IMO, JISMO, & ISO KSN untuk SD - SMP - SMA di ${nameKota}, dibimbing oleh Pengajar Muda dan Berpengalaman #1 Terbaik - Edumatrix Indonesia`}
        />
        <meta
          name="keywords"
          content={`bimbel di ${nameKota}, les privat ${nameKota}, osn di ${nameKota}, program bimbingan belajar di ${nameKota}, pendidikan terbaik di ${nameKota}`}
        />
        <meta
          property="og:title"
          content={`Bimbel dan Les Privat di ${nameKota} Terbaik - Edumatrix Indonesia`}
        />
        <meta
          property="og:description"
          content={`Jasa Bimbel dan Les Privat OSN, IMO, JISMO, & ISO KSN untuk SD - SMP - SMA di ${nameKota}, dibimbing oleh Pengajar Muda dan Berpengalaman #1 Terbaik - Edumatrix Indonesia`}
        />
        <meta property="og:image" content={imageUrl} />
        <meta property="og:url" content={window.location.href} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content={`Bimbel dan Les Privat di ${nameKota} - Edumatrix Indonesia`}
        />
        <meta
          name="twitter:description"
          content={`Jasa Bimbel dan Les Privat OSN, IMO, JISMO, & ISO KSN di ${nameKota}, Terbaik #1 untuk SD - SMP - SMA - Edumatrix Indonesia`}
        />
        <meta name="twitter:image" content={imageUrl} />
      </Helmet>

      {/* Hero kota */}
      <HeroKota kotaData={kotaData} />
      <Features />
      <CarouselHight />

      {/* program */}
      <Program />

      {/* tingkat pendidikan */}
      <TingkatPendidikan />

      {/* metode belajar */}
      <Pilihan />

      {/* Mengapa harus kami */}
      <MengapaHarusEdumatrix />

      {/* Pengajar */}
      <Pengajar />

      {/* succes story */}
      <SuccessStory />

      {/* asal sekolah siswa */}
      <AsalSekolahSiswaEdumatrix />

      <SekolahSiswa />
      {/* Kota */}
      <KabupatenKota />

      {/* Accordion FaQ */}
      <Accordion />
      {/* promo */}
      <Promo />
      {/* contact cs */}
      <ContactCs />
      {/* media massa */}
      <MediaMassa />
    </div>
  );
};

export default BimbelKota;
