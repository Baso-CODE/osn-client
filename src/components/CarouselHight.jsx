import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const WA_LINK =
  "https://api.whatsapp.com/send?phone=6282174144728&text=Halo%20Kak%20Iva%20https://olimpiade.edumatrix-indonesia.com,%20Saya%20ingin%20tanya%20program%20belajar%20OSN%20yang%20ada%20di%20Edumatrix.%20Apa%20saja%20jenis%20program%20belajar%20dan%20pilihan%20paket";

const slides = [
  {
    src: "/images/carousel/carousel-OSN_MOB.webp",
    alt: "Bimbingan belajar OSN terbaik untuk membantu anak Anda meraih prestasi dalam Olimpiade Sains Nasional.",
  },
  {
    src: "/images/carousel/carousel-OSN_MOB2.webp",
    alt: "Persiapan Olimpiade Sains Nasional dengan tutor berpengalaman yang siap membantu anak Anda memahami materi OSN secara mendalam.",
  },
  {
    src: "/images/carousel/carousel-OSN_MOB3.webp",
    alt: "Program belajar intensif dan terstruktur untuk Olimpiade Sains Nasional, dirancang khusus untuk meningkatkan kemampuan akademis anak Anda.",
  },
];

const CarouselHight = () => {
  return (
    <div className="max-w-[1240px] px-2 mx-auto">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        loop={true}
        autoplay={{ delay: 2600, disableOnInteraction: false }}
        navigation={true}
        pagination={{ clickable: true }}
        className="w-full h-full rounded-lg">
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer">
              <img
                src={slide.src}
                alt={slide.alt}
                className="w-full h-full rounded-lg object-fill"
                width="4015"
                height="2101"
                loading={index === 0 ? "eager" : "lazy"}
              />
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CarouselHight;
