import Marquee from "react-fast-marquee";

const images = [
  {
    src: "/images/media/kompas.webp",
    alt: "Kompas meliput layanan bimbingan belajar dan les privat unggulan dari Edumatrix Indonesia.",
  },
  {
    src: "/images/media/krjogja.webp",
    alt: "KR Jogja menyoroti inovasi program les privat dan bimbel dari Edumatrix Indonesia di Yogyakarta.",
  },
  {
    src: "/images/media/idn.webp",
    alt: "IDN Times memberikan ulasan tentang layanan les privat Olimpiade Sains Nasional (OSN) oleh Edumatrix Indonesia.",
  },
  {
    src: "/images/media/kumparan.webp",
    alt: "Kumparan membahas layanan bimbel online dan les privat dari Edumatrix Indonesia dengan tutor profesional.",
  },
  {
    src: "/images/media/liputan.webp",
    alt: "Liputan6 menyoroti program bimbingan belajar Edumatrix Indonesia yang membantu siswa meraih prestasi akademis.",
  },
  {
    src: "/images/media/jogja-aja.webp",
    alt: "Jogja Aja meliput layanan les privat profesional dari Edumatrix Indonesia untuk siswa di Yogyakarta.",
  },
  {
    src: "/images/media/tribunjogja.webp",
    alt: "Tribun Jogja mengulas program bimbingan belajar unggulan Edumatrix Indonesia yang mendukung siswa mencapai tujuan akademis.",
  },
];

const MediaMassa = () => {
  return (
    <div className="bg-[#04397D] relative">
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-[#04397D] via-transparent to-[#04397D]" />
      {/* Title */}
      <div className="text-center py-4">
        <h2 className="text-white  md:text-2xl lg:text-3xl font-bold font-title">
          Telah Diliput oleh:
        </h2>
      </div>
      <div className="overflow-hidden whitespace-nowrap py-4">
        {/* Horizontal Marquee */}
        <Marquee
          direction="left"
          speed={50}
          gradient={false} // No gradient effect
          className="flex">
          {images.map((image, index) => (
            <img
              loading="lazy"
              key={index}
              src={image.src}
              alt={image.alt}
              className="inline-block mx-4 h-[70px] rounded-md"
            />
          ))}
        </Marquee>
      </div>

      <div className="overflow-hidden whitespace-nowrap py-4">
        {/* Reverse Horizontal Marquee */}
        <Marquee
          direction="right"
          speed={50}
          gradient={false} // No gradient effect
          className="flex">
          {images.map((image, index) => (
            <img
              loading="lazy"
              key={index}
              src={image.src}
              alt={image.alt}
              className="inline-block mx-4 h-[70px] rounded-md"
            />
          ))}
        </Marquee>
      </div>
    </div>
  );
};

export default MediaMassa;
