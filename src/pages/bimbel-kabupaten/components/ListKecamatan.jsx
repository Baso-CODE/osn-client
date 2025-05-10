import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getKabupatenBySlug } from "../../../request/kabupaten/getKabupatenBySlugRequest";

const KecamatanList = () => {
  const { kabupatenSlug, kotaSlug } = useParams();

  const [kecamatanList, setKecamatanList] = useState([]);

  const kabupatenName = kabupatenSlug.replace(/-/g, " ");

  useEffect(() => {
    const fetchKabupatenData = async () => {
      try {
        const result = await getKabupatenBySlug(kabupatenSlug);

        if (result.status === 200) {
          setKecamatanList(result.data.kecamatans);
        } else {
          console.error(result.message);
        }
      } catch (error) {
        console.error("Error fetching kecamatan data:", error);
      }
    };

    fetchKabupatenData();
  }, [kabupatenSlug]);

  return (
    <div className=" bg-[#04397D]  flex items-center justify-center ">
      <div className="container mx-auto flex flex-col items-center p-4 max-w-[1240px] my-6">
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
          {kabupatenName}
        </h2>
        <ul className="mt-4 grid gap-1 px-4 w-full grid-cols-2 md:grid-cols-2 lg:grid-cols-3  rounded-xl xl:grid-cols-4 shadow-2xl">
          {kecamatanList.map((kecamatan, index) => (
            <Link
              to={`/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}/${kabupatenSlug}/${kecamatan.slug}`}
              key={index}>
              <li className="kota-item text-white cursor-pointer text-center  p-2  font-semibold font-desc border-white last:border-none rounded-lg">
                {kecamatan.nama_kecamatan}
              </li>
            </Link>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default KecamatanList;
