import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { getAllPengajarIsDeleted } from "../../../request/pengajar/getAllIsDeletedPengajar";
import { imageUrlClient } from "../../../utils/imageUrlClient";

import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import "swiper/css/pagination";

import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from "swiper/modules";

const Pengajar = ({ namaWilayah = "" }) => {
  const [pengajarData, setPengajarData] = useState([]);

  useEffect(() => {
    const fetchPengajarData = async () => {
      try {
        const result = await getAllPengajarIsDeleted();

        if (Array.isArray(result.data)) {
          setPengajarData(result.data);
        } else {
          console.warn(
            "API did not return an array for pengajar data:",
            result,
          );
          setPengajarData([]);
        }
      } catch (error) {
        console.error("Error fetching pengajar data:", error);
        setPengajarData([]);
      }
    };

    fetchPengajarData();
  }, []);

  if (pengajarData.length === 0) {
    return null;
  }

  return (
    <section className="flex justify-center bg-white py-10 sm:py-16">
      <div className="w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-4xl text-center">
          <h2 className="font-title text-3xl font-extrabold text-[#133B79] lg:text-4xl">
            Pengajar Profesional Bimbel OSN
            {namaWilayah?.trim() ? ` di ${namaWilayah.trim()}` : ""}
          </h2>

          <p className="mt-4 font-desc text-sm leading-relaxed text-gray-600 md:text-base">
            Kenali Master Teacher Edumatrix Indonesia yang mendampingi siswa SD,
            SMP, dan SMA melalui program{" "}
            <strong>bimbel OSN dan les privat olimpiade</strong>
            {namaWilayah?.trim() ? ` di ${namaWilayah.trim()}` : ""}. Persiapkan
            diri menghadapi Olimpiade Sains Nasional dengan pembelajaran terarah
            bersama pengajar dari berbagai perguruan tinggi.
          </p>
        </div>

        <Swiper
          modules={[Pagination, Navigation, Autoplay, EffectCoverflow]}
          spaceBetween={20}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          effect="coverflow"
          grabCursor={true}
          centeredSlides={true}
          coverflowEffect={{
            rotate: 35,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: false,
          }}
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 16,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 24,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 30,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
            1280: {
              slidesPerView: 4,
              spaceBetween: 30,
            },
          }}
          className="mySwiper pb-16">
          {pengajarData.map((teacher, index) => (
            <SwiperSlide
              key={teacher.id || index}
              className="h-auto py-4 pb-10">
              <div
                className="
                  group
                  relative
                  flex
                  h-full
                  min-h-[390px]
                  cursor-pointer
                  flex-col
                  items-center

                  overflow-hidden
                  rounded-[30px]

                  border
                  border-[#133B79]/10

                  px-5
                  py-7

                  shadow-[0_14px_34px_rgba(19,59,121,0.10),0_4px_12px_rgba(0,0,0,0.03),inset_0_1px_0_rgba(255,255,255,0.95)]

                  backdrop-blur-[24px]
                  backdrop-saturate-[180%]

                  transition-all
                  duration-500

                  hover:-translate-y-1
                  hover:border-[#133B79]/15
                  hover:shadow-[0_22px_46px_rgba(19,59,121,0.14),0_7px_18px_rgba(0,0,0,0.04),inset_0_1px_0_rgba(255,255,255,1)]
                "
                style={{
                  background: [
                    "radial-gradient(ellipse 90% 55% at 18% -8%, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.62) 38%, transparent 72%)",
                    "radial-gradient(ellipse 120% 72% at 50% 115%, rgba(190,222,255,0.24) 0%, rgba(220,238,255,0.12) 46%, transparent 78%)",
                    "linear-gradient(145deg, rgba(255,255,255,0.80) 0%, rgba(247,251,255,0.66) 58%, rgba(238,247,255,0.60) 100%)",
                  ].join(", "),
                }}>
                {/* Top specular */}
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

                {/* Soft upper reflection */}
                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute
                    -left-14
                    -top-14
                    h-36
                    w-44
                    rounded-full
                    bg-white/45
                    blur-3xl
                  "
                />

                {/* Smooth bottom refraction */}
                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute
                    -bottom-20
                    left-1/2
                    h-40
                    w-[125%]
                    -translate-x-1/2
                    rounded-[50%]
                    bg-[#B9DDFF]/20
                    blur-3xl
                  "
                />

                {/* Inner glass edge */}
                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute
                    inset-[1px]
                    rounded-[29px]
                    border
                    border-white/65
                  "
                />

                {/* Hover reflection */}
                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute
                    -left-[65%]
                    top-0
                    z-30
                    h-full
                    w-[30%]
                    skew-x-[-20deg]

                    bg-linear-to-r
                    from-transparent
                    via-white/45
                    to-transparent

                    opacity-0

                    transition-all
                    duration-700

                    group-hover:left-[125%]
                    group-hover:opacity-100
                  "
                />

                <div className="relative z-10 mb-6">
                  {/* Glass photo frame */}
                  <div
                    className="
                      relative
                      flex
                      h-[164px]
                      w-[164px]
                      items-center
                      justify-center

                      overflow-hidden
                      rounded-full

                      border
                      border-white/70

                      shadow-[0_12px_28px_rgba(19,59,121,0.15),inset_0_1px_0_rgba(255,255,255,0.95)]

                      backdrop-blur-[18px]
                      backdrop-saturate-[180%]
                    "
                    style={{
                      background: [
                        "linear-gradient(145deg, rgba(255,255,255,0.90) 0%, rgba(214,235,255,0.62) 100%)",
                        "linear-gradient(135deg, #133B79 0%, #056FCB 100%)",
                      ].join(", "),
                    }}>
                    <span
                      aria-hidden="true"
                      className="
                        pointer-events-none
                        absolute
                        inset-x-[15%]
                        top-0
                        z-20
                        h-px
                        bg-linear-to-r
                        from-transparent
                        via-white
                        to-transparent
                      "
                    />

                    <img
                      loading="lazy"
                      src={`${imageUrlClient}/pengajar-images/${teacher.foto_pengajar}`}
                      alt={`Foto ${teacher.nama_pengajar} - Master Teacher OSN Edumatrix Indonesia${teacher.university?.trim() ? ` (${teacher.university.trim()})` : ""}`}
                      className="
                        relative
                        z-10
                        h-36
                        w-36
                        rounded-full
                        object-cover

                        transition-transform
                        duration-500
                        ease-out

                        group-hover:scale-105
                      "
                      width="144"
                      height="144"
                    />
                  </div>
                </div>

                <div className="relative z-10 flex w-full flex-1 flex-col items-center">
                  <h3 className="mb-2 text-center font-title text-xl font-bold text-gray-900 transition-colors duration-300 group-hover:text-[#133B79]">
                    {teacher.nama_pengajar}
                  </h3>

                  <p className="mb-5 text-center font-desc text-sm font-medium text-gray-500">
                    Master Teacher Olimpiade Sains (OSN)
                  </p>

                  <div
                    className="
                      relative
                      mt-auto
                      inline-flex
                      max-w-[95%]
                      items-center
                      justify-center

                      overflow-hidden
                      rounded-full

                      border
                      border-[#133B79]/15

                      px-4
                      py-2

                      text-center
                      font-desc
                      text-xs
                      font-semibold
                      text-[#133B79]

                      shadow-[0_7px_18px_rgba(19,59,121,0.08),inset_0_1px_0_rgba(255,255,255,0.90)]

                      backdrop-blur-[16px]
                      backdrop-saturate-[180%]
                    "
                    style={{
                      background:
                        "linear-gradient(145deg, rgba(255,255,255,0.88) 0%, rgba(218,238,255,0.68) 100%)",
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
                        via-white
                        to-transparent
                      "
                    />

                    <span className="relative z-10 break-words">
                      {teacher.university}
                    </span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

Pengajar.propTypes = {
  namaWilayah: PropTypes.string,
};

export default Pengajar;
