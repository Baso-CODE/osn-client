import { motion } from "framer-motion";
import PropTypes from "prop-types"; // 1. Import PropTypes di sini
import { useEffect, useState } from "react";

const HighlightSekolahLokal = ({ schools, namaWilayah }) => {
  // Fallback jika data sekolah kosong agar komponen tidak crash
  const validSchools =
    schools && schools.length > 0
      ? schools
      : [{ nama_sekolah: "Semua Sekolah" }];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Efek looping untuk memutar nama sekolah lokal secara dinamis
  useEffect(() => {
    if (validSchools.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % validSchools.length);
      }, 2500); // Berganti setiap 2.5 detik

      return () => clearInterval(interval);
    }
  }, [validSchools.length]);

  // Mengambil 3 nama sekolah teratas untuk disisipkan di teks narasi paragraf
  const contohSekolahTeks =
    schools && schools.length > 0
      ? schools
          .slice(0, 3)
          .map((s) => s.nama_sekolah)
          .join(", ")
      : "";

  return (
    <section className="items-center justify-center flex bg-slate-50/50 py-4">
      <div className="max-w-[1240px] w-full">
        <div className="bg-transparent lg:h-[555px] h-auto w-[100%] py-12 px-0 lg:px-2">
          <div className="flex flex-col lg:flex-row-reverse gap-[30px] mt-[-40px] relative">
            {/* KIRI (VISUAL ANIMASI GAYA JUMLAH SISWA) */}
            <div
              className="lg:w-1/2 flex justify-center items-center mt-[-50px] lg:mt-[-90px] relative"
              data-aos="fade-up-left">
              <img
                loading="lazy"
                src="/images/presentase-siswa-master-teacher-edumatrix.webp"
                alt="background-statistik-sekolah"
                className="w-full h-[500px] lg:w-[480px] lg:h-[448px] z-10 hue-rotate-15"
              />

              {/* TOP KETERANGAN: TOTAL SEKOLAH */}
              <div className="absolute top-[18px] left-0 w-full flex justify-center z-10">
                <div className="flex flex-col items-center text-white">
                  <div className="p-2">
                    <p className="font-[400] text-[40px] font-pencil">
                      {schools?.length || 0}
                    </p>
                  </div>
                  <h3 className="mt-[-15px] font-bold text-[16px] font-desc">
                    Sekolah Tercover
                  </h3>
                </div>
              </div>

              {/* CENTER KETERANGAN: NAMA SEKOLAH YANG BERPUTAR */}
              <div className="absolute top-[126px] left-0 w-full flex justify-center z-10 px-6 text-center">
                <div className="flex flex-col items-center text-white max-w-[320px]">
                  <motion.div
                    key={`school-${currentIndex}`}
                    initial={{ y: -30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 30, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="p-2">
                    {/* Ukuran font disesuaikan agar nama sekolah yang panjang tidak off-side */}
                    <p className="font-[400] text-[20px] md:text-[24px] font-pencil line-clamp-1 leading-tight">
                      {validSchools[currentIndex]?.nama_sekolah}
                    </p>
                  </motion.div>
                  <h3 className="mt-[-5px] font-bold text-[16px] font-desc">
                    Target Pembinaan OSN
                  </h3>
                </div>
              </div>

              {/* BOTTOM KETERANGAN: STATUS KESIAPAN */}
              <div className="absolute top-[210px] left-0 w-full flex justify-center z-10">
                <div className="flex flex-col items-center text-white">
                  <div className="p-2">
                    <p className="font-[400] text-[40px] font-pencil">100%</p>
                  </div>
                  <h3 className="mt-[-15px] font-bold text-[16px] font-desc">
                    Tutor Siap Datang
                  </h3>
                </div>
              </div>
            </div>

            {/* KANAN (TEKS HEADLINE & NARASI PROGRAM SEBELAH SEKOLAH LOKAL) */}
            <div
              className="lg:w-1/2 flex items-center justify-center"
              data-aos="fade-down-right">
              <div className="flex flex-col">
                <div className="flex items-center w-full lg:w-[100%] h-full">
                  <h2 className="text-2xl md:text-4xl font-bold mb-4 font-title text-[#133B79] leading-10">
                    Bimbingan Privat OSN Terdekat di {namaWilayah}
                  </h2>
                </div>
                <p className="mb-4 text-[#374151] font-desc text-[15px] md:text-[16px] leading-5 font-medium opacity-90">
                  Edumatrix Indonesia kini memperluas jangkauan layanan program
                  intensif persiapan kompetisi Sains (OSN, KSN, IMO, JISMO)
                  langsung ke lingkungan tempat tinggal Anda di wilayah{" "}
                  <strong>{namaWilayah}</strong>.
                  {contohSekolahTeks && (
                    <span>
                      Kami siap memberikan pendampingan akademik premium bagi
                      siswa-siswi berprestasi yang menempuh pendidikan di{" "}
                      <strong>{contohSekolahTeks}</strong>, maupun instansi
                      pendampingan lainnya di sekitar kawasan ini.
                    </span>
                  )}
                </p>
                <p className="mb-8 text-[#374151] font-desc text-[15px] md:text-[16px] leading-5 font-medium opacity-90">
                  Sistem belajar kami dirancang sangat fleksibel dengan pilihan
                  metode tatap muka langsung (tutor datang ke rumah) ataupun
                  kelas online interaktif. Dipandu oleh Master Teacher
                  berpengalaman dan alumni peraih medali olimpiade, kami siap
                  mencetak generasi sang juara baru dari daerah {namaWilayah}.
                  Hubungi kami sekarang untuk konsultasi program belajar
                  terbaik!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// 2. Tambahkan konfigurasi validasi props sebelum di-export
HighlightSekolahLokal.propTypes = {
  schools: PropTypes.array,
  namaWilayah: PropTypes.string,
};

export default HighlightSekolahLokal;
