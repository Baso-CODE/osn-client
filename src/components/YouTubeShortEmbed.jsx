import PropTypes from "prop-types";
const YouTubeShortEmbed = ({ namaWilayah = "" }) => {
  const videoId = "Pi0jI_mvQRw";
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=0&controls=1&modestbranding=1&rel=0&showinfo=0`;
  return (
    <section className="relative py-16 bg-[#04397d] overflow-hidden min-h-[100vh]">
      <div className=" max-w-[1240px] mx-auto px-4 mb-[8rem] ">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">
          <div className="relative flex justify-center items-center mb-12 lg:mb-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-center items-center">
              <div className="bg-orange-200 rounded-lg w-72 h-[350px] sm:w-80 sm:h-[400px] lg:w-96 lg:h-[450px] transform -rotate-6 opacity-70"></div>
              <div className="absolute bg-orange-300 rounded-lg w-72 h-[350px] sm:w-80 sm:h-[400px] lg:w-[26rem] lg:h-[600px] transform rotate-3 opacity-60"></div>
            </div>

            <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-sm rounded-lg overflow-hidden shadow-2xl z-10">
              <div className="relative w-full pt-[177.77%]">
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={embedUrl}
                  title={`Strategi Jitu Lolos Olimpiade Sains Nasional (OSN) - Bimbel OSN dan Les Privat Olimpiade Edumatrix Indonesia${namaWilayah?.trim() ? ` di ${namaWilayah.trim()}` : ""}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          <div className="text-start">
            <p className="mb-2 font-title text-sm font-semibold uppercase tracking-wide text-white">
              Rahasia Juara Olimpiade Sains
            </p>

            <h2 className="font-title text-3xl font-extrabold text-white sm:text-4xl">
              Raih Prestasi Gemilang di OSN
              {namaWilayah?.trim() ? ` di ${namaWilayah.trim()}` : ""}
              <br className="hidden sm:inline" /> Bersama Edumatrix!
            </h2>

            <p className="mt-4 font-desc text-lg text-gray-200">
              Edumatrix Indonesia hadir dengan program{" "}
              <strong>bimbel OSN dan les privat olimpiade</strong>
              {namaWilayah?.trim() ? ` di ${namaWilayah.trim()}` : ""} untuk
              siswa SD, SMP, dan SMA yang ingin meraih prestasi dalam Olimpiade
              Sains Nasional (OSN). Kami membimbing siswa melalui strategi
              belajar yang terarah, latihan soal olimpiade, dan pendampingan
              pengajar berpengalaman untuk mempersiapkan diri meraih medali
              impian.
            </p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-100 font-desc">
              <div className="flex items-start">
                <svg
                  className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-1"
                  fill="currentColor"
                  viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Pengajar Berpengalaman & Peraih Medali OSN</span>
              </div>
              <div className="flex items-start">
                <svg
                  className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-1"
                  fill="currentColor"
                  viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Materi Komprehensif Sesuai Silabus Terbaru</span>
              </div>
              <div className="flex items-start">
                <svg
                  className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-1"
                  fill="currentColor"
                  viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Simulasi Ujian & Pembahasan Mendalam</span>
              </div>
              <div className="flex items-start">
                <svg
                  className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-1"
                  fill="currentColor"
                  viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Mentoring & Evaluasi Belajar Personal</span>
              </div>
            </div>

            {/* Tombol Aksi */}
            <div className="mt-8">
              <a
                href="/contact"
                className="group relative inline-flex items-center justify-between w-full md:w-[60%] lg:w-[70%] xl:w-[50%] px-5 py-3.5 rounded-2xl overflow-hidden font-medium"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(37,99,235,0.95) 0%, rgba(17,58,196,0.92) 100%)",
                  backdropFilter: "blur(20px) saturate(160%)",
                  WebkitBackdropFilter: "blur(20px) saturate(160%)",
                  border: "1px solid rgba(255,255,255,0.20)",
                  boxShadow:
                    "0 1px 0 rgba(255,255,255,0.30) inset, 0 -1px 0 rgba(0,0,0,0.20) inset, 0 8px 32px rgba(37,99,235,0.45), 0 2px 8px rgba(0,0,0,0.20)",
                  transition:
                    "transform 0.2s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(-2px) scale(1.01)";
                  e.currentTarget.style.boxShadow =
                    "0 1px 0 rgba(255,255,255,0.35) inset, 0 -1px 0 rgba(0,0,0,0.20) inset, 0 14px 40px rgba(250,174,23,0.55), 0 4px 12px rgba(0,0,0,0.22)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0) scale(1)";
                  e.currentTarget.style.boxShadow =
                    "0 1px 0 rgba(255,255,255,0.30) inset, 0 -1px 0 rgba(0,0,0,0.20) inset, 0 8px 32px rgba(37,99,235,0.45), 0 2px 8px rgba(0,0,0,0.20)";
                }}>
                {/* ── Specular highlight atas ── */}
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "5%",
                    right: "5%",
                    height: "50%",
                    borderRadius: "14px 14px 50% 50%",
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.32) 0%, transparent 100%)",
                    pointerEvents: "none",
                    zIndex: 0,
                  }}
                />

                {/* ── Gold overlay saat hover ── */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(250,174,23,0.92) 0%, rgba(220,140,0,0.88) 100%)",
                    transition: "opacity 0.30s ease",
                    pointerEvents: "none",
                    zIndex: 0,
                  }}
                />

                {/* ── Gold specular (muncul bersama overlay) ── */}
                <span
                  aria-hidden="true"
                  className="absolute opacity-0 group-hover:opacity-100"
                  style={{
                    top: 0,
                    left: "5%",
                    right: "5%",
                    height: "50%",
                    borderRadius: "14px 14px 50% 50%",
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.28) 0%, transparent 100%)",
                    transition: "opacity 0.30s ease",
                    pointerEvents: "none",
                    zIndex: 1,
                  }}
                />

                {/* ── Teks ── */}
                <span
                  className="relative text-white font-semibold text-[15px] tracking-wide leading-none"
                  style={{
                    zIndex: 2,
                    textShadow: "0 1px 4px rgba(0,0,0,0.25)",
                  }}>
                  Daftar Sekarang untuk OSN
                </span>

                {/* ── Arrow pill ── */}
                <span
                  className="relative flex items-center justify-center w-8 h-8 rounded-xl flex-shrink-0"
                  style={{
                    zIndex: 2,
                    background: "rgba(255,255,255,0.15)",
                    border: "1px solid rgba(255,255,255,0.22)",
                    boxShadow: "0 1px 0 rgba(255,255,255,0.25) inset",
                    transition:
                      "transform 0.25s cubic-bezier(0.34,1.56,0.64,1), background 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateX(3px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateX(0)";
                  }}>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z"
                      fill="white"
                      fillRule="evenodd"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[-1px] xl:bottom-[-50px] left-0 w-full">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
          <path
            fill="#FFFFFF"
            fillOpacity="1"
            d="M0,224L24,229.3C48,235,96,245,144,234.7C192,224,240,192,288,186.7C336,181,384,203,432,224C480,245,528,267,576,272C624,277,672,267,720,245.3C768,224,816,192,864,186.7C912,181,960,203,1008,208C1056,213,1104,203,1152,186.7C1200,171,1248,149,1296,154.7C1344,160,1392,192,1416,208L1440,224L1440,320L1416,320C1392,320,1344,320,1296,320C1248,320,1200,320,1152,320C1104,320,1056,320,1008,320C960,320,912,320,864,320C816,320,768,320,720,320C672,320,624,320,576,320C528,320,480,320,432,320C384,320,336,320,288,320C240,320,192,320,144,320C96,320,48,320,24,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  );
};

YouTubeShortEmbed.propTypes = {
  namaWilayah: PropTypes.string,
};

export default YouTubeShortEmbed;
