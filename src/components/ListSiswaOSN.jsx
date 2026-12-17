import PropTypes from "prop-types";
const ListSiswaOSN = ({ namaWilayah = "" }) => {
  const altImage = namaWilayah?.trim()
    ? `Daftar siswa berprestasi Edumatrix Indonesia dalam program bimbel OSN dan les privat olimpiade 2024-2025 untuk halaman wilayah ${namaWilayah}`
    : "Daftar siswa berprestasi Edumatrix Indonesia dalam program bimbel OSN dan les privat olimpiade 2024-2025";
  return (
    <section className="overflow-hidden bg-linear-to-r from-[#04397D] to-[#023EA9] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="
            relative
            overflow-hidden
            rounded-[28px]
            border
            border-white/20
            p-2
            shadow-[0_18px_40px_rgba(0,20,55,0.22),inset_0_1px_0_rgba(255,255,255,0.22)]
            backdrop-blur-[20px]
            backdrop-saturate-[180%]
          "
          style={{
            background:
              "linear-gradient(145deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.05) 55%, rgba(255,255,255,0.03) 100%)",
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
              via-white/50
              to-transparent
            "
          />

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

          <img
            src="/images/daftar-siswa-edumatrix-osn-2024-2025.webp"
            alt={altImage}
            className="
              relative
              z-10
              h-auto
              w-full
              rounded-[22px]
              object-contain
            "
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

ListSiswaOSN.propTypes = {
  namaWilayah: PropTypes.string,
};

export default ListSiswaOSN;
