import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getKecamatanBySlug } from "../../../request/kecamatan/getKecamatanBySlugRequest";

const KelurahanList = () => {
  const { kecamatanSlug, kabupatenSlug, kotaSlug } = useParams();

  const [kelurahanList, setKelurahanList] = useState([]);

  const kecamatanName = kecamatanSlug.replace(/-/g, " ");

  useEffect(() => {
    const fetchKecamatanData = async () => {
      try {
        const result = await getKecamatanBySlug(kecamatanSlug);

        setKelurahanList(result.data.kelurahans);
      } catch (error) {
        console.error("Error fetching kecamatan data:", error);
      }
    };

    fetchKecamatanData();
  }, [kecamatanSlug]);

  return (
    <div className=" bg-[#04397D]  flex items-center justify-center ">
      <div className="container mx-auto flex flex-col items-center max-w-[1240px] my-6">
        <div className=" relative flex justify-center">
          <img
            loading="lazy"
            src="/images/cabang-edumatrix-indonesia.webp"
            alt="Kawasan kabupaten di Indonesia yang mewakili berbagai daerah di mana Edumatrix Indonesia menyediakan layanan bimbingan belajar terbaik, termasuk program Olimpiade Sains Nasional (OSN), IMO, JISMO, ISO, dan KSN untuk mempersiapkan siswa mencapai prestasi maksimal."
            className="w-full h-full mb-8 rounded-md"
          />
          <button className="absolute w-[363px] h-[65px] bg-[#133B79] font-title bottom-1 text-white font-bold py-2 px-4 focus:outline-none  shadow-2xl flex items-center justify-center text-[35px] rounded-xl">
            Lihat Lebih Lanjut
          </button>
        </div>
        <h2 className="text-white text-3xl font-bold my-6  text-center uppercase tracking-wide shadow-md bg-gradient-to-r from-blue-400 to-indigo-500 p-2 rounded-lg">
          {kecamatanName}
        </h2>
        <div className=" md:px-0 px-4 w-full">
          <div className="p-4 w-full bg-white bg-opacity-10 backdrop-blur-md rounded-2xl shadow-xl border border-white border-opacity-20">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6 text-center">
              Pilih Kelurahan
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 lg:gap-5">
              {kelurahanList?.map((kelurahan) => (
                <li key={kelurahan.slug || kelurahan.id} className="w-full">
                  <Link
                    to={`/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}/${kabupatenSlug}/${kecamatanSlug}/${kelurahan.slug}`}
                    className="group relative inline-flex h-12 w-full items-center justify-center overflow-hidden 
                                       rounded-lg border border-white border-opacity-20 bg-white bg-opacity-15 px-4 text-white text-xs
                                       font-semibold shadow-md hover:shadow-lg transform hover:scale-[1.02] whitespace-nowrap  text-ellipsis
                                       transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 
                                       focus:ring-white focus:ring-opacity-75">
                    <span className="relative inline-flex overflow-hidden">
                      <div className="absolute origin-bottom transition duration-500 [transform:translateX(-150%)_skewX(33deg)] group-hover:[transform:translateX(0)_skewX(0deg)]">
                        {kelurahan.nama_kelurahan}
                      </div>
                      <div className="transition duration-500 [transform:translateX(0%)_skewX(0deg)] group-hover:[transform:translateX(150%)_skewX(33deg)]">
                        {kelurahan.nama_kelurahan}
                      </div>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KelurahanList;
