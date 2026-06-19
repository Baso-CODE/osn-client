import PropTypes from "prop-types";
import { useEffect, useMemo, useState } from "react"; // 1. Import useEffect

const DaftarSekolah = ({ schools, namaWilayah }) => {
  // Siapkan daftar jenjang dengan aman meskipun props `schools` kosong
  const availableJenjang = useMemo(
    () =>
      schools && schools.length > 0
        ? [...new Set(schools.map((s) => s.jenjang))].sort()
        : [],
    [schools],
  );

  // Set tab aktif default (awalnya kosong)
  const [activeTab, setActiveTab] = useState("");

  // 2. SINKRONISASI OTOMATIS: Set default tab saat data schools dari API sudah masuk
  useEffect(() => {
    if (availableJenjang.length > 0 && !activeTab) {
      // Jika ada SMA pilih SMA, jika tidak pilih jenjang pertama yang tersedia
      const defaultTab = availableJenjang.includes("SMA")
        ? "SMA"
        : availableJenjang[0];
      setActiveTab(defaultTab);
    }
  }, [schools, availableJenjang, activeTab]);

  // Jika tidak ada data sekolah, jangan render apa-apa
  if (!schools || schools.length === 0) return null;

  // Filter sekolah berdasarkan jenjang yang sedang aktif di Tab
  const filteredSchools = schools.filter((s) => s.jenjang === activeTab);

  return (
    <section className="w-full py-16 md:py-24 bg-white transition-colors duration-300 font-poppins">
      <div className="mx-auto max-w-[1240px] px-2 md:px-4">
        {/* SECTION HEADER */}
        <div className="text-center mb-12 md:mb-16 max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-extrabold text-[#03397d] mb-4 leading-tight font-title">
            Daftar Sekolah Target Bimbel OSN di {namaWilayah}
          </h2>
          <p className="text-lg text-gray-700 mb-12 max-w-3xl mx-auto font-desc leading-normal px-4">
            Kami siap memberikan pendampingan les privat OSN/KSN terbaik untuk
            siswa-siswi dari berbagai sekolah pilihan di {namaWilayah}.
          </p>
        </div>

        {/* TABS MENU */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {availableJenjang.map((jenjang) => (
            <button
              key={jenjang}
              onClick={() => setActiveTab(jenjang)}
              className={`px-8 py-2.5 rounded-full font-semibold transition-all duration-300 text-sm font-desc border shadow-sm ${
                activeTab === jenjang
                  ? "bg-[#03397d] text-white border-[#03397d] shadow-md transform scale-105"
                  : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-blue-50 hover:text-[#03397d] hover:border-blue-200"
              }`}>
              Tingkat {jenjang}
            </button>
          ))}
        </div>

        {/* LIST SEKOLAH (Scrollable Box) */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
            {filteredSchools.map((school) => (
              <div
                key={school.slug} // Menggunakan slug unik gabungan NPSN untuk menghindari duplicate key error
                className="p-4 border border-gray-100 rounded-xl hover:border-blue-200 hover:shadow-md transition-all duration-300 bg-slate-50 hover:bg-white group">
                <h3 className="font-bold text-gray-800 text-sm mb-2 uppercase tracking-wide font-title transition-colors duration-300 group-hover:text-[#03397d]">
                  {school.nama_sekolah}
                </h3>
                <div className="flex items-center gap-3 text-xs text-gray-500 font-desc">
                  <span className="bg-blue-50 text-[#03397d] border border-blue-100 px-2 py-0.5 rounded-md font-bold text-[10px]">
                    {school.status}
                  </span>
                  <span className="font-medium">NPSN: {school.npsn}</span>
                </div>
              </div>
            ))}
          </div>

          {filteredSchools.length === 0 && (
            <p className="text-center text-gray-500 py-12 font-desc">
              Data sekolah belum tersedia untuk jenjang ini.
            </p>
          )}
        </div>

        {/* OPTIONAL BOTTOM TEXT */}
        <div className="mt-16 text-center border-t border-gray-100 pt-8">
          <p className="text-sm text-gray-500 italic font-desc">
            *Daftar sekolah mitra dan target akreditasi bimbingan olimpiade
            sains EduMatrix Indonesia di {namaWilayah}
          </p>
        </div>
      </div>
    </section>
  );
};

// --- VALIDASI PROPS (Menghilangkan Error ESLint) ---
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
