import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import { getAllAsalSekolahSiswaIsDeleted } from "../request/asalSekolahSiswa/getAllIsDeletedAsalSekolahSiswa";
import { imageUrlClient } from "../utils/imageUrlClient";

const SekolahSiswa = () => {
  const [images, setImages] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getAllAsalSekolahSiswaIsDeleted();
        setImages(data.data);
      } catch (error) {
        console.error("failed to fetch data", error);
      }
    }

    fetchData();
  }, []);

  return (
    <section className="relative flex items-center justify-center bg-[#04397D] py-4">
      <div className="w-full max-w-[1240px] px-2">
        <div
          className="
            relative
            overflow-hidden
            rounded-[26px]
            border
            border-white/18
            px-3
            py-4
            shadow-[0_14px_34px_rgba(0,20,55,0.18),inset_0_1px_0_rgba(255,255,255,0.20)]
            backdrop-blur-[20px]
            backdrop-saturate-[180%]
          "
          style={{
            background:
              "linear-gradient(145deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 58%, rgba(255,255,255,0.025) 100%)",
          }}>
          <span
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-x-[8%]
              top-0
              h-px
              bg-linear-to-r
              from-transparent
              via-white/45
              to-transparent
            "
          />

          <div className="relative z-10 overflow-hidden whitespace-nowrap">
            <Marquee
              direction="left"
              speed={85}
              gradient={false}
              className="flex items-center">
              {images.map((image, index) => (
                <div
                  key={image.id || index}
                  className="
                    group
                    relative
                    mx-2
                    flex
                 
                    min-w-[180px]
                    shrink-0
                    items-center
                    justify-center
                    overflow-hidden
                    rounded-[20px]
                    border
                    border-white/16
                    p-2
                    shadow-[0_8px_20px_rgba(0,20,55,0.14),inset_0_1px_0_rgba(255,255,255,0.18)]
                    backdrop-blur-[16px]
                    backdrop-saturate-[180%]
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                    hover:border-white/25
                   
                  "
                  style={{
                    background:
                      "linear-gradient(145deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.045) 100%)",
                  }}>
                  <span
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute
                      inset-x-[12%]
                      top-0
                      h-px
                      bg-linear-to-r
                      from-transparent
                      via-white/40
                      to-transparent
                    "
                  />

                  <img
                    src={`${imageUrlClient}/asalSekolahSiswa-images/${image.foto_sekolah}`}
                    alt={`Sekolah ${image.nama_sekolah}, tempat asal siswa yang mempercayakan pembelajaran mereka kepada Edumatrix Indonesia untuk bimbingan belajar dan les privat terbaik.`}
                    className="
                      relative
                      z-10
                      block
              rounded-xl
                      object-contain
                      transition-transform
                      duration-300
                      group-hover:scale-[1.04]
                     
                    "
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                  />
                </div>
              ))}
            </Marquee>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SekolahSiswa;
