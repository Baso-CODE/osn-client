const YouTubeShortEmbed = () => {
  const videoId = "Pi0jI_mvQRw";
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=0&controls=1&modestbranding=1&rel=0&showinfo=0`;

  return (
    <section className="relative py-16 bg-white overflow-hidden">
      <div className=" max-w-[1240px] mx-auto px-4 ">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 lg:items-center">
          <div className="relative flex justify-center items-center mb-12 lg:mb-0">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-center items-center">
              <div className="bg-orange-200 rounded-lg w-72 h-[350px] sm:w-80 sm:h-[400px] lg:w-96 lg:h-[450px] transform -rotate-6 opacity-70"></div>
              <div className="absolute bg-orange-300 rounded-lg w-64 h-[300px] sm:w-72 sm:h-[350px] lg:w-80 lg:h-[400px] transform rotate-3 opacity-60"></div>
            </div>

            <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-sm rounded-lg overflow-hidden shadow-2xl z-10">
              <div className="relative w-full pt-[177.77%]">
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={embedUrl}
                  title="Strategi Jitu Lolos OSN | Edumatrix Indonesia"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"></iframe>
              </div>
            </div>
          </div>

          <div className="text-start">
            <p className="text-sm font-semibold font-title text-[#04397d] uppercase tracking-wide mb-2">
              Rahasia Juara Olimpiade Sains
            </p>
            <h2 className="text-3xl font-extrabold text-[#04397d] sm:text-4x font-titlel">
              Raih Prestasi Gemilang di OSN <br className="hidden sm:inline" />{" "}
              Bersama Edumatrix!
            </h2>
            <p className="mt-4 text-lg  text-gray-600 font-desc">
              Edumatrix Indonesia hadir dengan bimbingan les privat terbaik
              untuk Olimpiade Sains Nasional (OSN). Kami membimbing Anda dengan
              strategi jitu dan pengajar ahli untuk meraih medali emas impian
              Anda!
            </p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700 font-desc">
              <div className="flex items-start">
                <svg
                  className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-1"
                  fill="currentColor"
                  viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Pengajar Berpengalaman & Peraih Medali OSN</span>
              </div>
              <div className="flex items-start">
                <svg
                  className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-1"
                  fill="currentColor"
                  viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Materi Komprehensif Sesuai Silabus Terbaru</span>
              </div>
              <div className="flex items-start">
                <svg
                  className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-1"
                  fill="currentColor"
                  viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Simulasi Ujian & Pembahasan Mendalam</span>
              </div>
              <div className="flex items-start">
                <svg
                  className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-1"
                  fill="currentColor"
                  viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>Mentoring & Evaluasi Belajar Personal</span>
              </div>
            </div>

            {/* Tombol Aksi */}
            <div className="mt-8">
              <a
                href="https://olimpiade.edumatrix-indonesia.com/contact"
                className="inline-flex items-center justify-center px-6 py-3 w-full md:w-[60%] lg:w-[70%] xl:w-[50%] border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 shadow-lg transition duration-300 ease-in-out transform hover:-translate-y-1"
                target="_blank" // Buka di tab baru
                rel="noopener noreferrer">
                Daftar Sekarang untuk OSN{" "}
                <span className="ml-2 text-xl">&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default YouTubeShortEmbed;
