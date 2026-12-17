import PropTypes from "prop-types";
import { motion } from "framer-motion";
import detailContent from "./DetailContentPendidikan";

const TingkatPendidikan = ({ namaWilayah = "" }) => {
  const getButtonClass = () => {
    return `
      relative
      overflow-hidden
      w-full
      max-w-[380px]
      rounded-[28px]
      border
      border-white/20
      px-6
      py-2
      font-title
      text-[40px]
      font-bold
      text-white
      shadow-[0_12px_28px_rgba(19,59,121,0.16),inset_0_1px_0_rgba(255,255,255,0.22)]
      backdrop-blur-[18px]
      backdrop-saturate-[180%]
      transition-all
      duration-500
      hover:-translate-y-0.5
      hover:shadow-[0_18px_36px_rgba(19,59,121,0.20),inset_0_1px_0_rgba(255,255,255,0.28)]
    `;
  };

  const getImageClass = () => {
    return "h-full w-full max-w-[266px] object-contain object-bottom";
  };

  const buttonStyle = {
    background: [
      "linear-gradient(145deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 42%, transparent 70%)",
      "radial-gradient(circle at 18% -20%, rgba(255,255,255,0.18) 0%, transparent 38%)",
      "linear-gradient(135deg, #133B79 0%, #0B4F9F 55%, #056FCB 100%)",
    ].join(", "),
  };

  return (
    <section className="container mx-auto flex flex-col items-center bg-white py-8 xl:min-h-[125vh]">
      <div className="w-full max-w-[1240px] px-2">
        <div className="mt-8 grid w-full grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {/* SD */}
          <div
            className="flex min-w-0 flex-col items-center"
            data-aos="fade-right">
            <div className="flex h-[352px] w-full items-end justify-center">
              <img
                loading="lazy"
                src="/images/tingkat-pendidikan/sd.webp"
                alt={`Siswa SD - Program bimbel OSN dan les privat olimpiade Matematika, IPA, dan IPS Edumatrix Indonesia${namaWilayah?.trim() ? ` di ${namaWilayah.trim()}` : ""}`}
                className={getImageClass()}
                width="497"
                height="704"
              />
            </div>

            <button className={getButtonClass()} style={buttonStyle}>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[12%] top-0 h-px bg-linear-to-r from-transparent via-white/50 to-transparent"
              />

              <span className="relative z-10">SD</span>
            </button>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4 w-full max-w-[380px]">
              {detailContent.SD}
            </motion.div>
          </div>

          {/* SMP */}
          <div
            className="flex min-w-0 flex-col items-center"
            data-aos="fade-up">
            <div className="flex h-[352px] w-full items-end justify-center">
              <img
                loading="lazy"
                src="/images/tingkat-pendidikan/smp.webp"
                alt={`Siswa SMP - Program bimbingan OSN dan les privat olimpiade Matematika, IPA, dan IPS Edumatrix Indonesia${namaWilayah?.trim() ? ` di ${namaWilayah.trim()}` : ""}`}
                className={getImageClass()}
                width="380"
                height="704"
              />
            </div>

            <button className={getButtonClass()} style={buttonStyle}>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[12%] top-0 h-px bg-linear-to-r from-transparent via-white/50 to-transparent"
              />

              <span className="relative z-10">SMP</span>
            </button>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4 w-full max-w-[380px]">
              {detailContent.SMP}
            </motion.div>
          </div>

          {/* SMA */}
          <div
            className="
              flex
              min-w-0
              flex-col
              items-center
              md:col-span-2
              md:mx-auto
              md:w-full
              md:max-w-[600px]
              xl:col-span-1
              xl:max-w-none
            "
            data-aos="fade-left">
            <div className="flex h-[352px] w-full items-end justify-center">
              <img
                loading="lazy"
                src="/images/tingkat-pendidikan/sma.webp"
                alt={`Siswa SMA - Program bimbel OSN dan les privat olimpiade sains, matematika, dan teknologi Edumatrix Indonesia${namaWilayah?.trim() ? ` di ${namaWilayah.trim()}` : ""}`}
                className={getImageClass()}
                width="532"
                height="704"
              />
            </div>

            <button className={getButtonClass()} style={buttonStyle}>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[12%] top-0 h-px bg-linear-to-r from-transparent via-white/50 to-transparent"
              />

              <span className="relative z-10">SMA</span>
            </button>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4 w-full max-w-[380px]">
              {detailContent.SMA}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

TingkatPendidikan.propTypes = {
  namaWilayah: PropTypes.string,
};

export default TingkatPendidikan;
