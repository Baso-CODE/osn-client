/* eslint-disable react/prop-types */

import { useParams } from "react-router-dom";

const HeroKabupaten = ({ kotaKabupatenData }) => {
  const { kabupatenSlug } = useParams();

  const namaKabupaten = kotaKabupatenData?.nama_kota_kabupaten || kabupatenSlug;
  return (
    <section className="relative bg-[#04397D] flex items-center justify-center">
      <div className="py-24 px-2 mt-16 text-white max-w-[1240px]  lg:h-[70vh] xl:h-screen ">
        <div className="flex flex-col lg:flex-row gap-14  justify-center  items-center">
          <div className="lg:w-1/2 mt-[50px]">
            <h1
              className="text-[40px] uppercase font-bold leading-10 font-title mb-8"
              data-aos="fade-down">
              BIMBEL OSN SD, SMP, SMA TERBAIK #1 DI{" "}
              <span className="text-[#faae17] ">{namaKabupaten}</span>
            </h1>

            <p
              className=" mb-8 font-desc text-[16px] leading-[19px] font-bold"
              data-aos="fade-right">
              Edumatrix Indonesia menghadirkan bimbingan belajar Olimpiade Sains
              Nasional (OSN) terbaik di{" "}
              <span className="text-[#faae17] font-extrabold uppercase">
                {namaKabupaten}
              </span>
              . Kami menawarkan pembelajaran yang interaktif dan mendalam dengan
              pendampingan dari para pengajar berpengalaman, sehingga siswa
              dapat meraih prestasi terbaik dalam kompetisi sains tingkat
              nasional.
            </p>

            <button
              className="font-desc bg-[#F68507] hover:bg-[#04397D] px-3 py-1 hover:text-yellow-500 text-[#FFFFFF] font-bold text-[16px] rounded-md shadow-2xl"
              data-aos="fade-up">
              <a
                className="flex items-center cursor-pointer z-10 "
                href="https://api.whatsapp.com/send?phone=6282174144728&text=Halo%20Kak%20Iva%20https://osn.edumatrix-indonesia.com,%20Saya%20ingin%20tanya%20program%20belajar%20OSN%20yang%20ada%20di%20Edumatrix.%20Apa%20saja%20jenis%20program%20belajar%20dan%20pilihan%20paket"
                target="_blank"
                rel="noopener noreferrer">
                Konsultasi sekarang
              </a>
            </button>
          </div>
          <div
            className="lg:w-1/2 flex justify-center items-center"
            data-aos="fade-left">
            <img
              loading="lazy"
              src="/images/hero-image-kabupaten-page.webp"
              alt={` Bimbingan belajar OSN terbaik di ${namaKabupaten} yang diselenggarakan oleh Edumatrix Indonesia, menampilkan suasana kelas yang interaktif dan mendalam. Program ini menawarkan pelatihan Olimpiade Sains Nasional dengan dukungan pengajar berpengalaman untuk membantu siswa meraih prestasi di kompetisi tingkat nasional.`}
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
      <div className="absolute bottom-[-1px] xl:bottom-[-90px]  left-0 w-full">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
          <path
            fill="#ffffff"
            fillOpacity="1"
            d="M0,192L48,202.7C96,213,192,235,288,224C384,213,480,171,576,176C672,181,768,235,864,229.3C960,224,1056,160,1152,138.7C1248,117,1344,139,1392,149.3L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default HeroKabupaten;
