import { AnimatePresence, motion } from "framer-motion";
import PropTypes from "prop-types";
import { useState } from "react";

const SubjectExplorer = ({ namaWilayah }) => {
  const [activeTab, setActiveTab] = useState("SMA");

  // Data Mapel OSN Berdasarkan Jenjang
  const subjectData = {
    SD: [
      {
        id: "mat-sd",
        name: "Matematika",
        icon: "📐",
        desc: "Pembinaan konsep logika angka, teori bilangan, dan pemecahan masalah dasar kompetisi SD.",
      },
      {
        id: "ipa-sd",
        name: "IPA (Sains)",
        icon: "🧪",
        desc: "Eksplorasi biologi dasar dan fisika mekanika dasar untuk persiapan OSN tingkat SD.",
      },
    ],
    SMP: [
      {
        id: "mat-smp",
        name: "Matematika",
        icon: "📊",
        desc: "Pendalaman aljabar, geometri, teori bilangan, dan kombinatorika tingkat madya.",
      },
      {
        id: "ipa-smp",
        name: "IPA (Fisika & Biologi)",
        icon: "🔬",
        desc: "Integrasi materi biologi seluler/ekologi serta perhitungan fisika mekanika & optik.",
      },
      {
        id: "ips-smp",
        name: "IPS",
        icon: "🌍",
        desc: "Penguasaan materi geografi, sejarah, sosiologi, dan ekonomi terintegrasi untuk OSN SMP.",
      },
    ],
    SMA: [
      {
        id: "mat-sma",
        name: "Matematika",
        icon: "🧮",
        desc: "Materi kalkulus, trigonometri tingkat lanjut, analisis real, dan pembuktian matematis.",
      },
      {
        id: "fis-sma",
        name: "Fisika",
        icon: "⚛️",
        desc: "Analisis mekanika analitik, elektrodinamika, termodinamika, hingga fisika modern.",
      },
      {
        id: "kim-sma",
        name: "Kimia",
        icon: "⚗️",
        desc: "Pendalaman kimia organik, anorganik, fisik, kinetika reaksi, dan analisis laboratorium.",
      },
      {
        id: "bio-sma",
        name: "Biologi",
        icon: "🌿",
        desc: "Studi komprehensif biologi sel, genetika, anatomi tumbuhan/hewan, etologi, dan biosistem.",
      },
      {
        id: "ast-sma",
        name: "Astronomi",
        icon: "🌌",
        desc: "Kombinasi fisika-matematika untuk astrofisika, mekanika benda langit, dan bola langit.",
      },
      {
        id: "kom-sma",
        name: "Komputer / Informatika",
        icon: "💻",
        desc: "Fokus pada logika algoritma, kompleksitas komputasi, pemrograman C++, dan struktur data.",
      },
      {
        id: "eko-sma",
        name: "Ekonomi",
        icon: "📈",
        desc: "Analisis mikroekonomi, makroekonomi, akuntansi perusahaan, dan kebijakan moneter.",
      },
      {
        id: "keb-sma",
        name: "Kebumian",
        icon: "🌋",
        desc: "Geologi, meteorologi, oceanografi, dan astronomi dasar yang membentuk sistem bumi.",
      },
      {
        id: "geo-sma",
        name: "Geografi",
        icon: "🗺️",
        desc: "Pemahaman ruang spasial, meteorologi, sosiologi ekonomi global, dan kartografi.",
      },
    ],
  };

  const tabs = ["SD", "SMP", "SMA"];

  return (
    <section className="py-16 bg-white w-full flex justify-center px-4">
      <div className="max-w-[1240px] w-full">
        {/* Header Komponen */}
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-2xl md:text-4xl font-bold font-title text-[#133B79] mb-4">
            Pilihan Bidang OSN & KSN di {namaWilayah}
          </h2>
          <p className="text-gray-600 font-desc max-w-2xl mx-auto text-sm md:text-base">
            Pilih jenjang pendidikan Anda untuk melihat daftar mata pelajaran
            olimpiade yang dicover oleh Master Teacher Edumatrix di area{" "}
            {namaWilayah}.
          </p>
        </div>

        {/* Tab Switcher */}
        <div
          className="flex justify-center mb-10"
          data-aos="fade-up"
          data-aos-delay="100">
          <div className="flex bg-slate-100 p-1.5 rounded-xl border border-gray-200">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-6 py-2.5 text-sm md:text-base font-bold font-desc rounded-lg transition-colors duration-300 ${
                  activeTab === tab
                    ? "text-white"
                    : "text-gray-500 hover:text-[#133B79]"
                }`}>
                {/* Background Slider Efek Animasi */}
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-[#133B79] rounded-lg -z-0"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">Jenjang {tab}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Grid Mapel dengan Animasi Framer Motion */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {subjectData[activeTab].map((subject, index) => (
              <motion.div
                key={subject.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-slate-50 hover:bg-white p-6 rounded-2xl border border-gray-100 hover:border-blue-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                <div>
                  {/* Icon Bulat */}
                  <div className="w-12 h-12 rounded-xl bg-blue-50 group-hover:bg-blue-600 flex items-center justify-center text-2xl mb-4 transition-colors duration-300">
                    {subject.icon}
                  </div>

                  {/* Nama Mapel */}
                  <h3 className="text-xl font-bold text-gray-900 font-title mb-2 group-hover:text-[#133B79] transition-colors">
                    OSN {subject.name}
                  </h3>

                  {/* Deskripsi */}
                  <p className="text-gray-600 font-desc text-sm leading-relaxed mb-4">
                    {subject.desc}
                  </p>
                </div>

                {/* Sub-text Tambahan Khusus SEO Lokalisasi */}
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
                  <span className="text-[12px] font-semibold text-[#133B79] bg-blue-50 px-2.5 py-1 rounded-full">
                    Tersedia di {namaWilayah}
                  </span>
                  <span className="text-xs text-gray-400 group-hover:text-blue-600 font-medium inline-flex items-center gap-1 transition-colors">
                    Info Program
                    <svg
                      className="w-3 h-3 transform group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

SubjectExplorer.propTypes = {
  namaWilayah: PropTypes.string.isRequired,
};

export default SubjectExplorer;
