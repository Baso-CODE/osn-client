import { motion } from "framer-motion";
import detailContent from "./DetailContentPendidikan";

const TingkatPendidikan = () => {
  const getButtonClass = () => {
    return "bg-[#133B79] text-white font-bold font-title w-[328px] sm:w-[380px] text-[40px] py-2 rounded-[28px]";
  };

  const getImageClass = () => {
    return "w-[266px] h-[352px] object-contain";
  };

  return (
    <section className="flex flex-col py-8 items-center  xl:min-h-[125vh] bg-white container mx-auto">
      <div className="max-w-[1240px] w-full px-2">
        {/* <div className="flex justify-center items-center mb-4">
          <h2 className="text-[40px] font-bold font-title text-center leading-10 text-blue-900">
            Pilih Tingkat Pendidikanmu
          </h2>
        </div> */}

        <div className="flex gap-6 mt-8 w-full flex-wrap xl:flex-nowrap justify-center">
          <div
            className="flex flex-col items-center flex-1"
            data-aos="fade-right">
            <img
              loading="lazy"
              src="/images/tingkat-pendidikan/sd.webp"
              alt="SD"
              className={getImageClass()}
              width="497"
              height="704"
            />
            <button className={getButtonClass()}>SD</button>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4">
              {detailContent.SD}
            </motion.div>
          </div>

          <div className="flex flex-col items-center flex-1" data-aos="fade-up">
            <img
              loading="lazy"
              src="/images/tingkat-pendidikan/smp.webp"
              alt="SMP"
              className={getImageClass()}
              width="380"
              height="704"
            />
            <button className={getButtonClass()}>SMP</button>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4">
              {detailContent.SMP}
            </motion.div>
          </div>

          <div
            className="flex flex-col items-center flex-1"
            data-aos="fade-left">
            <img
              loading="lazy"
              src="/images/tingkat-pendidikan/sma.webp"
              alt="SMA"
              className={getImageClass()}
              width="532"
              height="704"
            />
            <button className={getButtonClass()}>SMA</button>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-4">
              {detailContent.SMA}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TingkatPendidikan;
