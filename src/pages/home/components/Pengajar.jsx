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

const Pengajar = () => {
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
    <div className="flex justify-center bg-[#FFFFFF] py-10 sm:py-16">
      <div className="max-w-[1440px] w-full px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-[#133B79] text-3xl font-extrabold font-title lg:text-5xl mb-12 animate-fade-in-up">
          Our Professional Master Teacher
        </h2>

        <Swiper
          modules={[Pagination, Navigation, Autoplay, EffectCoverflow]}
          spaceBetween={20}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          // navigation={true}
          effect={"coverflow"}
          grabCursor={true}
          centeredSlides={true}
          coverflowEffect={{
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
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
            <SwiperSlide key={index}>
              <div className="relative overflow-hidden group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 ease-in-out transform hover:-translate-y-2 cursor-pointer h-full p-6 flex flex-col items-center">
                <div className="relative mb-6">
                  <img
                    loading="lazy"
                    src={`${imageUrlClient}/pengajar-images/${teacher.foto_pengajar}`}
                    alt={teacher.nama_pengajar}
                    className="w-36 h-36 rounded-full mx-auto object-cover border-4 border-indigo-600 shadow-xl transition-transform duration-500 ease-in-out group-hover:scale-110 group-hover:rotate-3"
                    width="144"
                    height="144"
                  />

                  <div className="absolute inset-0 rounded-full bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </div>

                <h3 className="text-xl font-bold text-gray-800 mb-2 font-title">
                  {teacher.nama_pengajar}
                </h3>
                <p className="text-sm text-gray-600 font-desc mb-4 text-center">
                  Master Teacher
                </p>

                <div className="bg-gradient-to-r from-blue-700 to-indigo-600 text-white text-xs font-semibold px-4 py-2 rounded-full shadow-md text-center inline-block max-w-[90%] break-words">
                  {teacher.university}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Pengajar;
