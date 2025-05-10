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
        // Assume the response data structure
        setImages(data.data);
      } catch (error) {
        console.error("failed to fetch data", error);
      }
    }
    fetchData();
  }, []);
  return (
    <div className="bg-[#04397D] items-center flex justify-center  relative">
      <div className=" max-w-[1240px] px-2 ">
        {/* <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-r from-[#04397D] via-transparent to-[#04397D]" /> */}

        <div className="overflow-hidden whitespace-nowrap py-4">
          {/* Horizontal Marquee */}
          <Marquee
            direction="left"
            speed={85}
            gradient={false}
            className="flex">
            {images.map((image, index) => (
              <img
                key={index}
                src={`${imageUrlClient}/asalSekolahSiswa-images/${image.foto_sekolah}`}
                alt={`Sekolah ${image.nama_sekolah}, tempat asal siswa yang mempercayakan pembelajaran mereka kepada Edumatrix Indonesia untuk bimbingan belajar dan les privat terbaik.`}
                className="inline-block mx-1 rounded-md"
                width={image.width}
                height={image.height}
                loading="lazy"
              />
            ))}
          </Marquee>
        </div>
      </div>
    </div>
  );
};

export default SekolahSiswa;
