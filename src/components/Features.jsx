import { FaBriefcase } from "react-icons/fa";
import Tilt from "react-parallax-tilt";

const Features = () => {
  return (
    <div className="mx-auto max-w-[1240px] px-2 pb-7 pt-7 md:pb-[68px] md:pt-[68px]">
      <div className="mx-auto mt-8 grid w-full grid-cols-1 items-center gap-12 xl:grid-cols-2">
        {/* IMAGE */}
        <Tilt
          tiltMaxAngleX={5}
          tiltMaxAngleY={5}
          perspective={1200}
          scale={1.01}
          transitionSpeed={900}
          glareEnable={false}>
          <div data-aos="fade-right" className="relative">
            <img
              src="/images/pengalaman-belajar-premium.webp"
              alt="Ilustrasi fitur bimbingan belajar premium, menawarkan kursus online dan offline dengan pendekatan pembelajaran interaktif dan dukungan pengajaran profesional."
              width="835"
              height="710"
              loading="lazy"
              className="h-auto w-full object-contain"
            />
          </div>
        </Tilt>

        {/* TEXT CONTENT */}
        <div>
          {/* SUBHEADING */}
          <div className="flex items-center space-x-4" data-aos="fade-down">
            <div
              className="
                relative
                flex
                h-12
                w-12
                shrink-0
                items-center
                justify-center
                overflow-hidden
                rounded-full
                border
                border-white/25
                shadow-[0_8px_22px_rgba(246,133,7,0.20),inset_0_1px_0_rgba(255,255,255,0.28)]
                backdrop-blur-[18px]
                backdrop-saturate-[180%]
              "
              style={{
                background: [
                  "linear-gradient(145deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 45%, transparent 70%)",
                  "linear-gradient(135deg, #F68507 0%, #F79B1E 55%, #F6A72C 100%)",
                ].join(", "),
              }}>
              <span
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  inset-x-[18%]
                  top-0
                  h-px
                  bg-linear-to-r
                  from-transparent
                  via-white/60
                  to-transparent
                "
              />

              <FaBriefcase
                className="relative z-10 h-6 w-6 text-white"
                aria-hidden="true"
              />
            </div>

            <h2 className="font-title text-xl font-semibold text-gray-800">
              Pengalaman belajar premium
            </h2>
          </div>

          {/* MAIN HEADING */}
          <h3
            className="
              mt-8
              font-title
              text-2xl
              font-bold
              text-[#00317e]
              sm:text-3xl
              md:text-4xl
              md:leading-[2.5rem]
              lg:text-5xl
              lg:leading-[3rem]
              xl:leading-[3rem]
            "
            data-aos="fade-left">
            Belajar Jadi Lebih Mudah, Baik Online Maupun Tatap Muka
          </h3>

          {/* GLASS CONTENT */}
          <div className="mt-8 space-y-4">
            <div
              className="
                group
                relative
                overflow-hidden
                rounded-[24px]
                border
                border-[#133B79]/10
                p-5
                shadow-[0_10px_28px_rgba(19,59,121,0.07),inset_0_1px_0_rgba(255,255,255,0.95)]
                backdrop-blur-[20px]
                backdrop-saturate-[180%]
                transition-all
                duration-500
                hover:-translate-y-0.5
                hover:border-[#133B79]/15
                hover:shadow-[0_16px_36px_rgba(19,59,121,0.10),inset_0_1px_0_rgba(255,255,255,1)]
              "
              style={{
                background: [
                  "radial-gradient(ellipse 90% 60% at 15% -10%, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.58) 40%, transparent 72%)",
                  "linear-gradient(145deg, rgba(255,255,255,0.76) 0%, rgba(245,250,255,0.58) 100%)",
                ].join(", "),
              }}
              data-aos="fade-up">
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

              <span
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  -bottom-14
                  left-1/2
                  h-28
                  w-[110%]
                  -translate-x-1/2
                  rounded-[50%]
                  bg-[#CFE7FF]/16
                  blur-3xl
                "
              />

              <div className="relative z-10">
                <h2 className="font-title text-lg font-semibold text-[#374151] md:text-2xl">
                  Kelebihan Cara Belajar di Edumatrix
                </h2>

                <p className="mt-2 font-desc text-sm leading-relaxed text-[#374151] md:text-base">
                  Di Edumatrix Indonesia, kami tahu setiap orang punya cara
                  belajar yang berbeda. Karena itu, kami menghadirkan kelas
                  online dan offline dengan pendekatan yang fleksibel,
                  interaktif, dan bisa disesuaikan dengan kebutuhan kamu. Mau
                  belajar lewat sesi langsung bareng pengajar atau akses materi
                  kapan aja lewat platform digital — semuanya bisa. Tujuannya
                  satu: biar kamu bisa belajar lebih cepat, paham lebih dalam,
                  dan hasilnya benar-benar terasa.
                </p>
              </div>
            </div>

            <div
              className="
                group
                relative
                overflow-hidden
                rounded-[24px]
                border
                border-[#133B79]/10
                p-5
                shadow-[0_10px_28px_rgba(19,59,121,0.07),inset_0_1px_0_rgba(255,255,255,0.95)]
                backdrop-blur-[20px]
                backdrop-saturate-[180%]
                transition-all
                duration-500
                hover:-translate-y-0.5
                hover:border-[#133B79]/15
                hover:shadow-[0_16px_36px_rgba(19,59,121,0.10),inset_0_1px_0_rgba(255,255,255,1)]
              "
              style={{
                background: [
                  "radial-gradient(ellipse 90% 60% at 15% -10%, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.58) 40%, transparent 72%)",
                  "linear-gradient(145deg, rgba(255,255,255,0.76) 0%, rgba(245,250,255,0.58) 100%)",
                ].join(", "),
              }}
              data-aos="fade-right">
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

              <span
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  -bottom-14
                  left-1/2
                  h-28
                  w-[110%]
                  -translate-x-1/2
                  rounded-[50%]
                  bg-[#CFE7FF]/16
                  blur-3xl
                "
              />

              <div className="relative z-10">
                <h2 className="font-title text-lg font-semibold text-[#374151] md:text-2xl">
                  Pengajar Berpengalaman dan Siap Bantu Kamu Sukses
                </h2>

                <p className="mt-2 font-desc text-sm leading-relaxed text-[#374151] md:text-base">
                  Belajar bareng pengajar profesional yang sudah terbukti
                  membantu banyak siswa mencapai prestasi akademik terbaik.
                  Mereka bukan cuma mengajar, tapi juga jadi mentor yang ngerti
                  ritme belajar kamu. Dengan dukungan penuh dan bimbingan yang
                  sabar, kami pastikan kamu bisa menguasai materi pelajaran
                  dengan percaya diri— baik untuk ujian sekolah, OSN, atau
                  seleksi masuk universitas impianmu.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
