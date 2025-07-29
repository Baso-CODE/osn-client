import { Link } from "react-router-dom";
import { useEffect, useState, useCallback } from "react";
import { getAllKotaClient } from "../../../request/kota/getAllKotaClientRequest";

const Kota = () => {
  const [kotaList, setKotaList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchKotaData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await getAllKotaClient();
      if (result.status === 200 && Array.isArray(result.data)) {
        setKotaList(result.data);
      } else {
        const errorMessage =
          result.message ||
          "Data kota tidak tersedia atau format tidak sesuai.";
        console.error("API error for kota data:", errorMessage);
        setError(errorMessage);
        setKotaList([]);
      }
    } catch (err) {
      console.error("Error fetching kota data:", err);
      setError("Gagal memuat data kota. Silakan coba lagi nanti.");
      setKotaList([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchKotaData();
  }, [fetchKotaData]);

  return (
    <section className="bg-gradient-to-br from-[#0a3977] to-[#104a8b] py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight drop-shadow-lg mb-4">
            Jangkauan Kami di Seluruh Indonesia
          </h2>
          <p className="text-lg sm:text-xl text-white opacity-90 max-w-3xl mx-auto">
            Temukan bimbingan OSN terbaik di kota Anda. Kami hadir di berbagai
            kota besar untuk mendukung impian akademismu!
          </p>
        </div>

        <div className="relative w-full max-w-[1240px] mx-auto mb-16 overflow-hidden rounded-2xl ">
          <img
            loading="lazy"
            src="/images/nusantara-preview-kota-indonesia.webp"
            alt="Peta Jangkauan Edumatrix Indonesia"
            className="w-full h-auto object-cover"
          />
        </div>

        {isLoading ? (
          <div className="text-center text-white text-xl p-8 animate-pulse">
            Memuat daftar kota...
          </div>
        ) : error ? (
          <div className="text-center text-red-300 text-xl p-8">
            Gagal memuat data: {error}
          </div>
        ) : kotaList.length > 0 ? (
          <div className="p-4 sm:p-6 lg:p-8 bg-white bg-opacity-10 backdrop-blur-md rounded-2xl shadow-xl border border-white border-opacity-20">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6 text-center">
              Pilih Kotamu
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 lg:gap-5">
              {kotaList.map((kota) => (
                <li key={kota.slug || kota.id} className="w-full">
                  <Link
                    to={`/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kota.slug}`}
                    className="flex items-center justify-center h-full text-white cursor-pointer text-center font-semibold 
                               bg-white bg-opacity-15 hover:bg-opacity-25 transition-all duration-300 ease-in-out 
                               rounded-lg py-3 px-2 sm:py-4 sm:px-3 border border-white border-opacity-20 hover:border-opacity-50
                               shadow-md hover:shadow-lg transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-75">
                    {kota.nama_kota}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="text-center text-white text-xl p-8">
            Tidak ada kota yang tersedia saat ini.
          </div>
        )}
      </div>
    </section>
  );
};

export default Kota;
