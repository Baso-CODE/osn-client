import { useEffect, useState } from "react";
import { PiHandSwipeRightBold } from "react-icons/pi";
import "swiper/css";
import "swiper/css/effect-cards";
import { EffectCards } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { getAllSuccesStorysIsDeleted } from "../../../request/succesStory/getAllDeletedSuccessStory";
import { imageUrlClient } from "../../../utils/imageUrlClient";
function SuccessStory() {
  const [succesStories, setSuccessStories] = useState([]);

  useEffect(() => {
    async function fetchSuccessStories() {
      try {
        const result = await getAllSuccesStorysIsDeleted();
        setSuccessStories(result.data);
      } catch (error) {
        console.log("Failed to fetch success stories", error);
      }
    }
    fetchSuccessStories();
  }, []);

  return (
    <div className="flex justify-center items-center bg-[#04397D] min-h-screen py-10 xl:min-h-screen lg:min-h-[60vh]">
      <div className="flex flex-col gap-8 max-w-[1240px] w-full p-2 rounded-lg ">
        <div className="flex items-center justify-center">
          <h2 className="text-[28px] leading-[45px] sm:text-[35px] lg:text-[37px] lg:leading-[50px] text-[#FFFFFF] font-bold font-title text-center xl:w-[245px] xl:leading-[59px] xl:text-[40px]">
            Success Story
          </h2>
        </div>

        {/* Bagian Deskripsi dan Swiper */}
        <div className="flex flex-col xl:flex-row gap-8 items-center justify-center py-5">
          {/* Bagian Kiri: Title dan Deskripsi */}
          <div className="flex flex-col gap-4 max-w-[500px]">
            <h3 className="text-[22px] leading-[30px] sm:text-[28px] lg:text-[32px] text-[#FFFFFF] font-semibold font-title xl:text-start text-center">
              Tentang Success Story Edumatrix Indonesia
            </h3>
            <p className="text-white text-opacity-75 text-[14px] sm:text-[16px] xl:text-start text-center  font-medium lg:text-[18px] font-desc">
              Edumatrix Indonesia telah membantu banyak siswa meraih kesuksesan
              dirancang untuk memberikan dampak positif dan signifikan dalam
              perkembangan akademik dan pribadi setiap siswa. melalui pendekatan
              pendidikan yang inovatif.
            </p>
            <p className="text-white text-opacity-75 text-[14px] sm:text-[16px] xl:text-start text-center  font-medium   lg:text-[18px] font-desc">
              Dari bimbingan intensif hingga program pengembangan keterampilan,
              Success Story kami menunjukkan komitmen kami terhadap pendidikan
              yang berkualitas dan hasil yang nyata bagi setiap peserta didik.
            </p>

            <div className=" flex items-center lg:justify-start justify-center space-x-2 ">
              {/* <FaChevronLeft className="text-white text-3xl cursor-pointer" /> */}
              <span className="hover:text-white font-medium text-base text-[#faae17]">
                Swipe Card to see more
              </span>
              <PiHandSwipeRightBold
                className="text-[#ffb520] text-3xl cursor-pointer"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Bagian Kanan: Swiper Cards */}
          <Swiper
            effect={"cards"}
            grabCursor={true}
            modules={[EffectCards]}
            className="w-[60%] h-[80%] md:w-[400px] md:h-[100%] lg:w-[502px]  xl:w-[350px]">
            {succesStories.map((story, index) => (
              <SwiperSlide key={index}>
                <img
                  loading="lazy"
                  src={`${imageUrlClient}/succesStory-images/${story.image}`}
                  alt={`Succes story Siswa OSN Edumatirix Indonesia atas nama ${story.participantName}`}
                  className=" w-full h-full object-cover rounded-md"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}

export default SuccessStory;
