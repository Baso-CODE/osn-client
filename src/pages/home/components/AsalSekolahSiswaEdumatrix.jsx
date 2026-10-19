import { useState } from "react";
import { schools } from "../data/school";
const INITIAL_LIMIT = 36;

const AsalSekolahSiswaEdumatrix = () => {
  const [visibleCount, setVisibleCount] = useState(INITIAL_LIMIT);
  const visibleSchools = schools.slice(0, visibleCount);
  const hasMore = visibleCount < schools.length;
  return (
    <section className="flex flex-col items-center bg-[#04397D] text-white lg:h-[60vh] xl:min-h-screen">
      <div className="flex w-full max-w-[1240px] flex-col px-2">
        <div className="py-10">
          <h2 className="mb-10 text-center font-title text-[28px] font-bold leading-[45px] text-white sm:text-[35px] lg:text-[37px]">
            Asal Sekolah Siswa Edumatrix
          </h2>

          {/* LIQUID GLASS CONTAINER */}
          <div
            className="
              custom-scrollbar
              relative
              max-h-[560px]
              overflow-auto
              rounded-[30px]
              border
              border-white/20
              p-4
              shadow-[0_18px_45px_rgba(0,20,55,0.22),inset_0_1px_0_rgba(255,255,255,0.25)]
              backdrop-blur-[24px]
              backdrop-saturate-[190%]
              sm:p-5
              md:p-6
            "
            style={{
              background: [
                "linear-gradient(145deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.055) 45%, rgba(255,255,255,0.025) 100%)",
                "radial-gradient(ellipse 75% 45% at 15% -5%, rgba(255,255,255,0.14) 0%, transparent 70%)",
              ].join(", "),
            }}>
            {/* TOP SPECULAR */}
            <span
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                inset-x-[8%]
                top-0
                z-20
                h-px
                bg-linear-to-r
                from-transparent
                via-white/55
                to-transparent
              "
            />

            {/* UPPER GLASS REFLECTION */}
            <span
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                -left-14
                -top-16
                h-36
                w-48
                rounded-full
                bg-white/[0.07]
                blur-3xl
              "
            />

            {/* SMOOTH BOTTOM REFRACTION */}
            <span
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                -bottom-24
                left-1/2
                h-44
                w-[120%]
                -translate-x-1/2
                rounded-[50%]
                bg-white/[0.035]
                blur-3xl
              "
            />

            {/* INNER GLASS EDGE */}
            <span
              aria-hidden="true"
              className="
                pointer-events-none
                absolute
                inset-[1px]
                rounded-[29px]
                border
                border-white/10
              "
            />

            <div className="relative z-10 grid grid-cols-1 gap-x-5 gap-y-1 md:grid-cols-2 lg:grid-cols-3">
              {visibleSchools.map((school, index) => (
                <div
                  key={`${school}-${index}`}
                  className="
                    group
                    relative
                    flex
                    min-w-0
                    items-center
                    gap-3
                    rounded-[14px]
                    px-3
                    py-2.5
                    font-desc
                    text-sm
                    font-medium
                    text-white/90
                    transition-all
                    duration-300
                    hover:bg-white/[0.07]
                    hover:text-white
                  ">
                  {/* DOT */}
                  <span
                    className="
                      h-2
                      w-2
                      shrink-0
                      rounded-full
                      bg-[#faae17]
                      shadow-[0_0_10px_rgba(250,174,23,0.50)]
                      transition-all
                      duration-300
                      group-hover:scale-125
                      group-hover:shadow-[0_0_14px_rgba(250,174,23,0.75)]
                    "
                  />

                  <span className="min-w-0 break-words leading-relaxed">
                    {school}
                  </span>

                  {/* SUBTLE HOVER SPECULAR */}
                  <span
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute
                      inset-x-[15%]
                      top-0
                      h-px
                      bg-linear-to-r
                      from-transparent
                      via-white/20
                      to-transparent
                      opacity-0
                      transition-opacity
                      duration-300
                      group-hover:opacity-100
                    "
                  />
                </div>
              ))}
            </div>

            {hasMore && (
              <div className="relative z-10 mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount((prev) =>
                      Math.min(prev + 36, schools.length),
                    )
                  }
                  className="rounded-full border border-white/30 bg-white/10 px-6 py-3 font-desc text-sm font-semibold text-white transition hover:bg-white/20">
                  Lihat Sekolah Lainnya
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AsalSekolahSiswaEdumatrix;
