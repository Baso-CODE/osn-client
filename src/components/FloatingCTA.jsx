/* eslint-disable react/prop-types */
import { motion } from "framer-motion";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";
import { UAParser } from "ua-parser-js";
import { selectContactCsData } from "../lib/features/contactCsSlice";
import { useAppSelector } from "../lib/hooks";
import { TrackCTAClickRequest } from "../request/trackFloatingCTA/addInfoClickFloatingCTARequest";

const Floatingcta = () => {
  const contactData = useAppSelector(selectContactCsData);
  const [unreadMessages, setUnreadMessages] = useState(2);

  const handleClick = async () => {
    try {
      const parser = new UAParser();
      const deviceType = parser.getDevice().type || "desktop";
      const userAgent = navigator.userAgent;
      const referrer = document.referrer;
      await TrackCTAClickRequest({ deviceType, userAgent, referrer });
      setUnreadMessages(0);
    } catch (error) {
      console.error("Error tracking CTA click:", error);
    }
  };

  return (
    <div className="fixed bottom-28 lg:bottom-20 xl:left-[78%] lg:left-[76%] md:left-[72%] right-4 z-10 p-2 flex justify-center items-center gap-3">
      <div className="flex items-center gap-3 cursor-pointer">
        {/* ── Liquid Glass Label ── */}
        <motion.label
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{
            position: "relative",
            display: "inline-flex",
            alignItems: "center",
            padding: "7px 16px",
            borderRadius: "999px",
            fontSize: "13px",
            fontWeight: 600,
            color: "rgba(255,255,255,0.92)",
            letterSpacing: "0.02em",
            cursor: "default",
            overflow: "hidden",
            // Glass background
            background: [
              "linear-gradient(160deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 100%)",
              "rgba(0, 30, 70, 0.55)",
            ].join(", "),
            backdropFilter: "blur(24px) saturate(180%)",
            WebkitBackdropFilter: "blur(24px) saturate(180%)",
            border: "1px solid rgba(255,255,255,0.22)",
            boxShadow: [
              "0 1px 0 rgba(255,255,255,0.28) inset",
              "0 -1px 0 rgba(0,0,0,0.12) inset",
              "0 8px 24px rgba(0,0,0,0.28)",
              "0 2px 8px rgba(0,0,0,0.18)",
            ].join(", "),
            whiteSpace: "nowrap",
          }}>
          {/* Top specular */}
          <span
            style={{
              position: "absolute",
              top: 0,
              left: "8%",
              right: "8%",
              height: "1px",
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.6) 40%, rgba(255,255,255,0.7) 60%, transparent)",
              pointerEvents: "none",
            }}
          />
          {/* Green dot */}
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "#22c55e",
              boxShadow: "0 0 6px rgba(34,197,94,0.8)",
              marginRight: 7,
              flexShrink: 0,
            }}
          />
          Chat With Us
        </motion.label>

        {/* ── WA Button ── */}
        <div style={{ position: "relative" }} onClick={handleClick}>
          <Link
            to={contactData?.link_cta || "#"}
            target="_blank"
            rel="noopener noreferrer">
            {/* Shadow blob bawah */}
            <motion.div
              style={{
                position: "absolute",
                bottom: -10,
                left: "10%",
                right: "10%",
                height: 8,
                borderRadius: "50%",
                background: "rgba(0,0,0,0.35)",
                filter: "blur(6px)",
                transformOrigin: "center",
              }}
              animate={{ scaleX: [1, 1.4, 1], opacity: [0.5, 0.25, 0.5] }}
              transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Liquid Glass WA Button */}
            <motion.button
              animate={{ y: [0, -14, 0] }}
              transition={{
                duration: 1,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
              }}
              style={{
                position: "relative",
                width: 60,
                height: 60,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                border: "1px solid rgba(255,255,255,0.30)",
                outline: "none",
                overflow: "hidden",
                // Liquid glass green
                background: [
                  "linear-gradient(145deg, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0.04) 100%)",
                  "linear-gradient(145deg, rgba(34,197,94,0.90) 0%, rgba(22,163,74,0.85) 100%)",
                ].join(", "),
                backdropFilter: "blur(16px) saturate(180%)",
                WebkitBackdropFilter: "blur(16px) saturate(180%)",
                boxShadow: [
                  // Top specular inset
                  "0 1px 0 rgba(255,255,255,0.45) inset",
                  // Bottom depth
                  "0 -1px 0 rgba(0,0,0,0.20) inset",
                  // Glow hijau
                  "0 6px 24px rgba(34,197,94,0.55)",
                  "0 2px 8px rgba(0,0,0,0.20)",
                ].join(", "),
              }}
              whileHover={{
                scale: 1.08,
                boxShadow: [
                  "0 1px 0 rgba(255,255,255,0.50) inset",
                  "0 -1px 0 rgba(0,0,0,0.20) inset",
                  "0 10px 32px rgba(34,197,94,0.70)",
                  "0 3px 12px rgba(0,0,0,0.22)",
                ].join(", "),
              }}
              whileTap={{ scale: 0.94 }}>
              {/* Specular highlight atas */}
              <span
                style={{
                  position: "absolute",
                  top: 0,
                  left: "12%",
                  right: "12%",
                  height: "48%",
                  borderRadius: "50% 50% 40% 40%",
                  background:
                    "linear-gradient(180deg, rgba(255,255,255,0.40) 0%, rgba(255,255,255,0.04) 100%)",
                  pointerEvents: "none",
                }}
              />

              <FaWhatsapp
                style={{
                  fontSize: 28,
                  color: "white",
                  position: "relative",
                  zIndex: 1,
                  filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.25))",
                }}
                aria-hidden="true"
              />

              {/* ── Badge notifikasi (liquid red glass) ── */}
              {unreadMessages > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  style={{
                    position: "absolute",
                    top: 1,
                    right: 1,
                    minWidth: 20,
                    height: 20,
                    borderRadius: "999px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 10,
                    fontWeight: 700,
                    color: "white",
                    zIndex: 2,
                    overflow: "hidden",
                    // Liquid red glass
                    background: [
                      "linear-gradient(145deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.04) 100%)",
                      "rgba(220,38,38,0.92)",
                    ].join(", "),
                    border: "1px solid rgba(255,255,255,0.30)",
                    boxShadow: [
                      "0 1px 0 rgba(255,255,255,0.35) inset",
                      "0 2px 8px rgba(220,38,38,0.55)",
                    ].join(", "),
                    backdropFilter: "blur(8px)",
                    WebkitBackdropFilter: "blur(8px)",
                    padding: "0 4px",
                  }}>
                  {/* Badge specular */}
                  <span
                    style={{
                      position: "absolute",
                      top: 0,
                      left: "10%",
                      right: "10%",
                      height: "45%",
                      borderRadius: "50%",
                      background:
                        "linear-gradient(180deg, rgba(255,255,255,0.35) 0%, transparent 100%)",
                      pointerEvents: "none",
                    }}
                  />
                  <span style={{ position: "relative", zIndex: 1 }}>
                    {unreadMessages}
                  </span>
                </motion.span>
              )}
            </motion.button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Floatingcta;
