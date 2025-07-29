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
          <button className="absolute w-[363px] h-[65px] bg-[#133B79] font-title bottom-1 text-white font-bold py-2 px-4 focus:outline-none  shadow-2xl flex items-center justify-center text-[1.4rem] md:text-[2rem] rounded-xl">
            Lihat Lebih Lanjut
          </button>
        </div>
        <h2 className="text-white text-3xl font-bold my-6  text-center uppercase tracking-wide shadow-md bg-gradient-to-r from-blue-400 to-indigo-500 p-2 rounded-lg">
          {kotaName}
        </h2>
        <div className="p-4 sm:p-6 lg:p-8 bg-white bg-opacity-10 backdrop-blur-md rounded-2xl shadow-xl border border-white border-opacity-20">
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6 text-center">
            Pilih Kotamu
          </h3>
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-3 sm:gap-4 lg:gap-5 w-full">
            {kabupatenList.map((kabupaten) => (
              <li key={kabupaten.slug || kabupaten.id} className="w-full">
                <Link
                  to={`/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kotaSlug}/${kabupaten.slug}`}
                  className="flex items-center justify-center h-full text-white cursor-pointer text-center font-semibold 
                               bg-white bg-opacity-15 hover:bg-opacity-25 transition-all duration-300 ease-in-out 
                               rounded-lg py-3 px-2 sm:py-4 sm:px-3 border border-white border-opacity-20 hover:border-opacity-50
                               shadow-md hover:shadow-lg transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-75">
                  {kabupaten.nama_kota_kabupaten}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default KabupatenKota;
