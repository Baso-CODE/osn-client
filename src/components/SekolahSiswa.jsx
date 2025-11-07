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
    <div className="bg-[#04397D] items-center flex justify-center  relative">
      <div className=" max-w-[1240px] px-2 ">
        <div className="overflow-hidden whitespace-nowrap py-4">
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
