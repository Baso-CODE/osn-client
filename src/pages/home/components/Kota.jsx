import { Link } from "react-router-dom";
import { getAllKotaClient } from "../../../request/kota/getAllKotaClientRequest";
import { useEffect, useState } from "react";

const Kota = () => {
  const [kotaList, setKotaList] = useState([]);

  useEffect(() => {
    const fetchKotaData = async () => {
      try {
        const result = await getAllKotaClient();
        if (result.status === 200) {
          setKotaList(result.data);
        } else {
          console.error(result.message);
        }
      } catch (error) {
        console.error("Error fetching kota data:", error);
      }
    };

    fetchKotaData();
  }, []);
  return (
    <div className=" bg-[#04397D]  flex items-center justify-center pt-10 pb-16">
      <div className="container mx-auto flex flex-col items-center p-2 max-w-[1240px] my-6">
        <div className=" relative flex justify-center">
          <img
            loading="lazy"
            src="/images/nusantara-preview-kota-indonesia.webp"
            alt="Bumi"
            className=" w-full h-full  rounded-md"
          />
          {/* <button className="absolute w-[363px] h-[65px] bg-[#133B79] font-title bottom-1 text-white font-bold py-2 px-4 focus:outline-none  shadow-2xl flex items-center justify-center text-[35px] rounded-xl">
            Lihat Lebih Lanjut
          </button> */}
        </div>
        <ul className="mt-4 grid gap-1 p-2 w-full grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-2 shadow-2xl">
          {kotaList.map((kota, index) => (
            <Link
              key={index}
              to={`/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kota.slug}`}>
              <li className="kota-item text-white cursor-pointer text-center font-semibold font-desc border-white last:border-none rounded-lg p-2">
                {kota.nama_kota}
              </li>
            </Link>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Kota;
