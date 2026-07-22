"use client";

import { useState } from "react";

const testimoniImages = [
  {
    image: "ibunda_alifah_shahira.webp",
    alt: "Testimoni Ibunda Alifah Shira Orang Tua Siswa Edumatrix Indonesia",
  },
  {
    image: "Ibunda_arkana_haqqa_saleh.webp",
    alt: "Testimoni Ibunda Arkana Haqqa Saleh Orang Tua Siswa Edumatrix Indonesia",
  },
  {
    image: "ibunda_dzakiya_al_kamila.webp",
    alt: "Testimoni Ibunda Dzakiya Al Kamila Orang Tua Siswa Edumatrix Indonesia",
  },
  {
    image: "ibunda_fauzan_cellio.webp",
    alt: "Testimoni Ibunda Fauzan Cellio Orang Tua Siswa Edumatrix Indonesia",
  },
  {
    image: "ibunda_M_Hanief_Ardhi.webp",
    alt: "Testimoni Ibunda M Hanief Ardhi Orang Tua Siswa Edumatrix Indonesia",
  },
  {
    image: "Ibunda_M_Rugby_Arfandy.webp",
    alt: "Testimoni Ibunda M Rugby Arfandy Orang Tua Siswa Edumatrix Indonesia",
  },
];

const TestimoniOrangTua = () => {
  const [visibleCount, setVisibleCount] = useState(6);

  if (testimoniImages.length === 0) return null;

  const handleShowMore = () => {
    setVisibleCount((prev) => prev + 5);
  };

  return (
    <section className="py-8 sm:py-12 bg-gradient-to-r from-[#04397d] to-[#023ea9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white text-center mb-4 sm:mb-6 font-title">
          Testimoni Orang Tua Murid
        </h2>

        <p className="text-xl sm:text-md text-white text-center mb-8 sm:mb-12 max-w-3xl mx-auto opacity-90 font-desc">
          Kepercayaan orang tua adalah motivasi terbesar kami. Berikut
          pengalaman nyata dari para orang tua yang telah mempercayakan
          pendidikan anaknya kepada Edumatrix Indonesia.
        </p>

        {/* GRID */}
        <div
          className="
            grid gap-4
            grid-cols-2
            sm:grid-cols-3
          ">
          {testimoniImages.slice(0, visibleCount).map((item, index) => (
            <div key={index} className="w-full">
              <img
                src={`/images/testimoni-ortu/${item.image}`}
                alt={item.alt}
                className="rounded-md w-full h-full object-contain shadow-lg transition duration-300 hover:scale-105"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* SHOW MORE BUTTON */}
        {visibleCount < testimoniImages.length && (
          <div className="text-center mt-8">
            <button
              onClick={handleShowMore}
              className="px-6 py-3 bg-white text-blue-700 font-semibold rounded-lg shadow hover:bg-gray-100 transition">
              Tampilkan Lebih Banyak
            </button>
          </div>
        )}

        {/* SEMUA SUDAH DITAMPILKAN */}
        {visibleCount >= testimoniImages.length && (
          <p className="text-center text-white mt-6 opacity-70">
            Semua testimoni sudah ditampilkan
          </p>
        )}
      </div>
    </section>
  );
};

export default TestimoniOrangTua;
