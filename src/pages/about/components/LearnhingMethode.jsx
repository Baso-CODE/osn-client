import Tilt from "react-parallax-tilt";
import { cardsLearningMethod } from "../../home/data/learningMethods";
import classNames from "classnames";

const LearnhingMethode = () => {
  return (
    <section className="bg-white flex justify-center my-12 items-center">
      <div className=" max-w-[1240px]  px-6">
        <div className="   w-full">
          <div className=" mx-auto text-center">
            <h1
              className="text-[32px] md:text-[48px] lg:text-[64px] font-bold mb-8 font-title text-[#133B79]"
              data-aos="fade-down">
              Learning Method
            </h1>
            <div className="flex justify-center" data-aos="fade-up">
              <p className="text-lg font-bold text-[#131a7999] mb-8 mx-auto max-w-3xl text-center">
                Metode Belajar yang digunakan yaitu personal one on one (1 siswa
                1 mentor) dan juga tersedia Small Class. Program belajar
                didesain secara sistematis, terstruktur, terukur dan teruji.
                Pembelajaran Tematik berdasar Statistik Soal yang diujikan.
                Fokus menerapkan Pola Sukses yang sudah proven. <br />
                Pastikan pilih partner terbaik untuk kesuksesan dan masa
                depanmu, EDUMATRIX Indonesia!
              </p>
            </div>

            {/* Grid Configuration */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mt-10">
              {cardsLearningMethod.map((card, index) => {
                const animation = classNames({
                  "fade-right": index === 0 || index === 1,
                  "fade-left": index === 2 || index === 3,
                });
                const delay = index === 0 ? 700 : index === 3 ? 700 : 0;
                return (
                  <div key={index} data-aos={animation} data-aos-delay={delay}>
                    <Tilt className="bg-[#F6FAFF] shadow-md rounded-lg p-6 sm:p-6 text-center">
                      <img
                        src={card.img}
                        loading="lazy"
                        alt="learnhing methode"
                        className="mx-auto mb-4"
                      />
                      <h3 className="text-lg sm:text-xl font-semibold mb-2 font-title uppercase text-[#133B79]">
                        {card.title}
                      </h3>
                      <p className="text-gray-600 font-desc text-sm sm:text-base md:text-sm font-bold text-center leading-5">
                        {card.description}
                      </p>
                    </Tilt>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearnhingMethode;
