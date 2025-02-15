import { Helmet } from "react-helmet";
import { useParams } from "react-router-dom";
import CarouselHight from "../../components/CarouselHight";
import Features from "../../components/Features";
import SekolahSiswa from "../../components/SekolahSiswa";
import AsalSekolahSiswaEdumatrix from "../home/components/AsalSekolahSiswaEdumatrix";
import ContactCs from "../home/components/ContactCs";

import MengapaHarusEdumatrix from "../home/components/MengapaHarusEdumatrix";
import Pengajar from "../home/components/Pengajar";
import Pilihan from "../home/components/Pilihan";
import Program from "../home/components/Program";
import Promo from "../home/components/Promo";
import SuccessStory from "../home/components/SuccesStory";
import TingkatPendidikan from "../home/components/TingkatPendidikan";
import HeroKecamatan from "./components/HeroKecamatan";
import MediaMassa from "../../components/MediaMassa";
import { useEffect, useState } from "react";
import { getKecamatanBySlugUseSEO } from "../../request/kecamatan/getKecamatanBySlugUseSEO";

const BimbelKecamatan = () => {
  const { kecamatanSlug } = useParams();
  const [dataKecamatan, setDataKecamatan] = useState([]);

  const nameKecamatan = dataKecamatan.nama_kecamatan || "kecamatan";

  useEffect(() => {
    const fetchKotaData = async () => {
      try {
        const result = await getKecamatanBySlugUseSEO(kecamatanSlug);
        setDataKecamatan(result.data);
      } catch (error) {
        console.error("Error fetching kota data:", error);
      }
    };

    fetchKotaData();
  }, [kecamatanSlug]);

  const pageTitle = `Bimbel dan Les Privat OSN, IMO, JISMO, & ISO KSN • SD-SMP-SMA di ${nameKecamatan} Terbaik #1 - Edumatrix Indonesia`;
  const description = `Jasa Bimbel dan Les Privat OSN, IMO, JISMO, & ISO KSN untuk SD - SMP - SMA di ${nameKecamatan}, dibimbing oleh Pengajar Muda dan Berpengalaman #1 Terbaik - Edumatrix Indonesia`;

  return (
    <div className="overflow-hidden">
      <Helmet>
        <title>{pageTitle}</title>
        <meta property="og:url" content={window.location.href} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={window.location.href} />
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content={`bimbel di ${nameKecamatan}, les privat di ${nameKecamatan}, pendidikan di ${nameKecamatan}, program bimbingan belajar`}
        />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={description} />
        <meta
          property="og:image"
          content="https://olimpiade.edumatrix-indonesia.com/images/makassar.webp"
        />
        <meta property="og:url" content={window.location.href} />
        <meta
          name="twitter:card"
          content="https://olimpiade.edumatrix-indonesia.com/images/image-preview-landing-page.webp"
        />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={description} />
        <meta
          name="twitter:image"
          content="https://olimpiade.edumatrix-indonesia.com/images/makassar.webp"
        />
      </Helmet>

      {/* Hero kabupaten */}
      <HeroKecamatan dataKecamatan={dataKecamatan} />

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

      {/* promo */}
      <Promo />

      {/* contact cs */}
      <ContactCs />

      {/* media massa */}
      <MediaMassa />
    </div>
  );
};

export default BimbelKecamatan;
