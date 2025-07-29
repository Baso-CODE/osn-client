import { FaBriefcase } from "react-icons/fa";
import Tilt from "react-parallax-tilt";

const Features = () => {
  return (
    <div className=" md:pt-[68px] md:pb-[68px] pt-7 pb-7 mx-auto px-2 max-w-[1240px] ">
      <div className=" mt-8 grid grid-cols-1 xl:grid-cols-2 items-center gap-12 w-[100%] mx-auto">
        {/* image */}
        <Tilt>
          <div data-aos="fade-right">
            <img
              src={"/images/pengalaman-belajar-premium.webp"}
              alt="Ilustrasi fitur bimbingan belajar premium, menawarkan kursus online dan offline dengan pendekatan pembelajaran interaktif dan dukungan pengajaran profesional."
              width="835"
              loading="lazy"
              height="710"
            />
          </div>
        </Tilt>
        {/* text content */}
        <div>
          {/* subheading */}
          <div className=" flex items-center space-x-4" data-aos="fade-down">
            <div className=" w-12 h-12 bg-[#F68507] rounded-full flex items-center justify-center flex-col">
              <FaBriefcase className=" h-6 w-6 text-white" />
            </div>
            <h2 className=" text-xl  font-semibold font-title text-gray-800">
              Pengalaman belajar premium
            </h2>
          </div>
          {/* main heading */}
          <h3
            className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-title mt-8 font-bold md:leading-[3rem] lg:leading-[3.5rem] xl:leading-[3.9rem] text-[#04397d]"
            data-aos="fade-left">
            Menyediakan kursus online dan offline yang luar biasa
          </h3>
          <div className="mt-8 mb-6" data-aos="fade-up">
            <h2 className="text-lg md:text-2xl text-black text-opacity-70 font-semibold font-title">
              Kelebihan Metode Pembelajaran Kami
            </h2>
            <p className="text-base md:text-lg text-black text-opacity-70 mt-2 font-desc">
              Kami menawarkan berbagai metode pembelajaran yang dirancang untuk
              memenuhi berbagai gaya belajar. Dari sesi interaktif hingga materi
              yang dapat diakses kapan saja, kami memastikan Anda mendapatkan
              pengalaman belajar yang efektif dan menyenangkan.
            </p>
          </div>
          <div className="mt-8 mb-6" data-aos="fade-right">
            <h2 className="text-lg md:text-2xl text-black text-opacity-70 font-semibold font-title">
              Dukungan Pengajaran Profesional
            </h2>
            <p className="text-sm md:text-base text-black text-opacity-70 mt-2 font-desc">
              Tim pengajar kami terdiri dari para ahli di bidangnya yang siap
              membantu Anda mencapai tujuan akademis Anda. Dengan dukungan penuh
              dari para profesional, Anda akan mendapatkan bimbingan yang
              diperlukan untuk sukses.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
