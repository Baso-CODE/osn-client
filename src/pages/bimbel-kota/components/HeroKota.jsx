/* eslint-disable react/prop-types */
import { Link, useParams } from "react-router-dom";
import { selectContactCsData } from "../../../lib/features/contactCsSlice";
import { useAppSelector } from "../../../lib/hooks";
import { imageUrlClient } from "../../../utils/imageUrlClient";

const HeroKota = ({ kotaData }) => {
  const { kotaSlug } = useParams();
  const contactData = useAppSelector(selectContactCsData);

  // Fallback: Jika kotaData kosong, gunakan kotaSlug
  const namaKota = kotaData?.nama_kota || kotaSlug;

  // Cek apakah kota termasuk wilayah Jabodetabek atau Yogyakarta (case-insensitive)
  const isJabodetabekOrJogja = () => {
    if (!namaKota) return false;
    const lowerKota = namaKota.toLowerCase();
    const keywords = [
      "jakarta",
      "bogor",
      "depok",
      "tangerang",
      "bekasi",
      "yogyakarta",
      "jogja",
      "sleman",
      "bantul",
      "kulon progo",
      "gunungkidul",
    ];
    return keywords.some((keyword) => lowerKota.includes(keyword));
  };

  const showOfflineBadge = isJabodetabekOrJogja();

  return (
    <section className="relative bg-[#04397D] flex items-center justify-center">
      <div className="py-16 px-2 mt-16 text-white max-w-[1240px] lg:min-h-[78vh] xl:min-h-[82vh]">
        <div className="flex flex-col lg:flex-row gap-14">
          <div className="lg:w-1/2">
            <h1 className="text-[38px] uppercase font-bold leading-10 font-title mb-6">
              BIMBEL & LES PRIVAT OSN KSN IMO SD SMP SMA Di{" "}
              <span className="text-[#faae17]">{namaKota}</span> TERBAIK #1
            </h1>

            {/* Badges Area */}
            <div className="flex flex-wrap gap-3 mb-6">
              {/* Badge Online Selalu Ada */}
              <div className="inline-flex items-center gap-2 px-4 py-2 border border-blue-400/60 bg-white/5 rounded-full w-fit backdrop-blur-sm shadow-sm">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                <span className="text-white text-[13px] md:text-[14px] font-medium tracking-wide">
                  🌐 Online — Seluruh Indonesia
                </span>
              </div>

              {/* Badge Offline Hanya Tampil untuk Jabodetabek & Yogyakarta */}
              {showOfflineBadge && (
                <div className="inline-flex items-center gap-2 px-4 py-2 border border-[#faae17]/80 bg-white/5 rounded-full w-fit backdrop-blur-sm shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#faae17] animate-pulse"></span>
                  <span className="text-[#faae17] text-[13px] md:text-[14px] font-medium tracking-wide">
                    📍 Offline — Tatap Muka di {namaKota}
                  </span>
                </div>
              )}
            </div>

            <p className="mb-4 font-desc text-[1rem] leading-[19px] font-medium">
              Edumatrix hadir di{" "}
              <span className="text-[#faae17] font-extrabold uppercase">
                {namaKota}
              </span>{" "}
              sebagai bimbingan belajar dan les privat terbaik untuk persiapan
              <strong> Olimpiade Sains Nasional (OSN)</strong> dan kompetisi
              akademik tingkat nasional maupun internasional. Program kami
              dirancang khusus untuk membantu siswa{" "}
              <strong>SD, SMP, dan SMA</strong> agar lebih percaya diri,
              berpikir kritis, dan siap menghadapi tantangan OSN di bidang{" "}
              matematika, fisika, kimia, biologi, komputer, dan ekonomi. Dengan
              pengajar profesional dan metode belajar interaktif, Edumatrix
              memastikan siswa di{" "}
              <span className="text-[#faae17] font-extrabold uppercase">
                {namaKota}
              </span>{" "}
              mendapatkan <strong>pendampingan intensif</strong> agar dapat
              meraih prestasi terbaik dan menjadi juara OSN maupun olimpiade
              sains tingkat dunia.
            </p>
            <Link
              to={contactData?.link_cta}
              className="group relative inline-flex w-[100%] md:w-[50%] lg:w-[40%] h-[calc(48px+8px)] items-center justify-center rounded-full bg-[#F68507] py-1 pl-6 pr-14 font-medium text-neutral-50">
              <span className="z-10 pr-2">Daftar Sekarang</span>
              <div className="absolute right-1 inline-flex h-12 w-12 items-center justify-end rounded-full bg-[#04397d] transition-[width] group-hover:w-[calc(100%-8px)]">
                <div className="mr-3.5 flex items-center justify-center">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-neutral-50">
                    <path
                      d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z"
                      fill="currentColor"
                      fillRule="evenodd"
                      clipRule="evenodd"></path>
                  </svg>
                </div>
              </div>
            </Link>
          </div>

          <div className="lg:w-1/2 flex justify-center items-center">
            <img
              loading="eager"
              src={`${imageUrlClient}/kota-images/${
                kotaData?.foto_kota || "/images/nusantara.webp"
              }`}
              alt={`Bimbingan belajar OSN di kota ${
                namaKota ? `${namaKota}` : "indonesia"
              }, yang mencerminkan komitmen Edumatrix Indonesia dalam memberikan program persiapan Olimpiade Sains Nasional (OSN) terbaik. Gambar ini menggambarkan upaya kami untuk mempersiapkan siswa di kota ${namaKota} melalui metode pembelajaran interaktif dan pengajaran oleh tenaga profesional, untuk meraih prestasi maksimal dalam kompetisi OSN tingkat daerah dan nasional.`}
              className="w-full h-auto rounded-md"
            />
          </div>
        </div>
      </div>
      <div className="absolute bottom-[-1px] xl:bottom-[-90px] left-0 w-full">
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

export default HeroKota;
