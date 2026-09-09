import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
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
      <div className="container mx-auto max-w-[1240px] items-center">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-extrabold leading-tight text-white drop-shadow-lg sm:text-4xl lg:text-5xl">
            Jangkauan Kami di Seluruh Indonesia
          </h2>

          <p className="mx-auto max-w-3xl text-lg text-white/90 sm:text-xl">
            Temukan bimbingan OSN terbaik di kota Anda. Kami hadir di berbagai
            kota besar untuk mendukung impian akademismu!
          </p>
        </div>

        <div className="relative mx-auto mb-16 w-full max-w-[1240px] overflow-hidden rounded-2xl">
          <img
            loading="lazy"
            src="/images/nusantara-preview-kota-indonesia.webp"
            alt="Peta Jangkauan Edumatrix Indonesia"
            className="h-auto w-full object-cover"
          />
        </div>

        {isLoading ? (
          <div className="animate-pulse p-8 text-center text-xl text-white">
            Memuat daftar kota...
          </div>
        ) : error ? (
          <div className="p-8 text-center text-xl text-red-300">
            Gagal memuat data: {error}
          </div>
        ) : kotaList.length > 0 ? (
          <div className="w-full px-4 md:px-0">
            <h3 className="mb-7 text-center text-2xl font-bold text-white sm:text-3xl">
              Pilih Kotamu
            </h3>

            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 lg:gap-5 xl:grid-cols-6">
              {kotaList.map((kota) => (
                <li key={kota.slug || kota.id} className="w-full">
                  <Link
                    to={`/bimbel-osn-imo-jismo-iso-ksn-di-kota/${kota.slug}`}
                    className="
                      group
                      relative
                      inline-flex
                      h-12
                      w-full
                      items-center
                      justify-center
                      overflow-hidden
                      rounded-[16px]

                      border
                      border-white/55

                      px-3

                      text-center
                      text-xs
                      font-semibold
                      text-white

                      shadow-[0_8px_22px_rgba(0,20,55,0.12),inset_0_1px_0_rgba(255,255,255,0.85),inset_0_-1px_0_rgba(255,255,255,0.15)]

                      backdrop-blur-[18px]
                      backdrop-saturate-[190%]

                      transition-all
                      duration-300
                      ease-out

                      hover:-translate-y-0.5
                      hover:scale-[1.02]
                      hover:border-white/75
                      hover:shadow-[0_12px_28px_rgba(0,20,55,0.16),inset_0_1px_0_rgba(255,255,255,0.95)]

                      focus:outline-none
                      focus:ring-2
                      focus:ring-white/60
                    "
                    style={{
                      background: [
                        "linear-gradient(145deg, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0.13) 48%, rgba(255,255,255,0.08) 100%)",
                        "radial-gradient(circle at 22% -20%, rgba(255,255,255,0.32) 0%, transparent 42%)",
                      ].join(", "),
                    }}>
                    <span
                      aria-hidden="true"
                      className="
                        pointer-events-none
                        absolute
                        inset-x-[12%]
                        top-0
                        h-px
                        bg-gradient-to-r
                        from-transparent
                        via-white/90
                        to-transparent
                      "
                    />

                    <span
                      aria-hidden="true"
                      className="
                        pointer-events-none
                        absolute
                        inset-[1px]
                        rounded-[15px]
                        border
                        border-white/15
                      "
                    />

                    <span
                      aria-hidden="true"
                      className="
                        pointer-events-none
                        absolute
                        -left-[60%]
                        top-0
                        h-full
                        w-[30%]
                        skew-x-[-20deg]
                        bg-gradient-to-r
                        from-transparent
                        via-white/35
                        to-transparent
                        opacity-0
                        transition-all
                        duration-700
                        group-hover:left-[125%]
                        group-hover:opacity-100
                      "
                    />

                    <span className="relative z-10 block w-full truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.20)]">
                      {kota.nama_kota}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="p-8 text-center text-xl text-white">
            Tidak ada kota yang tersedia saat ini.
          </div>
        )}
      </div>
    </section>
  );
};

export default Kota;
