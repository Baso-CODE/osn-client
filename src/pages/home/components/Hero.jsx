/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";
import { selectContactCsData } from "../../../lib/features/contactCsSlice";
import { useAppSelector } from "../../../lib/hooks";

const Hero = () => {
  const contactData = useAppSelector(selectContactCsData);
  return (
    <section className="relative bg-[#04397D] flex items-center justify-center">
      <div className="py-24 px-4 lg:px-0 mt-8 md:mt-24 text-white max-w-310 lg:min-h-[82vh] lg:mb-20 lg:h-screen xl:min-h-[82vh] max-w-[1240px]">
        <div className="flex flex-col lg:flex-row gap-14">
          <div className="lg:w-1/2">
            <h1 className="text-[40px] uppercase font-bold leading-10 font-title">
              Butuh persiapan lebih
            </h1>

            <h2
              aria-hidden="true"
              className="uppercase text-[40px] font-bold font-title text-[#faae17] mb-6">
              untuk OSN
            </h2>

            {/* Badges Area */}
            <div className="flex flex-col gap-3 mb-6">
              {/* Badge Online */}
              <div className="inline-flex items-center gap-2 px-4 py-2 border border-blue-400/60 bg-white/5 rounded-full w-fit backdrop-blur-sm shadow-sm">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                <span className="text-white text-[13px] md:text-[14px] font-medium tracking-wide">
                  🌐 Online — Seluruh Indonesia
                </span>
              </div>

              {/* Badge Offline */}
              <div className="inline-flex items-center gap-2 px-4 py-2 border border-[#faae17]/80 bg-white/5 rounded-full w-fit backdrop-blur-sm shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#faae17] animate-pulse"></span>
                <span className="text-[#faae17] text-[13px] md:text-[14px] font-medium tracking-wide">
                  📍 Offline — Jabodetabek & Yogyakarta
                </span>
              </div>
            </div>

            <p className="mb-8 font-desc text-[14px] md:text-[16px] leading-[19px] font-bold">
              Edumatrix Indonesia bangga mendukung generasi muda Indonesia dalam
              meraih prestasi di Olimpiade Sains Nasional. Program kami
              dirancang untuk mempersiapkan siswa dengan pengetahuan mendalam
              dan keterampilan analitis yang tajam, memastikan mereka siap
              menghadapi tantangan kompetisi sains terbesar di tanah air.
              <br />
              Melalui bimbingan intensif dan metode belajar yang inovatif, kami
              membantu setiap peserta mencapai potensi maksimalnya, mengukir
              prestasi gemilang, dan membawa nama harum bagi sekolah dan bangsa.
              Bersama Edumatrix Indonesia, jadilah bagian dari perjalanan menuju
              puncak prestasi di OSN!
            </p>

            <Link
              to={contactData?.link_cta}
              className="group relative inline-flex w-[100%] md:w-[50%] lg:w-[40%] h-[calc(48px+8px)] items-center justify-center rounded-full pl-6 pr-14 font-medium overflow-hidden"
              style={{
                background: [
                  "linear-gradient(145deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 100%)",
                  "linear-gradient(135deg, rgba(246,133,7,0.92) 0%, rgba(224,110,0,0.88) 100%)",
                ].join(", "),
                backdropFilter: "blur(20px) saturate(180%)",
                WebkitBackdropFilter: "blur(20px) saturate(180%)",
                border: "1px solid rgba(255,255,255,0.25)",
                boxShadow: [
                  "0 1px 0 rgba(255,255,255,0.45) inset",
                  "0 -1px 0 rgba(0,0,0,0.18) inset",
                  "0 6px 24px rgba(246,133,7,0.45)",
                  "0 2px 8px rgba(0,0,0,0.18)",
                ].join(", "),
              }}>
              {/* Top specular */}
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0,
                  left: "6%",
                  right: "6%",
                  height: "50%",
                  borderRadius: "999px 999px 60% 60%",
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.04) 100%)",
                  pointerEvents: "none",
                  zIndex: 0,
                }}
              />

              {/* Shimmer sweep on hover */}
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "linear-gradient(105deg, transparent 25%, rgba(255,255,255,0.22) 50%, transparent 75%)",
                  pointerEvents: "none",
                  zIndex: 0,
                }}
              />

              {/* Label */}
              <span
                className="z-10 pr-2 text-white font-semibold tracking-wide"
                style={{ textShadow: "0 1px 3px rgba(0,0,0,0.25)" }}>
                Daftar Sekarang
              </span>

              {/* Arrow pill — liquid blue glass */}
              <div
                className="absolute right-1 inline-flex h-12 w-12 items-center justify-end rounded-full transition-[width] duration-300 group-hover:w-[calc(100%-8px)] overflow-hidden"
                style={{
                  background: [
                    "linear-gradient(145deg, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0.05) 100%)",
                    "linear-gradient(145deg, rgba(4,57,125,0.92) 0%, rgba(0,22,70,0.88) 100%)",
                  ].join(", "),
                  backdropFilter: "blur(16px) saturate(180%)",
                  WebkitBackdropFilter: "blur(16px) saturate(180%)",
                  border: "1px solid rgba(255,255,255,0.22)",
                  boxShadow: [
                    "0 1px 0 rgba(255,255,255,0.30) inset",
                    "0 -1px 0 rgba(0,0,0,0.20) inset",
                    "0 4px 12px rgba(0,0,0,0.25)",
                  ].join(", "),
                }}>
                {/* Arrow pill specular */}
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "10%",
                    right: "10%",
                    height: "45%",
                    borderRadius: "50% 50% 40% 40%",
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.30) 0%, transparent 100%)",
                    pointerEvents: "none",
                  }}
                />

                <div className="mr-3.5 flex items-center justify-center">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 relative z-10"
                    style={{
                      color: "rgba(255,255,255,0.92)",
                      filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.30))",
                    }}>
                    <path
                      d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z"
                      fill="currentColor"
                      fillRule="evenodd"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            </Link>
          </div>

          <div className="lg:w-1/2 flex justify-center items-center">
            {/* <Tilt> */}
            <img
              loading="eager"
              src="/images/image-preview-landing-page.webp"
              alt="Hero OSN"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full"
              width={926}
              height={730}
            />
            {/* </Tilt> */}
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

export default Hero;
