import { ArrowDown, ArrowRight } from "lucide-react";

export default function TransformationOSN({ namaWilayah = "" }) {
  const wilayah = namaWilayah?.trim() || "";
  const lokasi = wilayah ? ` di ${wilayah}` : "";

  return (
    <section className="w-full bg-white py-16 font-poppins transition-colors duration-300 md:py-24">
      <div className="mx-auto max-w-[1240px] px-2 md:px-4">
        {/* SECTION HEADER */}
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
          <h2 className="mb-4 font-title text-2xl font-extrabold leading-tight text-[#03397d] md:text-4xl">
            Transformasi Belajar dan Persiapan OSN{lokasi}
          </h2>

          <p className="mx-auto mb-12 max-w-3xl px-4 font-desc text-lg leading-normal text-gray-700">
            Kami memahami tantangan siswa SD, SMP, dan SMA dalam mempersiapkan
            Olimpiade Sains Nasional (OSN). Melalui program{" "}
            <strong>bimbel OSN dan les privat olimpiade{lokasi}</strong>,
            Edumatrix Indonesia membantu siswa beralih dari kebingungan memahami
            materi dan mengerjakan soal olimpiade menuju persiapan yang lebih
            terarah, matang, dan penuh percaya diri.
          </p>
        </div>

        {/* TRANSFORMATION CONTAINER */}
        <div className="flex flex-col items-center justify-center gap-8 md:flex-row md:items-start md:gap-10">
          {/* LEFT: BEFORE */}
          <div className="group flex w-full flex-1 flex-col items-center text-center">
            <div
              className="
                
              ">
              <img
                src="/images/solusi/before.webp"
                alt="Ilustrasi siswa kesulitan memahami materi dan mengerjakan latihan soal Olimpiade Sains Nasional sebelum mengikuti bimbingan OSN"
                width={500}
                height={400}
                loading="lazy"
                decoding="async"
                className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>

            <div
              className="
                relative
                w-full
                overflow-hidden
                rounded-[24px]
                border
                border-[#133B79]/10
                px-5
                py-5
                shadow-[0_10px_28px_rgba(19,59,121,0.07),inset_0_1px_0_rgba(255,255,255,0.92)]
                backdrop-blur-[18px]
                backdrop-saturate-[180%]
              "
              style={{
                background:
                  "linear-gradient(145deg, rgba(255,255,255,0.78) 0%, rgba(242,248,255,0.58) 100%)",
              }}>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[12%] top-0 h-px bg-linear-to-r from-transparent via-white to-transparent"
              />

              <h3 className="relative z-10 mb-2 font-title text-xl font-bold text-gray-700">
                Persiapan OSN Tanpa Arah
              </h3>

              <p className="relative z-10 mx-auto max-w-lg font-desc text-sm font-medium leading-relaxed text-gray-600 md:text-base">
                Materi olimpiade terasa sulit, bingung menentukan strategi
                belajar, belum menguasai konsep dasar, dan sering mengalami
                kesulitan saat mengerjakan latihan soal OSN non-rutin.
              </p>
            </div>
          </div>

          {/* ARROW */}
          <div className="z-20 flex shrink-0 items-center justify-center md:mt-[15%]">
            <div
              className="
                relative
                flex
                h-12
                w-12
                items-center
                justify-center
                overflow-hidden
                rounded-full
                border
                border-[#133B79]/12
                shadow-[0_10px_24px_rgba(19,59,121,0.10),inset_0_1px_0_rgba(255,255,255,0.90)]
                backdrop-blur-[18px]
                backdrop-saturate-[180%]
                md:h-16
                md:w-16
              "
              style={{
                background:
                  "linear-gradient(145deg, rgba(255,255,255,0.88) 0%, rgba(222,239,255,0.68) 100%)",
              }}>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[15%] top-0 h-px bg-linear-to-r from-transparent via-white to-transparent"
              />

              <ArrowDown className="relative z-10 h-6 w-6 animate-bounce text-[#056fcb] md:hidden" />
              <ArrowRight className="relative z-10 hidden h-8 w-8 text-[#056fcb] md:block" />
            </div>
          </div>

          {/* RIGHT: AFTER */}
          <div className="group flex w-full flex-1 flex-col items-center text-center">
            <div
              className="
               
              ">
              <img
                src="/images/solusi/after.webp"
                alt="Ilustrasi siswa lebih percaya diri menghadapi Olimpiade Sains Nasional melalui bimbingan intensif dan strategi belajar OSN Edumatrix Indonesia"
                width={500}
                height={400}
                loading="lazy"
                decoding="async"
                className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>

            <div
              className="
                relative
                w-full
                overflow-hidden
                rounded-[24px]
                border
                border-[#133B79]/10
                px-5
                py-5
                shadow-[0_10px_28px_rgba(19,59,121,0.07),inset_0_1px_0_rgba(255,255,255,0.92)]
                backdrop-blur-[18px]
                backdrop-saturate-[180%]
              "
              style={{
                background:
                  "linear-gradient(145deg, rgba(255,255,255,0.78) 0%, rgba(242,248,255,0.58) 100%)",
              }}>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[12%] top-0 h-px bg-linear-to-r from-transparent via-white to-transparent"
              />

              <h3 className="relative z-10 mb-2 font-title text-xl font-bold text-[#00549e]">
                Belajar Terarah & Siap Berkompetisi OSN
              </h3>

              <p className="relative z-10 mx-auto max-w-lg font-desc text-sm font-medium leading-relaxed text-gray-600 md:text-base">
                Membangun penguasaan konsep fundamental, memahami strategi
                penyelesaian soal olimpiade, meningkatkan kemampuan berpikir
                kritis, dan mempersiapkan mental untuk menghadapi kompetisi OSN
                tingkat kabupaten, provinsi, hingga nasional.
              </p>
            </div>
          </div>
        </div>

        {/* OPTIONAL BOTTOM TEXT */}
        <div className="mt-16 border-t border-gray-100 pt-8 text-center">
          <p className="text-sm italic text-gray-500">
            *Ilustrasi proses belajar siswa dalam program persiapan OSN dan les
            privat olimpiade Edumatrix Indonesia{lokasi}.
          </p>
        </div>
      </div>
    </section>
  );
}
