"use client";

import { useEffect, useState } from "react";
import { getAllSuccesStorysIsDeleted } from "../request/succesStory/getAllDeletedSuccessStory";
import { imageUrlClient } from "../utils/imageUrlClient";

const SuccessStoryGrid = () => {
  const [successStories, setSuccessStories] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    const fetchSuccessStories = async () => {
      try {
        const result = await getAllSuccesStorysIsDeleted();
        if (Array.isArray(result.data)) {
          setSuccessStories(result.data);
        } else {
          console.warn("API tidak mengembalikan array:", result);
          setSuccessStories([]);
        }
      } catch (error) {
        console.error("Gagal fetch success stories", error);
        setSuccessStories([]);
      }
    };

    fetchSuccessStories();
  }, []);

  if (successStories.length === 0) return null;

  const handleShowMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  return (
    <section className="py-8 sm:py-12 bg-gradient-to-r from-[#04397d] to-[#023ea9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white text-center mb-4 sm:mb-6">
          Kisah Sukses Alumni Kami
        </h2>

        <p className="text-lg sm:text-xl text-white text-center mb-8 sm:mb-12 max-w-3xl mx-auto opacity-90">
          Mereka adalah bukti nyata keberhasilan program bimbingan kami.
          Bergabunglah dengan Edumatrix Indonesia dan jadilah kisah sukses
          berikutnya!
        </p>

        {/* GRID */}
        <div
          className="
          grid gap-4
          grid-cols-2 
          sm:grid-cols-3 
          md:grid-cols-4 
          lg:grid-cols-6
        ">
          {successStories.slice(0, visibleCount).map((story, index) => (
            <div key={index} className="w-full">
              <img
                src={`${imageUrlClient}/succesStory-images/${story.image}`}
                alt="Kisah Sukses Alumni Edumatrix Indonesia"
                className="rounded-md w-full h-[220px] sm:h-[260px] md:h-[280px] lg:h-[300px] object-cover shadow-lg transition duration-300 hover:scale-105"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* SHOW MORE BUTTON */}
        {visibleCount < successStories.length && (
          <div className="text-center mt-8">
            <button
              onClick={handleShowMore}
              className="px-6 py-3 bg-white text-blue-700 font-semibold rounded-lg shadow hover:bg-gray-100 transition">
              Tampilkan Lebih Banyak
            </button>
          </div>
        )}

        {/* OPTIONAL: kalau sudah habis */}
        {visibleCount >= successStories.length && (
          <p className="text-center text-white mt-6 opacity-70">
            Semua kisah sudah ditampilkan
          </p>
        )}
      </div>
    </section>
  );
};

export default SuccessStoryGrid;
