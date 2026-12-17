import PropTypes from "prop-types";
const Pilihan = ({ namaWilayah = "" }) => {
  return (
    <div className=" flex justify-center">
      <section className="relative  mt-20 lg:mt-0 ">
        <div className="relative w-full h-full">
          <img
            loading="lazy"
            src="/images/background-belajar-offline-online-edumatrix.webp"
            alt={`Ilustrasi pilihan belajar online maupun offline Edumatrix Indonesia${namaWilayah?.trim() ? ` di ${namaWilayah.trim()}` : ""}`}
            className="w-[100%] h-[100%] object-cover"
            width="4096"
            height="1570"
          />
        </div>
        <div className="absolute top-0 left-0 bottom-0 w-full flex items-center justify-between sm:flex-wrap flex-wrap     lg:flex-nowrap">
          <div className="w-[50%] h-full flex flex-col justify-end items-start">
            <div className="relative shrink-0">
              <img
                loading="lazy"
                src="/images/pilihan-belajar-offline-atau-offline.webp"
                alt={`Ilustrasi siswa pada program bimbel OSN dan les privat olimpiade online maupun offline Edumatrix Indonesia${namaWilayah?.trim() ? ` di ${namaWilayah.trim()}` : ""}`}
                className="h-auto object-contain"
              />
            </div>
          </div>

          <div className="w-1/2">
            <div className="relative ml-auto mt-0 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 xl:mt-0">
              <h2 className="hidden justify-center text-center font-bold text-white md:flex md:text-[25px] lg:mb-[35px] lg:h-[50px] lg:w-[400px] lg:text-[35px] xl:mb-[45px] xl:h-[59px] xl:w-[491px] xl:text-[40px]">
                Pilih Metode Belajarmu
              </h2>

              <div className="flex flex-col gap-2 lg:gap-4">
                <div
                  className="
                    relative
                    flex
                    h-auto
                    w-[120px]
                    items-center
                    justify-center
                    overflow-hidden
                    rounded-xl
                    border
                    border-white/20
                    px-4
                    py-2
                    font-title
                    text-sm
                    font-bold
                    uppercase
                    text-white
                    shadow-[0_12px_28px_rgba(0,20,55,0.16),inset_0_1px_0_rgba(255,255,255,0.24)]
                    backdrop-blur-[18px]
                    backdrop-saturate-[180%]
                    transition-all
                    duration-500
                    hover:-translate-y-0.5
                    sm:w-[240px]
                    sm:px-6
                    sm:py-3
                    sm:text-lg
                    md:text-xl
                    lg:h-[70px]
                    lg:w-[360px]
                    lg:rounded-3xl
                    lg:text-[40px]
                    xl:h-[92px]
                    xl:w-[420px]
                    xl:text-[48px]
                  "
                  style={{
                    background: [
                      "linear-gradient(145deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 42%, transparent 70%)",
                      "radial-gradient(circle at 18% -20%, rgba(255,255,255,0.18) 0%, transparent 38%)",
                      "linear-gradient(135deg, #079766 0%, #09A76D 55%, #10B981 100%)",
                    ].join(", "),
                  }}>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-[12%] top-0 h-px bg-linear-to-r from-transparent via-white/55 to-transparent"
                  />

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[65%] top-0 h-full w-[30%] skew-x-[-20deg] bg-linear-to-r from-transparent via-white/25 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
                  />

                  <span className="relative z-10">Online</span>
                </div>

                <div
                  className="
                    relative
                    flex
                    h-auto
                    w-[120px]
                    items-center
                    justify-center
                    overflow-hidden
                    rounded-xl
                    border
                    border-white/20
                    px-4
                    py-2
                    font-title
                    text-sm
                    font-bold
                    uppercase
                    text-white
                    shadow-[0_12px_28px_rgba(0,20,55,0.16),inset_0_1px_0_rgba(255,255,255,0.24)]
                    backdrop-blur-[18px]
                    backdrop-saturate-[180%]
                    transition-all
                    duration-500
                    hover:-translate-y-0.5
                    sm:w-[240px]
                    sm:px-6
                    sm:py-3
                    sm:text-lg
                    md:text-xl
                    lg:h-[70px]
                    lg:w-[360px]
                    lg:rounded-3xl
                    lg:text-[40px]
                    xl:h-[92px]
                    xl:w-[420px]
                    xl:text-[48px]
                  "
                  style={{
                    background: [
                      "linear-gradient(145deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 42%, transparent 70%)",
                      "radial-gradient(circle at 18% -20%, rgba(255,255,255,0.18) 0%, transparent 38%)",
                      "linear-gradient(135deg, #A91520 0%, #C41926 55%, #D92834 100%)",
                    ].join(", "),
                  }}>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-[12%] top-0 h-px bg-linear-to-r from-transparent via-white/55 to-transparent"
                  />

                  <span className="relative z-10">Offline</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute w-[100%]  bg-[#04397D]"></div>
      </section>
    </div>
  );
};

Pilihan.propTypes = {
  namaWilayah: PropTypes.string,
};

export default Pilihan;
