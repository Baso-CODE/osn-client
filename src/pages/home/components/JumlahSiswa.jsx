import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const JumlahSiswa = () => {
  const masterTeacherPercent = ["80%", "82%", "83%", "85%", "86%"];
  const masterTeacherNumbers = ["212", "2,687", "3,532", "4,732", "5,575"];
  const siswaEdumatrix = ["565", "2,326", "4,624", "6,563", "7,547"];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < siswaEdumatrix.length - 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => prevIndex + 1);
      }, 2000); // Interval dalam milidetik

      return () => clearInterval(interval);
    }
  }, [currentIndex, siswaEdumatrix.length]);

  return (
    <section className="items-center justify-center flex">
      <div className="max-w-[1240px]">
        <div className="bg-white lg:h-[555px] h-auto w-[100%] py-12 px-4 lg:px-4">
          <div className="flex flex-col lg:flex-row gap-[30px] mt-[-40px] relative">
            <div className="lg:w-1/2 flex justify-center items-center mt-[-50px] lg:mt-[-90px] relative">
              <img
                src="/images/awan.png"
                alt=""
                className="w-[480px] h-[448px] z-10"
              />
              <div className="absolute top-[18px] left-0 w-full flex justify-center z-10">
                {/* TOP KETERANGAN */}
                <div className="flex flex-col items-center text-white">
                  <motion.div
                    key={`percent-${currentIndex}`}
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 50, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="p-2">
                    <motion.p
                      key={siswaEdumatrix[currentIndex]}
                      className="font-[400]  text-[40px] font-pencil">
                      {siswaEdumatrix[currentIndex]}
                    </motion.p>
                  </motion.div>
                  <h2 className="mt-[-15px] font-bold text-[16px] font-desc">
                    Siswa Edumatrix
                  </h2>
                </div>
              </div>
              <div className="absolute top-[110px] left-0 w-full flex justify-center z-10">
                {/* CENTER KETERANGAN */}
                <div className="flex flex-col items-center text-white">
                  <motion.div
                    key={`number-${currentIndex}`}
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 50, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="p-2">
                    <motion.p
                      key={masterTeacherNumbers[currentIndex]}
                      className="font-[400] text-[40px] font-pencil">
                      {masterTeacherNumbers[currentIndex]}
                    </motion.p>
                  </motion.div>
                  <h2 className="mt-[-15px] font-bold text-[16px] font-desc">
                    Master Teacher
                  </h2>
                </div>
              </div>
              <div className="absolute top-[210px] left-0 w-full flex justify-center z-10">
                {/* BOTTOM KETERANGAN */}
                <div className="flex flex-col items-center text-white">
                  <motion.div
                    key={`siswa-${currentIndex}`}
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 50, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="p-2">
                    <motion.p
                      key={masterTeacherPercent[currentIndex]}
                      className="font-[400] text-[40px] font-pencil">
                      {masterTeacherPercent[currentIndex]}
                    </motion.p>
                  </motion.div>
                  <h2 className="mt-[-15px] font-bold text-[16px] font-desc">
                    Master Teacher
                  </h2>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 flex items-center justify-center">
              <div className="flex flex-col">
                <div className="flex items-center w-full lg:w-[100%] h-full">
                  <h1 className="text-4xl font-bold mb-4 font-title text-[#133B79] leading-10">
                    Edumatrix Siap Membantumu Menjadi Sang Juara
                  </h1>
                </div>
                <p className="text-lg mb-8 text-[#133B79] font-desc text-[16px] leading-[19px]">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi
                  rerum minima laboriosam officiis aperiam et. Neque sapiente
                  dolores deserunt ut.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JumlahSiswa;
