import PropTypes from "prop-types";
import { useMemo, useState } from "react";

const INITIAL_LIMIT = 24;
const LOAD_MORE = 24;

const DaftarSekolah = ({ schools = [], namaWilayah }) => {
  const availableJenjang = useMemo(
    () =>
      [
        ...new Set(schools.map((school) => school.jenjang).filter(Boolean)),
      ].sort(),
    [schools],
  );

  const [selectedTab, setSelectedTab] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_LIMIT);

  const activeTab = availableJenjang.includes(selectedTab)
    ? selectedTab
    : availableJenjang.includes("SMA")
      ? "SMA"
      : (availableJenjang[0] ?? "");

  const filteredSchools = useMemo(
    () => schools.filter((school) => school.jenjang === activeTab),
    [schools, activeTab],
  );

  const visibleSchools = filteredSchools.slice(0, visibleCount);
  const remaining = Math.max(0, filteredSchools.length - visibleCount);

  const handleChangeTab = (jenjang) => {
    setSelectedTab(jenjang);
    setVisibleCount(INITIAL_LIMIT);
  };

  const handleLoadMore = () => {
    setVisibleCount((count) =>
      Math.min(count + LOAD_MORE, filteredSchools.length),
    );
  };

  if (!schools.length) return null;

  return (
    <section className="w-full bg-white py-16 font-poppins transition-colors duration-300 md:py-24">
      <div className="mx-auto max-w-[1240px] px-2 md:px-4">
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
          <h2 className="mb-4 font-title text-2xl font-extrabold leading-tight text-[#03397d] md:text-4xl">
            Daftar Sekolah Target Bimbel OSN di {namaWilayah}
          </h2>
          <p className="mx-auto mb-12 max-w-3xl px-4 font-desc text-lg leading-normal text-gray-700">
            Kami siap memberikan pendampingan les privat OSN/KSN terbaik untuk
            siswa-siswi dari berbagai sekolah pilihan di {namaWilayah}.
          </p>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {availableJenjang.map((jenjang) => {
            const isActive = activeTab === jenjang;

            return (
              <button
                key={jenjang}
                type="button"
                onClick={() => handleChangeTab(jenjang)}
                aria-pressed={isActive}
                className={`
                  relative overflow-hidden rounded-full border px-8 py-2.5
                  font-desc text-sm font-semibold backdrop-blur-[18px]
                  backdrop-saturate-[180%] transition-all duration-300
                  ${
                    isActive
                      ? "scale-105 border-white/20 text-white shadow-[0_10px_24px_rgba(3,57,125,0.18),inset_0_1px_0_rgba(255,255,255,0.22)]"
                      : "border-[#133B79]/10 text-gray-600 shadow-[0_7px_18px_rgba(19,59,121,0.06),inset_0_1px_0_rgba(255,255,255,0.90)] hover:-translate-y-0.5 hover:border-[#133B79]/15 hover:text-[#03397d]"
                  }
                `}
                style={{
                  background: isActive
                    ? [
                        "linear-gradient(145deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.04) 45%, transparent 70%)",
                        "linear-gradient(135deg, #03397D 0%, #0753A5 55%, #056FCB 100%)",
                      ].join(", ")
                    : "linear-gradient(145deg, rgba(255,255,255,0.86) 0%, rgba(237,247,255,0.64) 100%)",
                }}>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-[12%] top-0 h-px bg-linear-to-r from-transparent via-white/70 to-transparent"
                />
                <span className="relative z-10">Tingkat {jenjang}</span>
              </button>
            );
          })}
        </div>

        <div
          className="
            relative overflow-hidden rounded-[30px] border border-[#133B79]/10
            p-4 shadow-[0_16px_38px_rgba(19,59,121,0.09),0_4px_12px_rgba(0,0,0,0.025),inset_0_1px_0_rgba(255,255,255,0.96)]
            backdrop-blur-[24px] backdrop-saturate-[180%] md:p-8
          "
          style={{
            background: [
              "radial-gradient(ellipse 90% 55% at 16% -8%, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.60) 38%, transparent 72%)",
              "radial-gradient(ellipse 110% 65% at 50% 115%, rgba(198,226,255,0.18) 0%, rgba(229,242,255,0.08) 50%, transparent 78%)",
              "linear-gradient(145deg, rgba(255,255,255,0.80) 0%, rgba(247,251,255,0.64) 58%, rgba(239,247,255,0.58) 100%)",
            ].join(", "),
          }}>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[8%] top-0 h-px bg-linear-to-r from-transparent via-white to-transparent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[1px] rounded-[29px] border border-white/55"
          />

          {filteredSchools.length > 0 ? (
            <div className="custom-scrollbar relative z-10 grid max-h-[500px] grid-cols-1 gap-4 overflow-y-auto pr-2 md:grid-cols-2 lg:grid-cols-3">
              {visibleSchools.map((school, index) => (
                <div
                  key={
                    school.id ??
                    `${school.slug ?? school.npsn ?? "school"}-${index}`
                  }
                  className="
                    group relative overflow-hidden rounded-[20px] border
                    border-[#133B79]/8 p-4
                    shadow-[0_8px_20px_rgba(19,59,121,0.05),inset_0_1px_0_rgba(255,255,255,0.88)]
                    backdrop-blur-[16px] backdrop-saturate-[180%]
                    transition-all duration-300 hover:-translate-y-0.5
                    hover:border-[#133B79]/15
                    hover:shadow-[0_12px_26px_rgba(19,59,121,0.08),inset_0_1px_0_rgba(255,255,255,0.95)]
                  "
                  style={{
                    background:
                      "linear-gradient(145deg, rgba(255,255,255,0.78) 0%, rgba(240,248,255,0.58) 100%)",
                  }}>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-[10%] top-0 h-px bg-linear-to-r from-transparent via-white to-transparent"
                  />
                  <h3 className="relative z-10 mb-3 font-title text-sm font-bold uppercase tracking-wide text-gray-800 transition-colors duration-300 group-hover:text-[#03397d]">
                    {school.nama_sekolah}
                  </h3>
                  <div className="relative z-10 flex flex-wrap items-center gap-3 font-desc text-xs text-gray-500">
                    {school.status && (
                      <span
                        className="
                          relative overflow-hidden rounded-full border
                          border-[#133B79]/10 px-2.5 py-1 text-[10px]
                          font-bold text-[#03397d]
                          shadow-[0_4px_10px_rgba(19,59,121,0.05),inset_0_1px_0_rgba(255,255,255,0.90)]
                          backdrop-blur-[14px]
                        "
                        style={{
                          background:
                            "linear-gradient(145deg, rgba(255,255,255,0.88) 0%, rgba(219,239,255,0.68) 100%)",
                        }}>
                        {school.status}
                      </span>
                    )}
                    {school.npsn && (
                      <span className="font-medium">NPSN: {school.npsn}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="relative z-10 py-12 text-center font-desc text-gray-500">
              Data sekolah belum tersedia untuk jenjang ini.
            </p>
          )}
        </div>

        {remaining > 0 && (
          <div className="mt-6 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={handleLoadMore}
              className="rounded-full bg-[#03397d] px-7 py-3 font-desc text-sm font-semibold text-white shadow-lg transition hover:bg-[#0753A5]">
              Lihat {Math.min(LOAD_MORE, remaining)} Sekolah Berikutnya
            </button>
            <p className="font-desc text-xs text-gray-500">
              Menampilkan {visibleSchools.length} dari {filteredSchools.length}{" "}
              sekolah {activeTab}
            </p>
          </div>
        )}

        <div className="mt-16 border-t border-gray-100 pt-8 text-center">
          <p className="font-desc text-sm italic text-gray-500">
            *Daftar sekolah mitra dan target akreditasi bimbingan olimpiade
            sains EduMatrix Indonesia di {namaWilayah}
          </p>
        </div>
      </div>
    </section>
  );
};

DaftarSekolah.propTypes = {
  namaWilayah: PropTypes.string.isRequired,
  schools: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      npsn: PropTypes.string,
      nama_sekolah: PropTypes.string,
      slug: PropTypes.string,
      jenjang: PropTypes.string,
      status: PropTypes.string,
      alamat: PropTypes.string,
    }),
  ),
};

export default DaftarSekolah;
