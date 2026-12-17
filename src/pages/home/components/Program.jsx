import PropTypes from "prop-types";
/* eslint-disable react/jsx-key */

import {
  AiOutlineBulb,
  AiOutlineCheckCircle,
  AiOutlineCheckSquare,
  AiOutlineStar,
  AiOutlineUser,
} from "react-icons/ai";
import { TbMessageCircleQuestion } from "react-icons/tb";

import { useEffect, useState } from "react";
import { getAllProgramBelajarIsDeleted } from "../../../request/program/getAllIsDeletedProgram";
import { imageUrlClient } from "../../../utils/imageUrlClient";

const icons = [
  <AiOutlineBulb className="text-blue-900" aria-hidden="true" />,
  <AiOutlineCheckCircle className="text-orange-500" aria-hidden="true" />,
  <AiOutlineStar className="text-blue-900" aria-hidden="true" />,
  <AiOutlineUser className="text-orange-500" aria-hidden="true" />,
  <AiOutlineCheckSquare className="text-blue-900" aria-hidden="true" />,
  <TbMessageCircleQuestion className="text-orange-500" aria-hidden="true" />,
];

const Program = ({ namaWilayah = "" }) => {
  const [programData, setProgramData] = useState([]);

  useEffect(() => {
    const fetchProgramData = async () => {
      try {
        const programResult = await getAllProgramBelajarIsDeleted();
        setProgramData(programResult.data);
      } catch (error) {
        console.error("Error fetching program data:", error);
      }
    };

    fetchProgramData();
  }, []);

  const animations = [
    "fade-down-right",
    "fade-down",
    "fade-down-left",
    "fade-up-right",
    "fade-up",
    "fade-up-left",
  ];

  return (
    <section className="my-28 flex items-center justify-center bg-white">
      <div className="w-full max-w-[1240px] px-2">
        <div className="container mx-auto">
          <div className="mb-16 flex items-center justify-center">
            <h2 className="font-title text-center text-[40px] font-bold text-blue-900">
              Fitur Program
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {programData?.map((item, index) => {
              const isBlue = index % 2 === 0;

              return (
                <div
                  key={item.id}
                  data-aos={animations[index]}
                  className="
                    group/card
                    relative
                    overflow-hidden
                    rounded-[28px]

                    border
                    border-white/20

                    p-8
                    text-white

                    shadow-[0_16px_38px_rgba(4,57,125,0.16),0_4px_12px_rgba(0,0,0,0.06),inset_0_1px_0_rgba(255,255,255,0.20)]

                    backdrop-blur-[20px]
                    backdrop-saturate-[180%]

                    transition-all
                    duration-500
                    ease-out

                    hover:-translate-y-1
                    hover:shadow-[0_22px_48px_rgba(4,57,125,0.20),0_7px_18px_rgba(0,0,0,0.07),inset_0_1px_0_rgba(255,255,255,0.28)]
                  "
                  style={{
                    background: isBlue
                      ? [
                          "linear-gradient(145deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 34%, transparent 58%)",
                          "radial-gradient(circle at 14% -12%, rgba(255,255,255,0.20) 0%, transparent 36%)",
                          "radial-gradient(circle at 100% 100%, rgba(77,163,255,0.22) 0%, transparent 42%)",
                          "linear-gradient(155deg, #04397D 0%, #0555A5 50%, #056FCB 100%)",
                        ].join(", ")
                      : [
                          "linear-gradient(145deg, rgba(255,255,255,0.17) 0%, rgba(255,255,255,0.045) 34%, transparent 58%)",
                          "radial-gradient(circle at 14% -12%, rgba(255,255,255,0.22) 0%, transparent 36%)",
                          "radial-gradient(circle at 100% 100%, rgba(255,196,90,0.24) 0%, transparent 42%)",
                          "linear-gradient(155deg, #E86400 0%, #F47B0A 50%, #FF9228 100%)",
                        ].join(", "),
                  }}>
                  {/* TOP SPECULAR */}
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
                      via-white/45
                      to-transparent
                    "
                  />

                  {/* UPPER REFLECTION */}
                  <span
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute
                      -left-12
                      -top-12
                      h-28
                      w-36
                      rounded-full
                      bg-white/10
                      blur-2xl
                    "
                  />

                  {/* BOTTOM REFRACTION */}
                  <span
                    aria-hidden="true"
                    className={`
                      pointer-events-none
                      absolute
                      -bottom-16
                      left-1/2
                      h-32
                      w-[110%]
                      -translate-x-1/2
                      rounded-[50%]
                      blur-3xl

                      ${isBlue ? "bg-[#4DA3FF]/14" : "bg-[#FFD28A]/12"}
                    `}
                  />

                  {/* INNER EDGE */}
                  <span
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute
                      inset-[1px]
                      rounded-[27px]
                      border
                      border-white/10
                    "
                  />

                  {/* HOVER SHINE */}
                  <span
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute
                      -left-[70%]
                      top-0
                      z-30
                      h-full
                      w-[34%]
                      skew-x-[-20deg]
                      bg-linear-to-r
                      from-transparent
                      via-white/25
                      to-transparent
                      opacity-0
                      transition-all
                      duration-700
                      group-hover/card:left-[125%]
                      group-hover/card:opacity-100
                    "
                  />

                  <div className="relative z-10">
                    <div className="mb-3 flex items-center">
                      <div
                        className="
                          flex
                          h-10
                          w-10
                          shrink-0
                          items-center
                          justify-center

                          rounded-full

                          border
                          border-white/35

                          bg-white/85

                          text-xl

                          shadow-[0_6px_16px_rgba(0,20,55,0.12),inset_0_1px_0_rgba(255,255,255,0.95)]

                          backdrop-blur-[14px]
                        ">
                        {icons[index % icons.length]}
                      </div>

                      <h3 className="ml-3 font-title text-xl font-semibold md:text-lg">
                        {item.judul_fitur}
                      </h3>
                    </div>

                    <div className="flex justify-center">
                      <div className="flex flex-col gap-4 md:flex-row">
                        <div
                          className="
                            flex
                            h-[126px]
                            w-[126px]
                            shrink-0
                            items-center
                            justify-center
                            self-center

                            rounded-[22px]

                            border
                            border-white/25

                            bg-white/10

                            shadow-[0_8px_22px_rgba(0,20,55,0.12),inset_0_1px_0_rgba(255,255,255,0.18)]

                            backdrop-blur-[16px]
                          ">
                          <img
                            loading="lazy"
                            src={`${imageUrlClient}/programBelajar-images/${item.foto_icon}`}
                            alt={`${item.judul_fitur} - Program bimbel OSN dan les privat olimpiade Edumatrix Indonesia${namaWilayah?.trim() ? ` di ${namaWilayah.trim()}` : ""}`}
                            className="
                              h-[112px]
                              w-[112px]
                              object-contain
                              transition-transform
                              duration-500
                              group-hover/card:scale-105
                            "
                            width="224"
                            height="224"
                          />
                        </div>

                        <p className="font-desc text-sm font-medium leading-5 text-white/90">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

Program.propTypes = {
  namaWilayah: PropTypes.string,
};

export default Program;
