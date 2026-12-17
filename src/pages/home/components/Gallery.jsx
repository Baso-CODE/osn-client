import PropTypes from "prop-types";
const Gallery = ({ namaWilayah = "" }) => {
  const wilayah = namaWilayah?.trim() || "";
  const lokasi = wilayah ? ` di ${wilayah}` : "";

  const galleryItems = [
    {
      src: "/images/gallery-belajar/gallery-offline-1.webp",
      alt: `Dokumentasi kegiatan bimbel OSN offline Edumatrix Indonesia - Program bimbingan olimpiade${lokasi}`,
      label: "Offline",
      className: "md:h-80",
    },
    {
      src: "/images/gallery-belajar/gallery-offline-2.webp",
      alt: `Dokumentasi pembelajaran tatap muka Edumatrix Indonesia - Layanan les privat OSN${lokasi}`,
      label: "Offline",
      className: "md:col-span-2 md:h-80",
    },
    {
      src: "/images/gallery-belajar/gallery-online-3.webp",
      alt: `Dokumentasi kegiatan bimbel OSN online Edumatrix Indonesia untuk siswa SD, SMP, dan SMA${lokasi}`,
      label: "Online",
      className: "md:col-span-2 md:h-80",
    },
    {
      src: "/images/gallery-belajar/gallery-online-4.webp",
      alt: `Dokumentasi pembelajaran les privat olimpiade online bersama pengajar Edumatrix Indonesia - Layanan persiapan OSN${lokasi}`,
      label: "Online",
      className: "md:h-80",
    },
  ];

  return (
    <section className="h-full bg-white py-6 sm:py-8 lg:py-12">
      <div className="mx-auto max-w-[1240px] px-2">
        {/* HEADER */}
        <div className="mb-6 flex items-center justify-between gap-8 sm:mb-8 md:mb-12">
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-6 lg:gap-14">
            <h2 className="shrink-0 font-title text-3xl font-bold text-[#1e3a8a] md:max-w-[45%] lg:text-4xl">
              Galeri Pembelajaran OSN
              {lokasi}
            </h2>

            <p className="max-w-screen-sm font-desc text-sm font-medium leading-relaxed text-gray-700 md:text-base">
              Intip berbagai kegiatan pembelajaran Edumatrix Indonesia melalui
              program{" "}
              <strong>
                bimbel OSN dan les privat olimpiade online maupun offline
              </strong>
              {lokasi}. Kami menghadirkan pengalaman belajar yang interaktif dan
              menyenangkan untuk membantu siswa SD, SMP, dan SMA mempersiapkan
              diri menghadapi Olimpiade Sains Nasional (OSN).
            </p>
          </div>
        </div>

        {/* GALLERY */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:gap-6 xl:gap-8">
          {galleryItems.map((item, index) => (
            <a
              key={index}
              href="#"
              className={`
                group
                relative
                flex
                h-48
                items-end
                overflow-hidden
                rounded-[26px]

                border
                border-white/30

                shadow-[0_14px_32px_rgba(19,59,121,0.12),0_4px_12px_rgba(0,0,0,0.05),inset_0_1px_0_rgba(255,255,255,0.30)]

                transition-all
                duration-500

                hover:-translate-y-1
                hover:shadow-[0_22px_44px_rgba(19,59,121,0.16),0_7px_18px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.38)]

                ${item.className}
              `}>
              {/* IMAGE */}
              <img
                src={item.src}
                loading="lazy"
                decoding="async"
                alt={item.alt}
                className="
                  absolute
                  inset-0
                  h-full
                  w-full
                  object-cover
                  object-center

                  transition-transform
                  duration-700
                  ease-out

                  group-hover:scale-[1.06]
                "
              />

              {/* SMOOTH DARK GRADIENT */}
              <div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  bg-linear-to-t
                  from-[#031b3d]/75
                  via-[#031b3d]/10
                  to-transparent
                "
              />

              {/* SUBTLE GLASS REFLECTION */}
              <div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  bg-linear-to-br
                  from-white/12
                  via-transparent
                  to-transparent
                "
              />

              {/* TOP SPECULAR */}
              <span
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  inset-x-[8%]
                  top-0
                  h-px

                  bg-linear-to-r
                  from-transparent
                  via-white/60
                  to-transparent
                "
              />

              {/* GLASS INNER BORDER */}
              <span
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  inset-[1px]
                  rounded-[25px]
                  border
                  border-white/10
                "
              />

              {/* HOVER SHINE */}
              <span
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  -left-[60%]
                  top-0
                  z-20
                  h-full
                  w-[28%]
                  skew-x-[-20deg]

                  bg-linear-to-r
                  from-transparent
                  via-white/20
                  to-transparent

                  opacity-0

                  transition-all
                  duration-700

                  group-hover:left-[125%]
                  group-hover:opacity-100
                "
              />

              {/* LABEL */}
              <span
                className="
    relative
    z-30

    mb-4
    ml-4

    inline-flex
    items-center
    gap-2

    overflow-hidden
    rounded-full

    border
    border-[#133B79]/15

    px-3.5
    py-1.5

    font-desc
    text-sm
    font-bold
    text-[#133B79]

    shadow-[0_8px_20px_rgba(19,59,121,0.12),inset_0_1px_0_rgba(255,255,255,0.85)]

    backdrop-blur-[18px]
    backdrop-saturate-[180%]

    md:mb-5
    md:ml-5
    md:text-base
  "
                style={{
                  background:
                    "linear-gradient(145deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.72) 55%, rgba(235,245,255,0.68) 100%)",
                }}>
                <span
                  className={`h-2 w-2 rounded-full ${
                    item.label === "Online" ? "bg-[#09A76D]" : "bg-[#F68507]"
                  }`}
                />

                {item.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

Gallery.propTypes = {
  namaWilayah: PropTypes.string,
};

export default Gallery;
