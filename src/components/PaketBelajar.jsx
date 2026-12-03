import React from "react";
import { FaCheck } from "react-icons/fa";

const PaketBelajarOsn = ({ namaWilayah = "" }) => {
  const waLinkUltimateMastery =
    "https://api.whatsapp.com/send?phone=6285724543040&text=Halo%20Kak%20Putri%20https://olimpiade.edumatrix-indonesia.com%20saya%20ingin%20Daftar%20Paket%20ULTIMATE%20MASTERY%20Bimbel%20OSN.%20Bagaimana%20penjelasan%20detail%20programnya%3F";
  const waLinkChampionSeries =
    "https://api.whatsapp.com/send?phone=6285724543040&text=Halo%20Kak%20Putri%20https://olimpiade.edumatrix-indonesia.com%20saya%20ingin%20Daftar%20Paket%20CHAMPION%20SERIES%20Bimbel%20OSN.%20Bagaimana%20penjelasan%20detail%20programnya%3F";

  const features = [
    "Program pendampingan belajar 1 guru 1 Siswa",
    "Jadwal belajar fleksibel",
    "Materi lengkap",
    "Kecocokan belajar antara tutor & siswa",
    "Progress report bulanan",
    "Free assessment (Pre Test dan Post Test)",
    "E-book soal & e-book pembahasan",
    "Recording pembelajaran yang bisa diakses unlimited",
  ];

  // ── Reusable sub-components ──────────────────────────────────────────────────

  const CardSpecular = () => (
    <span
      aria-hidden="true"
      style={{
        position: "absolute",
        top: 0,
        left: "4%",
        right: "4%",
        height: "1px",
        background:
          "linear-gradient(90deg, transparent, rgba(255,255,255,0.50) 30%, rgba(255,255,255,0.65) 50%, rgba(255,255,255,0.50) 70%, transparent)",
        pointerEvents: "none",
        zIndex: 10,
      }}
    />
  );

  const ArrowSvg = () => (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
      style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.30))" }}>
      <path
        d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z"
        fill="white"
        fillRule="evenodd"
        clipRule="evenodd"
      />
    </svg>
  );

  const BtnSpecular = () => (
    <span
      aria-hidden="true"
      style={{
        position: "absolute",
        top: 0,
        left: "5%",
        right: "5%",
        height: "50%",
        borderRadius: "999px 999px 60% 60%",
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.42) 0%, transparent 100%)",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );

  const BtnShimmer = () => (
    <span
      aria-hidden="true"
      className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100"
      style={{
        background:
          "linear-gradient(105deg, transparent 25%, rgba(255,255,255,0.22) 50%, transparent 75%)",
        transition: "opacity 0.3s ease",
        pointerEvents: "none",
        zIndex: 1,
      }}
    />
  );

  const ArrowPillSpecular = () => (
    <span
      aria-hidden="true"
      style={{
        position: "absolute",
        top: 0,
        left: "10%",
        right: "10%",
        height: "45%",
        borderRadius: "50% 50% 40% 40%",
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.25) 0%, transparent 100%)",
        pointerEvents: "none",
      }}
    />
  );

  const arrowPillStyle = {
    background:
      "linear-gradient(145deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.05) 100%), linear-gradient(145deg, rgba(4,57,125,0.95) 0%, rgba(0,22,70,0.92) 100%)",
    backdropFilter: "blur(16px)",
    WebkitBackdropFilter: "blur(16px)",
    border: "1px solid rgba(255,255,255,0.20)",
    boxShadow:
      "0 1px 0 rgba(255,255,255,0.28) inset, 0 -1px 0 rgba(0,0,0,0.20) inset, 0 4px 12px rgba(0,0,0,0.25)",
  };

  const btnBaseStyle = {
    background:
      "linear-gradient(135deg, rgba(250,174,23,0.95) 0%, rgba(220,140,0,0.90) 100%)",
    backdropFilter: "blur(20px) saturate(180%)",
    WebkitBackdropFilter: "blur(20px) saturate(180%)",
    border: "1px solid rgba(255,255,255,0.25)",
    boxShadow:
      "0 1px 0 rgba(255,255,255,0.45) inset, 0 -1px 0 rgba(0,0,0,0.18) inset, 0 6px 24px rgba(250,174,23,0.45), 0 2px 8px rgba(0,0,0,0.18)",
    transition:
      "transform 0.2s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.25s ease",
  };

  const btnHoverIn = (e) => {
    e.currentTarget.style.transform = "translateY(-1px)";
    e.currentTarget.style.boxShadow =
      "0 1px 0 rgba(255,255,255,0.50) inset, 0 -1px 0 rgba(0,0,0,0.18) inset, 0 10px 32px rgba(250,174,23,0.65), 0 3px 10px rgba(0,0,0,0.20)";
  };
  const btnHoverOut = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow =
      "0 1px 0 rgba(255,255,255,0.45) inset, 0 -1px 0 rgba(0,0,0,0.18) inset, 0 6px 24px rgba(250,174,23,0.45), 0 2px 8px rgba(0,0,0,0.18)";
  };

  // ── Card style ───────────────────────────────────────────────────────────────
  const cardStyle = {
    position: "relative",
    borderRadius: "20px",
    overflow: "hidden",
    background: [
      "linear-gradient(160deg, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.65) 100%)",
    ].join(", "),
    backdropFilter: "blur(32px) saturate(160%)",
    WebkitBackdropFilter: "blur(32px) saturate(160%)",
    border: "1px solid rgba(255,255,255,0.55)",
    boxShadow: [
      "0 1px 0 rgba(255,255,255,0.90) inset",
      "0 -1px 0 rgba(0,0,0,0.06) inset",
      "0 20px 60px rgba(0,30,100,0.14)",
      "0 4px 16px rgba(0,0,0,0.10)",
    ].join(", "),
    transition:
      "transform 0.3s cubic-bezier(0.34,1.2,0.64,1), box-shadow 0.3s ease",
  };

  const cardHoverIn = (e) => {
    e.currentTarget.style.transform = "translateY(-4px) scale(1.01)";
    e.currentTarget.style.boxShadow = [
      "0 1px 0 rgba(255,255,255,0.90) inset",
      "0 -1px 0 rgba(0,0,0,0.06) inset",
      "0 28px 72px rgba(0,30,100,0.20)",
      "0 8px 24px rgba(0,0,0,0.12)",
    ].join(", ");
  };
  const cardHoverOut = (e) => {
    e.currentTarget.style.transform = "translateY(0) scale(1)";
    e.currentTarget.style.boxShadow = [
      "0 1px 0 rgba(255,255,255,0.90) inset",
      "0 -1px 0 rgba(0,0,0,0.06) inset",
      "0 20px 60px rgba(0,30,100,0.14)",
      "0 4px 16px rgba(0,0,0,0.10)",
    ].join(", ");
  };

  // ── Header style ─────────────────────────────────────────────────────────────
  const headerStyle = {
    position: "relative",
    overflow: "hidden",
    background: [
      "linear-gradient(160deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 100%)",
      "linear-gradient(135deg, rgba(0,49,126,0.96) 0%, rgba(0,22,70,0.94) 100%)",
    ].join(", "),
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    borderBottom: "1px solid rgba(255,255,255,0.14)",
    boxShadow: [
      "0 1px 0 rgba(255,255,255,0.18) inset",
      "0 4px 20px rgba(0,0,0,0.22)",
    ].join(", "),
    margin: "-24px -24px 24px -24px",
    padding: "32px 24px",
  };

  return (
    <React.Fragment>
      <div className="flex container mx-auto items-center justify-center my-[5vh] py-[10vh] px-4 lg:px-0">
        <div className="max-w-[1240px] w-full">
          {/* Judul */}
          {/* Judul */}
          <h2 className="mb-4 text-center font-title text-3xl font-bold text-[#133b79] md:text-3xl lg:text-4xl">
            Paket Bimbingan OSN
            {namaWilayah?.trim() ? ` di ${namaWilayah.trim()}` : ""} Hingga Jadi
            Juara
          </h2>

          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="text-base text-gray-600 md:text-lg">
              Pilih paket <strong>bimbel OSN dan les privat olimpiade</strong>
              {namaWilayah?.trim() ? ` di ${namaWilayah.trim()}` : ""} sesuai
              kebutuhanmu. Mulai dari bimbingan intensif, latihan soal
              olimpiade, hingga tryout OSN rutin. Semua program dirancang untuk
              membantu siswa SD, SMP, dan SMA mempersiapkan diri menjadi juara
              Olimpiade Sains Nasional (OSN) bersama Edumatrix Indonesia.
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* ── PAKET ULTIMATE MASTERY ── */}
            <div
              data-aos="fade-right"
              style={cardStyle}
              onMouseEnter={cardHoverIn}
              onMouseLeave={cardHoverOut}
              className="p-6 flex flex-col">
              <CardSpecular />

              {/* Header */}
              <div style={headerStyle}>
                {/* Header specular */}
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "6%",
                    right: "6%",
                    height: "1px",
                    background:
                      "linear-gradient(90deg, transparent, rgba(255,255,255,0.55) 35%, rgba(255,255,255,0.70) 50%, rgba(255,255,255,0.55) 65%, transparent)",
                    pointerEvents: "none",
                  }}
                />
                {/* Header glow blob */}
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "-40%",
                    left: "20%",
                    right: "20%",
                    height: "80%",
                    borderRadius: "50%",
                    background:
                      "radial-gradient(ellipse, rgba(255,255,255,0.08) 0%, transparent 70%)",
                    pointerEvents: "none",
                  }}
                />
                <h2
                  className="text-2xl md:text-3xl font-extrabold text-center leading-tight font-title text-white"
                  style={{
                    position: "relative",
                    zIndex: 1,
                    textShadow: "0 1px 8px rgba(0,0,0,0.30)",
                  }}>
                  ULTIMATE MASTERY
                </h2>
                {/* Durasi badge */}
                <div
                  className="flex justify-center mt-3"
                  style={{ position: "relative", zIndex: 1 }}>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                      padding: "3px 12px",
                      borderRadius: "999px",
                      fontSize: 12,
                      fontWeight: 600,
                      color: "rgba(255,255,255,0.85)",
                      background: "rgba(255,255,255,0.12)",
                      border: "1px solid rgba(255,255,255,0.20)",
                      boxShadow: "0 1px 0 rgba(255,255,255,0.18) inset",
                    }}>
                    ⏱ 120 menit / sesi
                  </span>
                </div>
              </div>

              {/* Feature list */}
              <ul className="space-y-3 flex-grow font-desc mb-6">
                {features.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start text-gray-700 text-[14px]">
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        flexShrink: 0,
                        marginRight: 10,
                        marginTop: 1,
                        background:
                          "linear-gradient(135deg, rgba(34,197,94,0.18) 0%, rgba(22,163,74,0.10) 100%)",
                        border: "1px solid rgba(34,197,94,0.30)",
                      }}>
                      <FaCheck
                        style={{ fontSize: 9, color: "#16a34a" }}
                        aria-hidden="true"
                      />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              {/* Button — arrow expand kanan */}
              <a
                data-aos="fade-right"
                href={waLinkUltimateMastery}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto group relative inline-flex h-[calc(48px+8px)] items-center justify-center rounded-full py-1 pl-6 pr-14 font-medium overflow-hidden"
                style={btnBaseStyle}
                onMouseEnter={btnHoverIn}
                onMouseLeave={btnHoverOut}>
                <BtnSpecular />
                <BtnShimmer />
                <span
                  className="z-10 text-white font-semibold"
                  style={{ textShadow: "0 1px 3px rgba(0,0,0,0.22)" }}>
                  <span className="mr-2">💬</span>Tanya Kelas
                </span>
                <div
                  className="absolute right-1 inline-flex h-12 w-12 items-center justify-start rounded-full overflow-hidden transition-[width] duration-300 group-hover:w-[calc(100%-8px)]"
                  style={arrowPillStyle}>
                  <ArrowPillSpecular />
                  <div className="ml-3.5 flex items-center justify-center rotate-180 relative z-10">
                    <ArrowSvg />
                  </div>
                </div>
              </a>
            </div>

            {/* ── PAKET CHAMPION SERIES ── */}
            <div
              data-aos="fade-left"
              style={cardStyle}
              onMouseEnter={cardHoverIn}
              onMouseLeave={cardHoverOut}
              className="p-6 flex flex-col">
              <CardSpecular />

              {/* Header */}
              <div style={headerStyle}>
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: "6%",
                    right: "6%",
                    height: "1px",
                    background:
                      "linear-gradient(90deg, transparent, rgba(255,255,255,0.55) 35%, rgba(255,255,255,0.70) 50%, rgba(255,255,255,0.55) 65%, transparent)",
                    pointerEvents: "none",
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: "-40%",
                    left: "20%",
                    right: "20%",
                    height: "80%",
                    borderRadius: "50%",
                    background:
                      "radial-gradient(ellipse, rgba(255,255,255,0.08) 0%, transparent 70%)",
                    pointerEvents: "none",
                  }}
                />
                <h2
                  className="text-2xl md:text-3xl font-extrabold text-center leading-tight font-title text-white"
                  style={{
                    position: "relative",
                    zIndex: 1,
                    textShadow: "0 1px 8px rgba(0,0,0,0.30)",
                  }}>
                  CHAMPION SERIES
                </h2>
                <div
                  className="flex justify-center mt-3"
                  style={{ position: "relative", zIndex: 1 }}>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                      padding: "3px 12px",
                      borderRadius: "999px",
                      fontSize: 12,
                      fontWeight: 600,
                      color: "rgba(255,255,255,0.85)",
                      background: "rgba(255,255,255,0.12)",
                      border: "1px solid rgba(255,255,255,0.20)",
                      boxShadow: "0 1px 0 rgba(255,255,255,0.18) inset",
                    }}>
                    ⏱ 90 menit / sesi
                  </span>
                </div>
              </div>

              {/* Feature list */}
              <ul className="space-y-3 flex-grow font-desc mb-6">
                {features.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start text-gray-700 text-[14px]">
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        flexShrink: 0,
                        marginRight: 10,
                        marginTop: 1,
                        background:
                          "linear-gradient(135deg, rgba(34,197,94,0.18) 0%, rgba(22,163,74,0.10) 100%)",
                        border: "1px solid rgba(34,197,94,0.30)",
                      }}>
                      <FaCheck
                        style={{ fontSize: 9, color: "#16a34a" }}
                        aria-hidden="true"
                      />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              {/* Button — arrow expand kiri */}
              <a
                data-aos="fade-left"
                href={waLinkChampionSeries}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto group relative inline-flex h-[calc(48px+8px)] items-center justify-center rounded-full py-1 pl-14 pr-6 font-medium overflow-hidden"
                style={btnBaseStyle}
                onMouseEnter={btnHoverIn}
                onMouseLeave={btnHoverOut}>
                <BtnSpecular />
                <BtnShimmer />
                <div
                  className="absolute left-1 inline-flex h-12 w-12 items-center justify-end rounded-full overflow-hidden transition-[width] duration-300 group-hover:w-[calc(100%-8px)]"
                  style={arrowPillStyle}>
                  <ArrowPillSpecular />
                  <div className="mr-3.5 flex items-center justify-center relative z-10">
                    <ArrowSvg />
                  </div>
                </div>
                <span
                  className="z-10 text-white font-semibold"
                  style={{ textShadow: "0 1px 3px rgba(0,0,0,0.22)" }}>
                  <span className="mr-2">💬</span>Tanya Kelas
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default PaketBelajarOsn;
