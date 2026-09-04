import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const toggle = () => setIsVisible(window.pageYOffset > 300);
    window.addEventListener("scroll", toggle, { passive: true });
    return () => window.removeEventListener("scroll", toggle);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          aria-label="Scroll ke atas"
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.6, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 10 }}
          transition={{ duration: 0.25, ease: [0.34, 1.56, 0.64, 1] }}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.92 }}
          className="fixed bottom-24 lg:bottom-20 xl:left-[10.5%] lg:left-[6.6%] left-[3.5%] z-50"
          style={{
            position: "fixed",
            width: 48,
            height: 48,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            border: "1px solid rgba(255,255,255,0.22)",
            outline: "none",
            overflow: "hidden",
            background: [
              "linear-gradient(145deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 100%)",
              "linear-gradient(145deg, rgba(4,57,125,0.88) 0%, rgba(0,22,70,0.82) 100%)",
            ].join(", "),
            backdropFilter: "blur(24px) saturate(180%)",
            WebkitBackdropFilter: "blur(24px) saturate(180%)",
            boxShadow: [
              "0 1px 0 rgba(255,255,255,0.35) inset",
              "0 -1px 0 rgba(0,0,0,0.18) inset",
              "0 6px 24px rgba(0,0,0,0.30)",
              "0 2px 8px rgba(0,0,0,0.20)",
              "0 0 20px rgba(4,57,125,0.35)",
            ].join(", "),
          }}>
          {/* Specular highlight */}
          <span
            style={{
              position: "absolute",
              top: 0,
              left: "12%",
              right: "12%",
              height: "48%",
              borderRadius: "50% 50% 40% 40%",
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.38) 0%, rgba(255,255,255,0.03) 100%)",
              pointerEvents: "none",
            }}
          />

          {/* Refraction ring */}
          <span
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              border: "0.5px solid rgba(255,255,255,0.12)",
              pointerEvents: "none",
            }}
          />

          <FiArrowUp
            size={22}
            style={{
              color: "rgba(255,255,255,0.92)",
              position: "relative",
              zIndex: 1,
              filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.30))",
            }}
            aria-hidden="true"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTopButton;
