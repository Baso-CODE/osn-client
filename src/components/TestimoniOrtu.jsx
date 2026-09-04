"use client";

import { useState } from "react";

const testimoniImages = [
  {
    image: "ibunda_alifah_shahira.webp",
    alt: "Testimoni Ibunda Alifah Shira Orang Tua Siswa Edumatrix Indonesia",
  },
  {
    image: "Ibunda_arkana_haqqa_saleh.webp",
    alt: "Testimoni Ibunda Arkana Haqqa Saleh Orang Tua Siswa Edumatrix Indonesia",
  },
  {
    image: "ibunda_dzakiya_al_kamila.webp",
    alt: "Testimoni Ibunda Dzakiya Al Kamila Orang Tua Siswa Edumatrix Indonesia",
  },
  {
    image: "ibunda_fauzan_cellio.webp",
    alt: "Testimoni Ibunda Fauzan Cellio Orang Tua Siswa Edumatrix Indonesia",
  },
  {
    image: "ibunda_M_Hanief_Ardhi.webp",
    alt: "Testimoni Ibunda M Hanief Ardhi Orang Tua Siswa Edumatrix Indonesia",
  },
  {
    image: "Ibunda_M_Rugby_Arfandy.webp",
    alt: "Testimoni Ibunda M Rugby Arfandy Orang Tua Siswa Edumatrix Indonesia",
  },
];

const TestimoniOrangTua = () => {
  const [visibleCount, setVisibleCount] = useState(6);

  if (testimoniImages.length === 0) return null;

  const handleShowMore = () => setVisibleCount((prev) => prev + 5);

  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "48px 0 56px",
        background:
          "linear-gradient(135deg, #03276b 0%, #012f8a 50%, #04397d 100%)",
      }}>
      {/* ── Background depth blobs ── */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-25%",
          right: "-8%",
          width: "50%",
          height: "65%",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(100,160,255,0.11) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-20%",
          left: "-8%",
          width: "50%",
          height: "65%",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(250,174,23,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        style={{ position: "relative", zIndex: 2 }}>
        {/* ── Badge ── */}
        <div className="flex justify-center mb-4">
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "5px 18px",
              borderRadius: "999px",
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.06em",
              color: "rgba(255,255,255,0.75)",
              background: "rgba(255,255,255,0.10)",
              border: "1px solid rgba(255,255,255,0.18)",
              boxShadow: "0 1px 0 rgba(255,255,255,0.18) inset",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
            }}>
            💬 KATA MEREKA
          </span>
        </div>

        {/* ── Judul ── */}
        <h2
          className="text-3xl sm:text-4xl font-extrabold text-white text-center mb-4 font-title"
          style={{ textShadow: "0 2px 12px rgba(0,0,0,0.25)" }}>
          Testimoni Orang Tua Murid
        </h2>

        <p
          className="text-base sm:text-lg text-center mb-10 sm:mb-14 max-w-2xl mx-auto font-desc"
          style={{ color: "rgba(255,255,255,0.72)" }}>
          Kepercayaan orang tua adalah motivasi terbesar kami. Berikut
          pengalaman nyata dari para orang tua yang telah mempercayakan
          pendidikan anaknya kepada Edumatrix Indonesia.
        </p>

        {/* ── Grid ── */}
        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3">
          {testimoniImages.slice(0, visibleCount).map((item, index) => (
            <div
              key={index}
              style={{
                position: "relative",
                borderRadius: "16px",
                overflow: "hidden",
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(16px) saturate(150%)",
                WebkitBackdropFilter: "blur(16px) saturate(150%)",
                border: "1px solid rgba(255,255,255,0.18)",
                boxShadow: [
                  "0 1px 0 rgba(255,255,255,0.22) inset",
                  "0 -1px 0 rgba(0,0,0,0.10) inset",
                  "0 8px 24px rgba(0,0,0,0.22)",
                  "0 2px 8px rgba(0,0,0,0.15)",
                ].join(", "),
                transition:
                  "transform 0.3s cubic-bezier(0.34,1.3,0.64,1), box-shadow 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform =
                  "translateY(-4px) scale(1.02)";
                e.currentTarget.style.boxShadow = [
                  "0 1px 0 rgba(255,255,255,0.28) inset",
                  "0 -1px 0 rgba(0,0,0,0.10) inset",
                  "0 16px 40px rgba(0,0,0,0.30)",
                  "0 4px 14px rgba(0,0,0,0.18)",
                ].join(", ");
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
                e.currentTarget.style.boxShadow = [
                  "0 1px 0 rgba(255,255,255,0.22) inset",
                  "0 -1px 0 rgba(0,0,0,0.10) inset",
                  "0 8px 24px rgba(0,0,0,0.22)",
                  "0 2px 8px rgba(0,0,0,0.15)",
                ].join(", ");
              }}>
              {/* Specular top */}
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0,
                  left: "8%",
                  right: "8%",
                  height: "1px",
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.55) 40%, rgba(255,255,255,0.65) 50%, rgba(255,255,255,0.55) 60%, transparent)",
                  pointerEvents: "none",
                  zIndex: 3,
                }}
              />

              <img
                src={`/images/testimoni-ortu/${item.image}`}
                alt={item.alt}
                className="w-full h-full object-contain"
                style={{ display: "block" }}
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* ── Show More ── */}
        {visibleCount < testimoniImages.length && (
          <div className="text-center mt-10">
            <button
              onClick={handleShowMore}
              className="group relative inline-flex items-center gap-2 px-8 py-3 rounded-full font-semibold overflow-hidden"
              style={{
                background: [
                  "linear-gradient(145deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 100%)",
                  "rgba(255,255,255,0.10)",
                ].join(", "),
                backdropFilter: "blur(20px) saturate(160%)",
                WebkitBackdropFilter: "blur(20px) saturate(160%)",
                border: "1px solid rgba(255,255,255,0.28)",
                boxShadow: [
                  "0 1px 0 rgba(255,255,255,0.30) inset",
                  "0 -1px 0 rgba(0,0,0,0.12) inset",
                  "0 6px 24px rgba(0,0,0,0.20)",
                ].join(", "),
                color: "rgba(255,255,255,0.90)",
                fontSize: 15,
                transition:
                  "transform 0.2s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform =
                  "translateY(-2px) scale(1.03)";
                e.currentTarget.style.boxShadow = [
                  "0 1px 0 rgba(255,255,255,0.35) inset",
                  "0 -1px 0 rgba(0,0,0,0.12) inset",
                  "0 10px 32px rgba(0,0,0,0.28)",
                ].join(", ");
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
                e.currentTarget.style.boxShadow = [
                  "0 1px 0 rgba(255,255,255,0.30) inset",
                  "0 -1px 0 rgba(0,0,0,0.12) inset",
                  "0 6px 24px rgba(0,0,0,0.20)",
                ].join(", ");
              }}>
              {/* Specular */}
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0,
                  left: "8%",
                  right: "8%",
                  height: "50%",
                  borderRadius: "999px 999px 60% 60%",
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.28) 0%, transparent 100%)",
                  pointerEvents: "none",
                }}
              />

              {/* Shimmer */}
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100"
                style={{
                  background:
                    "linear-gradient(105deg, transparent 25%, rgba(255,255,255,0.18) 50%, transparent 75%)",
                  transition: "opacity 0.3s ease",
                  pointerEvents: "none",
                }}
              />

              <span style={{ position: "relative", zIndex: 1 }}>
                Tampilkan Lebih Banyak
              </span>
              <span style={{ position: "relative", zIndex: 1, fontSize: 16 }}>
                ↓
              </span>
            </button>
          </div>
        )}

        {/* ── All shown ── */}
        {visibleCount >= testimoniImages.length && (
          <div className="text-center mt-8">
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "5px 16px",
                borderRadius: "999px",
                fontSize: 13,
                color: "rgba(255,255,255,0.55)",
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}>
              ✓ Semua testimoni sudah ditampilkan
            </span>
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimoniOrangTua;
