import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const WA_LINK =
  "https://api.whatsapp.com/send?phone=6282174144728&text=Halo%20Kak%20Iva%20https://olimpiade.edumatrix-indonesia.com,%20Saya%20ingin%20tanya%20program%20belajar%20OSN%20yang%20ada%20di%20Edumatrix.%20Apa%20saja%20jenis%20program%20belajar%20dan%20pilihan%20paket";

const slides = [
  {
    src: "/images/carousel/carousel-OSN_WEB-descktop.webp",
    alt: "Bimbingan belajar OSN terbaik untuk membantu anak Anda meraih prestasi dalam Olimpiade Sains Nasional.",
  },
  {
    src: "/images/carousel/carousel-OSN_WEB2-descktop.webp",
    alt: "Persiapan Olimpiade Sains Nasional dengan tutor berpengalaman yang siap membantu anak Anda memahami materi OSN secara mendalam.",
  },
  {
    src: "/images/carousel/carousel-OSN_WEB3-descktop.webp",
    alt: "Program belajar intensif dan terstruktur untuk Olimpiade Sains Nasional, dirancang khusus untuk meningkatkan kemampuan akademis anak Anda.",
  },
];

const CustomCarousel = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const navigationButtonClass = `
    group/nav
    absolute
    top-1/2
    z-30
    flex
    h-10
    w-10
    -translate-y-1/2
    items-center
    justify-center
    overflow-hidden
    rounded-full

    border
    border-white/35

    text-white

    shadow-[0_10px_30px_rgba(0,20,55,0.22),0_2px_7px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.48),inset_0_-1px_0_rgba(255,255,255,0.08)]

    backdrop-blur-[22px]
    backdrop-saturate-[190%]

    transition-all
    duration-300

    hover:scale-105
    hover:border-white/50
    hover:shadow-[0_14px_36px_rgba(0,20,55,0.28),0_3px_9px_rgba(0,0,0,0.10),inset_0_1px_0_rgba(255,255,255,0.58)]

    active:scale-95

    sm:h-12
    sm:w-12
    md:h-14
    md:w-14
  `;

  return (
    <div className="mx-auto max-w-[1240px] px-2">
      <div className="relative">
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          loop={true}
          autoplay={{
            delay: 2600,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          className="h-full w-full overflow-hidden rounded-[22px]">
          {slides.map((slide, index) => (
            <SwiperSlide key={slide.src}>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer">
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className="h-full w-full rounded-[22px] object-contain"
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </a>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* PREVIOUS */}
        <button
          ref={prevRef}
          type="button"
          aria-label="Slide sebelumnya"
          className={`${navigationButtonClass} left-3 sm:left-4 md:left-5`}
          style={{
            background: [
              "linear-gradient(145deg, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0.08) 46%, rgba(255,255,255,0.04) 100%)",
              "radial-gradient(circle at 30% 0%, rgba(255,255,255,0.30) 0%, transparent 45%)",
              "linear-gradient(145deg, rgba(4,57,125,0.48) 0%, rgba(4,57,125,0.30) 100%)",
            ].join(", "),
          }}>
          {/* Specular highlight */}
          <span
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              left-[20%]
              right-[20%]
              top-[1px]
              h-px
              bg-linear-to-r
              from-transparent
              via-white/80
              to-transparent
            "
          />

          {/* Soft reflection */}
          <span
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              -left-2
              -top-3
              h-7
              w-8
              rounded-full
              bg-white/15
              blur-md
            "
          />

          {/* Inner glass rim */}
          <span
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-[1px]
              rounded-full
              border
              border-white/10
            "
          />

          <ChevronLeft
            strokeWidth={2.2}
            className="
              relative
              z-10
              h-5
              w-5
              drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)]
              transition-transform
              duration-300
              group-hover/nav:-translate-x-0.5
              sm:h-6
              sm:w-6
            "
          />
        </button>

        {/* NEXT */}
        <button
          ref={nextRef}
          type="button"
          aria-label="Slide berikutnya"
          className={`${navigationButtonClass} right-3 sm:right-4 md:right-5`}
          style={{
            background: [
              "linear-gradient(145deg, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0.08) 46%, rgba(255,255,255,0.04) 100%)",
              "radial-gradient(circle at 30% 0%, rgba(255,255,255,0.30) 0%, transparent 45%)",
              "linear-gradient(145deg, rgba(4,57,125,0.48) 0%, rgba(4,57,125,0.30) 100%)",
            ].join(", "),
          }}>
          {/* Specular highlight */}
          <span
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              left-[20%]
              right-[20%]
              top-[1px]
              h-px
              bg-linear-to-r
              from-transparent
              via-white/80
              to-transparent
            "
          />

          {/* Soft reflection */}
          <span
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              -left-2
              -top-3
              h-7
              w-8
              rounded-full
              bg-white/15
              blur-md
            "
          />

          {/* Inner glass rim */}
          <span
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-[1px]
              rounded-full
              border
              border-white/10
            "
          />

          <ChevronRight
            strokeWidth={2.2}
            className="
              relative
              z-10
              h-5
              w-5
              drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)]
              transition-transform
              duration-300
              group-hover/nav:translate-x-0.5
              sm:h-6
              sm:w-6
            "
          />
        </button>
      </div>
    </div>
  );
};

export default CustomCarousel;
