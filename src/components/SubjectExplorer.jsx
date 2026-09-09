import { AnimatePresence, motion } from "framer-motion";
import PropTypes from "prop-types";
import { useState } from "react";

const SubjectExplorer = ({ namaWilayah }) => {
  const [activeTab, setActiveTab] = useState("SMA");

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
    <section className="flex w-full justify-center bg-white px-4 py-16">
      <div className="w-full max-w-[1240px]">
        {/* HEADER */}
        <div className="mb-12 text-center" data-aos="fade-up">
          <h2 className="mb-4 font-title text-2xl font-bold text-[#133B79] md:text-4xl">
            Pilihan Bidang OSN & KSN di {namaWilayah}
          </h2>

          <p className="mx-auto max-w-2xl font-desc text-sm leading-relaxed text-gray-600 md:text-base">
            Pilih jenjang pendidikan Anda untuk melihat daftar mata pelajaran
            olimpiade yang dicover oleh Master Teacher Edumatrix di area{" "}
            {namaWilayah}.
          </p>
        </div>

        {/* LIQUID GLASS TAB */}
        <div
          className="mb-10 flex justify-center"
          data-aos="fade-up"
          data-aos-delay="100">
          <div
            className="
              relative
              flex
              overflow-hidden
              rounded-[18px]
              border
              border-[#133B79]/10
              p-1.5

              shadow-[0_10px_28px_rgba(19,59,121,0.08),inset_0_1px_0_rgba(255,255,255,0.95)]

              backdrop-blur-[20px]
              backdrop-saturate-[180%]
            "
            style={{
              background:
                "linear-gradient(145deg, rgba(255,255,255,0.82) 0%, rgba(239,247,255,0.62) 100%)",
            }}>
            <span
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                inset-x-[10%]
                top-0
                h-px
                bg-linear-to-r
                from-transparent
                via-white
                to-transparent
              "
            />

            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`
                  relative
                  min-w-[90px]
                  overflow-hidden
                  rounded-[13px]
                  px-5
                  py-2.5

                  font-desc
                  text-sm
                  font-bold

                  transition-colors
                  duration-300

                  md:min-w-[110px]
                  md:px-6
                  md:text-base

                  ${
                    activeTab === tab
                      ? "text-white"
                      : "text-gray-500 hover:text-[#133B79]"
                  }
                `}>
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="
                      absolute
                      inset-0

                      overflow-hidden
                      rounded-[13px]

                      border
                      border-white/20

                      shadow-[0_8px_18px_rgba(4,57,125,0.18),inset_0_1px_0_rgba(255,255,255,0.25)]
                    "
                    style={{
                      background: [
                        "linear-gradient(145deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.03) 45%, transparent 70%)",
                        "linear-gradient(145deg, #133B79 0%, #0753A5 100%)",
                      ].join(", "),
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}>
                    <span
                      aria-hidden="true"
                      className="
                        pointer-events-none
                        absolute
                        inset-x-[12%]
                        top-0
                        h-px
                        bg-linear-to-r
                        from-transparent
                        via-white/50
                        to-transparent
                      "
                    />
                  </motion.div>
                )}

                <span className="relative z-10">Jenjang {tab}</span>
              </button>
            ))}
          </div>
        </div>

        {/* GRID */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {subjectData[activeTab].map((subject, index) => (
              <motion.div
                key={subject.id}
                layout
                initial={{
                  opacity: 0,
                  scale: 0.94,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.94,
                  y: -20,
                }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.05,
                }}
                className="
                  group/card
                  relative
                  flex
                  min-h-[280px]
                  flex-col
                  justify-between

                  overflow-hidden
                  rounded-[26px]

                  border
                  border-[#133B79]/10

                  p-6

                  shadow-[0_12px_30px_rgba(19,59,121,0.08),0_3px_10px_rgba(0,0,0,0.025),inset_0_1px_0_rgba(255,255,255,0.95)]

                  backdrop-blur-[22px]
                  backdrop-saturate-[180%]

                  transition-all
                  duration-500

                  hover:-translate-y-1
                  hover:border-[#133B79]/15

                  hover:shadow-[0_20px_44px_rgba(19,59,121,0.12),0_5px_14px_rgba(0,0,0,0.035),inset_0_1px_0_rgba(255,255,255,1)]
                "
                style={{
                  background: [
                    "radial-gradient(ellipse 85% 55% at 18% -10%, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.56) 38%, transparent 72%)",
                    "radial-gradient(ellipse 100% 70% at 100% 115%, rgba(198,226,255,0.18) 0%, rgba(230,242,255,0.07) 52%, transparent 78%)",
                    "linear-gradient(145deg, rgba(255,255,255,0.78) 0%, rgba(247,251,255,0.62) 58%, rgba(238,247,255,0.54) 100%)",
                  ].join(", "),
                }}>
                {/* TOP SPECULAR */}
                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute
                    inset-x-[10%]
                    top-0
                    h-px
                    bg-linear-to-r
                    from-transparent
                    via-white
                    to-transparent
                  "
                />

                {/* TOP SOFT REFLECTION */}
                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute
                    -left-14
                    -top-14
                    h-32
                    w-40
                    rounded-full
                    bg-white/50
                    blur-3xl
                  "
                />

                {/* BOTTOM SMOOTH REFRACTION */}
                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute
                    -bottom-16
                    left-1/2
                    h-32
                    w-[110%]
                    -translate-x-1/2
                    rounded-[50%]
                    bg-[#BCDFFF]/14
                    blur-3xl
                  "
                />

                {/* INNER EDGE */}
                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute
                    inset-[1px]
                    rounded-[25px]
                    border
                    border-white/65
                  "
                />

                {/* HOVER SHINE */}
                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute
                    -left-[70%]
                    top-0
                    z-30
                    h-full
                    w-[32%]
                    skew-x-[-20deg]
                    bg-linear-to-r
                    from-transparent
                    via-white/45
                    to-transparent
                    opacity-0
                    transition-all
                    duration-700
                    group-hover/card:left-[125%]
                    group-hover/card:opacity-100
                  "
                />

                <div className="relative z-10">
                  {/* ICON LIQUID GLASS */}
                  <div
                    className="
                      relative
                      mb-5
                      flex
                      h-14
                      w-14
                      items-center
                      justify-center

                      overflow-hidden
                      rounded-[17px]

                      border
                      border-white/70

                      text-[28px]

                      shadow-[0_8px_20px_rgba(19,59,121,0.10),inset_0_1px_0_rgba(255,255,255,1)]

                      backdrop-blur-[18px]
                      backdrop-saturate-[180%]

                      transition-all
                      duration-500

                      group-hover/card:-translate-y-0.5
                      group-hover/card:scale-105
                    "
                    style={{
                      background:
                        "linear-gradient(145deg, rgba(255,255,255,0.90) 0%, rgba(225,241,255,0.65) 100%)",
                    }}>
                    <span
                      aria-hidden="true"
                      className="
                        pointer-events-none
                        absolute
                        left-[12%]
                        right-[12%]
                        top-0
                        h-[40%]
                        rounded-b-full
                        bg-linear-to-b
                        from-white
                        to-transparent
                      "
                    />

                    <span className="relative z-10">{subject.icon}</span>
                  </div>

                  <h3 className="mb-2 font-title text-xl font-bold text-gray-900 transition-colors duration-300 group-hover/card:text-[#133B79]">
                    OSN {subject.name}
                  </h3>

                  <p className="mb-5 font-desc text-sm leading-relaxed text-gray-600">
                    {subject.desc}
                  </p>
                </div>

                <div className="relative z-10 mt-auto flex items-center justify-between gap-3 border-t border-[#133B79]/8 pt-4">
                  {/* LOCATION BADGE */}
                  <span
                    className="
                      relative
                      inline-flex
                      max-w-[70%]
                      items-center

                      overflow-hidden
                      rounded-full

                      border
                      border-[#133B79]/10

                      px-2.5
                      py-1

                      font-desc
                      text-[12px]
                      font-semibold
                      text-[#133B79]

                      shadow-[0_4px_12px_rgba(19,59,121,0.06),inset_0_1px_0_rgba(255,255,255,0.85)]

                      backdrop-blur-[14px]
                    "
                    style={{
                      background:
                        "linear-gradient(145deg, rgba(255,255,255,0.78) 0%, rgba(223,240,255,0.58) 100%)",
                    }}>
                    <span
                      aria-hidden="true"
                      className="
                        pointer-events-none
                        absolute
                        inset-x-[10%]
                        top-0
                        h-px
                        bg-linear-to-r
                        from-transparent
                        via-white
                        to-transparent
                      "
                    />

                    <span className="relative z-10 truncate">
                      Tersedia di {namaWilayah}
                    </span>
                  </span>

                  <span className="inline-flex shrink-0 items-center gap-1 font-desc text-xs font-medium text-gray-400 transition-colors duration-300 group-hover/card:text-[#056fcb]">
                    Info Program
                    <svg
                      className="h-3 w-3 transition-transform duration-300 group-hover/card:translate-x-1"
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
