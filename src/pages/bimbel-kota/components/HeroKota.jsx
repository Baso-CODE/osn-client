/* eslint-disable react/prop-types */

import { Link, useParams } from "react-router-dom";
import { selectContactCsData } from "../../../lib/features/contactCsSlice";
import { useAppSelector } from "../../../lib/hooks";
import { baseUrlGambarWilayah } from "../../../utils/config";

const HeroKota = ({ kotaData }) => {
  const { kotaSlug } = useParams();
  const contactData = useAppSelector(selectContactCsData);

  const namaKota = kotaData?.nama_kota || kotaSlug;
  const fallbackImage =
    "https://olimpiade.edumatrix-indonesia.com/images/osn-thumbnail.webp";

  const heroImageUrl = kotaData?.foto_kota
    ? new URL(kotaData.foto_kota, `${baseUrlGambarWilayah}/`).href
    : fallbackImage;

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

  const isDirectOfflineArea = isJabodetabekOrJogja();

  return (
    <section className="relative flex items-center justify-center bg-[#04397D]">
      <div className="mt-16 lg:mt-24 max-w-[1240px] px-2 py-16 text-white lg:h-screen lg:min-h-screen xl:min-h-[96vh]">
        <div className="flex flex-col gap-14 lg:flex-row">
          <div className="lg:w-1/2">
            <h1 className="mb-6 font-title text-[38px] font-bold uppercase leading-10">
              BIMBEL & LES PRIVAT OSN KSN IMO SD SMP SMA Di{" "}
              <span className="text-[#faae17]">{namaKota}</span> TERBAIK #1
            </h1>

            {/* BADGES */}
            <div className="mb-6 flex flex-wrap gap-3">
              {/* ONLINE */}
              <div
                className="
                  relative
                  inline-flex
                  w-fit
                  items-center
                  gap-2
                  overflow-hidden
                  rounded-full
                  border
                  border-white/20
                  px-4
                  py-2
                  shadow-[0_8px_22px_rgba(0,20,55,0.16),inset_0_1px_0_rgba(255,255,255,0.22)]
                  backdrop-blur-[18px]
                  backdrop-saturate-[180%]
                "
                style={{
                  background:
                    "linear-gradient(145deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.05) 55%, rgba(255,255,255,0.03) 100%)",
                }}>
                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute
                    inset-x-[12%]
                    top-0
                    h-px
                    bg-gradient-to-r
                    from-transparent
                    via-white/45
                    to-transparent
                  "
                />

                <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-cyan-400" />

                <span className="relative z-10 text-[13px] font-medium tracking-wide text-white md:text-[14px]">
                  🌐 Online — Seluruh Indonesia
                </span>
              </div>

              {/* OFFLINE */}
              <div
                className="
                  relative
                  inline-flex
                  w-fit
                  max-w-full
                  items-center
                  gap-2
                  overflow-hidden
                  rounded-full
                  border
                  border-[#faae17]/50
                  px-4
                  py-2
                  shadow-[0_8px_22px_rgba(0,20,55,0.16),inset_0_1px_0_rgba(255,255,255,0.18)]
                  backdrop-blur-[18px]
                  backdrop-saturate-[180%]
                "
                style={{
                  background:
                    "linear-gradient(145deg, rgba(250,174,23,0.14) 0%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.03) 100%)",
                }}>
                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none
                    absolute
                    inset-x-[12%]
                    top-0
                    h-px
                    bg-gradient-to-r
                    from-transparent
                    via-[#faae17]/60
                    to-transparent
                  "
                />

                <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#faae17]" />

                <span className="relative z-10 text-[13px] font-medium tracking-wide text-[#faae17] md:text-[14px]">
                  {isDirectOfflineArea
                    ? `📍 Offline — Tatap Muka di ${namaKota}`
                    : `📍 Offline — Request Kota ${namaKota} (Estimasi 3 Hari)`}
                </span>
              </div>
            </div>

            <p className="mb-4 font-desc text-[1rem] font-medium leading-[19px]">
              Edumatrix hadir di{" "}
              <span className="font-extrabold uppercase text-[#faae17]">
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
              <span className="font-extrabold uppercase text-[#faae17]">
                {namaKota}
              </span>{" "}
              mendapatkan <strong>pendampingan intensif</strong> agar dapat
              meraih prestasi terbaik dan menjadi juara OSN maupun olimpiade
              sains tingkat dunia.
            </p>

            {/* CTA LIQUID GLASS */}
            <Link
              to={contactData?.link_cta}
              className="
                group
                relative
                inline-flex
                h-[56px]
                w-full
                items-center
                justify-center
                overflow-hidden
                rounded-full
                border
                border-white/20
                py-1
                pl-6
                pr-14
                font-medium
                text-neutral-50
                shadow-[0_12px_28px_rgba(0,20,55,0.18),inset_0_1px_0_rgba(255,255,255,0.22)]
                backdrop-blur-[18px]
                backdrop-saturate-[180%]
                transition-all
                duration-500
                hover:-translate-y-0.5
                md:w-[50%]
                lg:w-[40%]
              "
              style={{
                background: [
                  "linear-gradient(145deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.04) 40%, transparent 68%)",
                  "radial-gradient(circle at 18% -20%, rgba(255,255,255,0.18) 0%, transparent 38%)",
                  "linear-gradient(135deg, #F68507 0%, #F79B1E 55%, #F6A72C 100%)",
                ].join(", "),
              }}>
              <span
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  inset-x-[12%]
                  top-0
                  z-20
                  h-px
                  bg-gradient-to-r
                  from-transparent
                  via-white/50
                  to-transparent
                "
              />

              <span
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  -left-[60%]
                  top-0
                  z-20
                  h-full
                  w-[30%]
                  skew-x-[-20deg]
                  bg-gradient-to-r
                  from-transparent
                  via-white/25
                  to-transparent
                  opacity-0
                  transition-all
                  duration-700
                  group-hover:left-[120%]
                  group-hover:opacity-100
                "
              />

              <span className="relative z-30 whitespace-nowrap pr-2">
                Daftar Sekarang
              </span>

              <div
                className="
                  absolute
                  right-1
                  z-10
                  inline-flex
                  h-12
                  w-12
                  items-center
                  justify-end
                  overflow-hidden
                  rounded-full
                  border
                  border-white/15
                  shadow-[0_6px_18px_rgba(0,20,55,0.22),inset_0_1px_0_rgba(255,255,255,0.16)]
                  backdrop-blur-[18px]
                  backdrop-saturate-[180%]
                  transition-[width]
                  duration-500
                  group-hover:w-[calc(100%-8px)]
                "
                style={{
                  background:
                    "linear-gradient(145deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.02) 40%), linear-gradient(135deg, #04397D 0%, #0555A5 100%)",
                }}>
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
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            </Link>
          </div>

          {/* IMAGE */}
          <div className="flex items-center justify-center lg:w-1/2">
            <img
              key={heroImageUrl}
              loading="eager"
              src={heroImageUrl}
              alt={`Bimbel OSN dan les privat olimpiade sains untuk siswa SD, SMP, dan SMA di ${namaKota || "Indonesia"} - Edumatrix Indonesia`}
              className="h-auto w-full rounded-md object-contain"
              onError={(event) => {
                const image = event.currentTarget;
                if (image.src !== fallbackImage) {
                  image.src = fallbackImage;
                }
              }}
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-[-1px] left-0 w-full xl:bottom-[-90px]">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
          <path
            fill="#ffffff"
            fillOpacity="1"
            d="M0,192L48,202.7C96,213,192,235,288,224C384,213,480,171,576,176C672,181,768,235,864,229.3C960,224,1056,160,1152,138.7C1248,117,1344,139,1392,149.3L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroKota;
