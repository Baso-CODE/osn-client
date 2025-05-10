import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getKotaBySlug } from "../../../request/kota/getKotaBySlugRequest";

const KabupatenKota = () => {
  const { kotaSlug } = useParams();

  const [kabupatenList, setKabupatenList] = useState([]);

  const kotaName = kotaSlug.replace(/-/g, " ");

  useEffect(() => {
    const fetchKotaData = async () => {
      try {
        const result = await getKotaBySlug(kotaSlug);

        if (result.status === 200) {
          setKabupatenList(result.data.kabupatens);
        } else {
          console.error(result.message);
        }
      } catch (error) {
        console.error("Error fetching kota data:", error);
      }
    };

    fetchKotaData();
  }, [kotaSlug]);

  return (
    <div className=" bg-[#04397D]  flex items-center justify-center ">
      <div className="container mx-auto flex flex-col items-center p-4 max-w-[1240px] my-6">
        <div className=" relative flex justify-center">
          <img
            loading="eager"
            src="/images/cabang-edumatrix-indonesia.webp"
            alt="Bukti yang menggambarkan cakupan luas Edumatrix Indonesia dalam memberikan layanan bimbingan untuk Olimpiade Sains Nasional (OSN), termasuk program-program di berbagai kota dan kabupaten di seluruh Indonesia. Ini mencerminkan komitmen Edumatrix untuk membantu siswa meraih kesuksesan dalam kompetisi OSN di tingkat daerah maupun nasional."
            className=" w-full h-full mb-8 rounded-md"
          />
          <button className="absolute w-[363px] h-[65px] bg-[#133B79] font-title bottom-1 text-white font-bold py-2 px-4 focus:outline-none  shadow-2xl flex items-center justify-center text-[35px] rounded-xl">
            Lihat Lebih Lanjut
          </button>
        </div>
        <h2 className="text-white text-3xl font-bold my-6  text-center uppercase tracking-wide shadow-md bg-gradient-to-r from-blue-400 to-indigo-500 p-2 rounded-lg">
          {kotaName}
        </h2>
        <ul className="mt-4 grid gap-1 px-4 w-full grid-cols-2 md:grid-cols-2 lg:grid-cols-3  rounded-xl xl:grid-cols-4 shadow-2xl">
          {kabupatenList.map((kabupaten, index) => (
            <Link
              to={`/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}/${kabupaten.slug}`}
              key={index}>
              <li className="kota-item text-white cursor-pointer text-center font-semibold font-desc border-white last:border-none rounded-lg p-2">
                {kabupaten.nama_kota_kabupaten}
              </li>
            </Link>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default KabupatenKota;
