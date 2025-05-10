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
        <div className="bg-white lg:h-[555px] h-auto w-[100%] py-12 px-2 lg:px-2">
          <div className="flex flex-col lg:flex-row gap-[30px] mt-[-40px] relative">
            <div
              className="lg:w-1/2 flex justify-center items-center mt-[-50px] lg:mt-[-90px] relative"
              data-aos="fade-up-right">
              <img
                loading="eager"
                src="/images/presentase-siswa-master-teacher-edumatrix.webp"
                alt="hero awan"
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
                  <h3 className="mt-[-15px] font-bold text-[16px] font-desc">
                    Siswa Edumatrix
                  </h3>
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
                  <h3 className="mt-[-15px] font-bold text-[16px] font-desc">
                    Master Teacher
                  </h3>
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
                  <h3 className="mt-[-15px] font-bold text-[16px] font-desc">
                    Presentase Kelulusan
                  </h3>
                </div>
              </div>
            </div>
            <div
              className="lg:w-1/2 flex items-center justify-center"
              data-aos="fade-down-left">
              <div className="flex flex-col">
                <div className="flex items-center w-full lg:w-[100%] h-full">
                  <h2 className="text-4xl font-bold mb-4 font-title text-[#133B79] leading-10">
                    Edumatrix Siap Membantumu Menjadi Sang Juara
                  </h2>
                </div>
                <p className=" mb-4 text-[#111827] font-desc text-[15px] md:text-[16px]  leading-5 font-medium opacity-90 ">
                  Di Edumatrix Indonesia, kami berkomitmen untuk membantu kamu
                  meraih puncak kesuksesan. Dengan program pelatihan yang
                  dirancang khusus, kami menyediakan alat dan dukungan yang kamu
                  butuhkan untuk menjadi juara di berbagai bidang.
                </p>
                <p className=" mb-8 text-[#111827] font-desc text-[15px] md:text-[16px]  leading-5 font-medium opacity-90 ">
                  Dari bimbingan intensif hingga strategi belajar yang efektif,
                  setiap langkahmu bersama kami akan membawa kamu lebih dekat
                  menuju kemenangan. Kami percaya pada potensi setiap individu
                  dan bertekad untuk memfasilitasi perjalananmu menuju prestasi
                  tertinggi. Bergabunglah dengan kami dan wujudkan impianmu
                  menjadi sang juara dengan Edumatrix Indonesia!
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
