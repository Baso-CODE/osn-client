import PropTypes from "prop-types";
"use client";

import { useEffect, useState } from "react";
import { getAllSuccesStorysIsDeleted } from "../request/succesStory/getAllDeletedSuccessStory";
import { imageUrlClient } from "../utils/imageUrlClient";
const cleanStoryValue = (value) => {
  if (typeof value !== "string") return "";

  const cleaned = value.trim().replace(/\s+/g, " ");

  return ["", "-", "null", "undefined", "n/a"].includes(cleaned.toLowerCase())
    ? ""
    : cleaned;
};

const generateSuccessStoryAlt = (story) => {
  const name = cleanStoryValue(story.participantName);
  const event = cleanStoryValue(story.eventName);
  const rawLevel = cleanStoryValue(story.level);
  const city = cleanStoryValue(story.city);

  const level = /^(sd|smp|sma)$/i.test(rawLevel)
    ? rawLevel.toUpperCase()
    : rawLevel;

  const isTestimonial = /testimoni/i.test(event);

  const parts = [
    isTestimonial
      ? "Testimoni siswa Edumatrix Indonesia"
      : "Dokumentasi prestasi siswa Edumatrix Indonesia",
    name,
    event,
    level,
    city,
  ];

  return parts.filter(Boolean).join(" - ");
};
const SuccessStoryGrid = ({ namaWilayah = "" }) => {
  const wilayah = namaWilayah?.trim() || "";
  const lokasi = wilayah ? ` di ${wilayah}` : "";

  const [successStories, setSuccessStories] = useState([]);
  const [visibleCount, setVisibleCount] = useState(5);

  useEffect(() => {
    const fetchSuccessStories = async () => {
      try {
        const result = await getAllSuccesStorysIsDeleted();

        if (Array.isArray(result.data)) {
          setSuccessStories(result.data);
        } else {
          setSuccessStories([]);
        }
      } catch (error) {
        console.error("Gagal fetch success stories", error);
        setSuccessStories([]);
      }
    };

    fetchSuccessStories();
  }, []);

  if (successStories.length === 0) return null;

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
          top: "-20%",
          left: "-10%",
          width: "55%",
          height: "70%",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(100,160,255,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-20%",
          right: "-10%",
          width: "55%",
          height: "70%",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(250,174,23,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        style={{ position: "relative", zIndex: 2 }}>
        {/* ── Header glass pill ── */}
        <div className="flex justify-center mb-4">
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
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
            ⭐ ALUMNI BERPRESTASI
          </span>
        </div>

        <h2
          className="text-3xl sm:text-4xl font-extrabold text-white text-center mb-4 font-title"
          style={{ textShadow: "0 2px 12px rgba(0,0,0,0.25)" }}>
          Kisah Sukses Siswa Bimbel OSN Edumatrix
          {lokasi}
        </h2>

        <p
          className="text-base sm:text-lg text-center mb-10 sm:mb-14 max-w-2xl mx-auto font-desc"
          style={{ color: "rgba(255,255,255,0.82)" }}>
          Kenali berbagai kisah prestasi dan testimoni siswa Edumatrix Indonesia
          dalam Olimpiade Sains Nasional (OSN), kompetisi matematika, IPA, dan
          berbagai olimpiade akademik lainnya. Persiapkan dirimu melalui program{" "}
          <strong className="text-white">
            bimbel OSN dan les privat olimpiade{lokasi}
          </strong>{" "}
          untuk siswa SD, SMP, dan SMA bersama pengajar berpengalaman.
        </p>

        {/* ── Grid ── */}
        <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {successStories.slice(0, visibleCount).map((story, index) => (
            <div
              key={index}
              className="group"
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
                  "translateY(-4px) scale(1.03)";
                e.currentTarget.style.boxShadow = [
                  "0 1px 0 rgba(255,255,255,0.28) inset",
                  "0 -1px 0 rgba(0,0,0,0.10) inset",
                  "0 16px 40px rgba(0,0,0,0.32)",
                  "0 4px 14px rgba(0,0,0,0.20)",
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
                src={`${imageUrlClient}/succesStory-images/${story.image}`}
                alt={generateSuccessStoryAlt(story)}
                className="w-full h-full object-contain"
                style={{ display: "block" }}
                loading="lazy"
                decoding="async"
              />

              {/* Hover shimmer overlay */}
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 60%)",
                  opacity: 0,
                  transition: "opacity 0.3s ease",
                  pointerEvents: "none",
                  zIndex: 2,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = "1";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = "0";
                }}
              />
            </div>
          ))}
        </div>

        {/* ── Show More button ── */}
        {visibleCount < successStories.length && (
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
                  "transform 0.2s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.25s ease, background 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform =
                  "translateY(-2px) scale(1.03)";
                e.currentTarget.style.background = [
                  "linear-gradient(145deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.10) 100%)",
                  "rgba(255,255,255,0.16)",
                ].join(", ");
                e.currentTarget.style.boxShadow = [
                  "0 1px 0 rgba(255,255,255,0.35) inset",
                  "0 -1px 0 rgba(0,0,0,0.12) inset",
                  "0 10px 32px rgba(0,0,0,0.28)",
                ].join(", ");
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0) scale(1)";
                e.currentTarget.style.background = [
                  "linear-gradient(145deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 100%)",
                  "rgba(255,255,255,0.10)",
                ].join(", ");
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

              {/* Shimmer on hover */}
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
        {visibleCount >= successStories.length && (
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
              ✓ Semua kisah sudah ditampilkan
            </span>
          </div>
        )}
      </div>
    </section>
  );
};

SuccessStoryGrid.propTypes = {
  namaWilayah: PropTypes.string,
};

export default SuccessStoryGrid;
