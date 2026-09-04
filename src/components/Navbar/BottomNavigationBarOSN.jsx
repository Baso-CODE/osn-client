/* eslint-disable react/prop-types */
import { BookOpen, Feather, Home, Info, Mail } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const getBottomNavItems = (navLinks) => {
  return navLinks.map((link) => {
    let iconComponent;
    switch (link.label) {
      case "Home":
        iconComponent = Home;
        break;
      case "About Us":
        iconComponent = Info;
        break;
      case "Our Program":
        iconComponent = BookOpen;
        break;
      case "Contact Us":
        iconComponent = Mail;
        break;
      case "Blog":
        iconComponent = Feather;
        break;
      default:
        iconComponent = Home;
    }
    return { name: link.label, link: link.to, icon: iconComponent };
  });
};

function BottomNavigationBarOSN({ navLinksData }) {
  const location = useLocation();
  const bottomNavItems = getBottomNavItems(navLinksData);

  const containerRef = useRef(null);
  const itemRefs = useRef([]);
  const stretchTimer = useRef(null);
  const prevIndexRef = useRef(-1);
  const [ready, setReady] = useState(false);

  const [pill, setPill] = useState({ left: 0, width: 0, opacity: 0 });
  const [pillTransition, setPillTransition] = useState("none");

  const INSET = 5;

  const getActiveIndex = useCallback(
    () =>
      bottomNavItems.findIndex(
        (item) =>
          location.pathname === item.link ||
          (item.link !== "/" && location.pathname.startsWith(item.link)),
      ),
    [location.pathname, bottomNavItems],
  );

  const measureItem = useCallback((index) => {
    const el = itemRefs.current[index];
    const container = containerRef.current;
    if (!el || !container) return null;
    const eR = el.getBoundingClientRect();
    const cR = container.getBoundingClientRect();
    return { left: eR.left - cR.left, width: eR.width };
  }, []);

  const animatePill = useCallback(
    (toIndex, instant = false) => {
      const to = measureItem(toIndex);
      if (!to) return;

      const pillLeft = to.left + INSET;
      const pillWidth = to.width - INSET * 2;

      if (instant) {
        setPillTransition("none");
        setPill({ left: pillLeft, width: pillWidth, opacity: 1 });
        prevIndexRef.current = toIndex;
        return;
      }

      if (stretchTimer.current) clearTimeout(stretchTimer.current);

      const fromIndex = prevIndexRef.current;
      const from = fromIndex >= 0 ? measureItem(fromIndex) : to;
      if (!from) return;

      // Phase 1 — stretch
      setPillTransition(
        "left 0.2s cubic-bezier(0.4,0,0.2,1), width 0.2s cubic-bezier(0.4,0,0.2,1)",
      );

      if (toIndex > fromIndex) {
        setPill({
          left: from.left + INSET,
          width: to.left + to.width - from.left - INSET,
          opacity: 1,
        });
      } else {
        setPill({
          left: to.left + INSET,
          width: from.left + from.width - to.left - INSET,
          opacity: 1,
        });
      }

      // Phase 2 — spring contract
      stretchTimer.current = setTimeout(() => {
        setPillTransition(
          "left 0.38s cubic-bezier(0.34,1.5,0.64,1), width 0.38s cubic-bezier(0.34,1.5,0.64,1)",
        );
        setPill({ left: pillLeft, width: pillWidth, opacity: 1 });
        prevIndexRef.current = toIndex;
      }, 200);
    },
    [measureItem],
  );

  // Mount
  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const idx = getActiveIndex();
    if (idx < 0) return;
    const frame = requestAnimationFrame(() => animatePill(idx, true));
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  // Route change
  useEffect(() => {
    if (!ready) return;
    const idx = getActiveIndex();
    if (idx < 0 || idx === prevIndexRef.current) return;
    const frame = requestAnimationFrame(() => animatePill(idx));
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, ready]);

  return (
    <>
      {/* Safe area spacer */}
      <div className="h-20 lg:hidden" />

      <nav
        className="fixed bottom-0 left-0 right-0 z-50 lg:hidden"
        style={{ padding: "0 10px max(10px, env(safe-area-inset-bottom))" }}>
        {/* ── Liquid Glass Shell ── */}
        <div
          ref={containerRef}
          style={{
            position: "relative",
            borderRadius: "22px",
            overflow: "hidden",
            background: [
              "linear-gradient(180deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.03) 100%)",
              "rgba(0, 22, 60, 0.72)",
            ].join(", "),
            backdropFilter: "blur(40px) saturate(180%) brightness(1.08)",
            WebkitBackdropFilter: "blur(40px) saturate(180%) brightness(1.08)",
            border: "1px solid rgba(255,255,255,0.16)",
            boxShadow: [
              "0 1px 0 rgba(255,255,255,0.22) inset",
              "0 -1px 0 rgba(0,0,0,0.12) inset",
              "0 16px 48px rgba(0,0,0,0.40)",
              "0 4px 16px rgba(0,0,0,0.22)",
            ].join(", "),
          }}>
          {/* Top refraction line */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "1px",
              background:
                "linear-gradient(90deg, transparent 4%, rgba(255,255,255,0.55) 25%, rgba(255,255,255,0.75) 50%, rgba(255,255,255,0.55) 75%, transparent 96%)",
              zIndex: 20,
              pointerEvents: "none",
            }}
          />

          {/* ── Liquid Pill ── */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 6,
              bottom: 6,
              left: pill.left,
              width: pill.width,
              opacity: pill.opacity,
              transition: pillTransition,
              borderRadius: "16px",
              background:
                "linear-gradient(160deg, rgba(255,255,255,0.26) 0%, rgba(255,255,255,0.08) 60%, rgba(255,255,255,0.04) 100%)",
              border: "0.5px solid rgba(255,255,255,0.28)",
              boxShadow: [
                "0 1px 0 rgba(255,255,255,0.22) inset",
                "0 -0.5px 0 rgba(0,0,0,0.08) inset",
                "0 4px 16px rgba(0,0,0,0.15)",
              ].join(", "),
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              pointerEvents: "none",
              zIndex: 1,
            }}>
            {/* Pill inner specular */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: "12%",
                right: "12%",
                height: "40%",
                borderRadius: "16px 16px 50% 50%",
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, transparent 100%)",
              }}
            />
          </div>

          {/* ── Items ── */}
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              height: "64px",
              zIndex: 2,
            }}>
            {bottomNavItems.map((item, index) => {
              const isActive =
                location.pathname === item.link ||
                (item.link !== "/" && location.pathname.startsWith(item.link));

              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  to={item.link}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  style={{
                    flex: "1 1 0%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "6px 2px",
                    textDecoration: "none",
                    WebkitTapHighlightColor: "transparent",
                    outline: "none",
                  }}>
                  <Icon
                    size={22}
                    strokeWidth={isActive ? 2.5 : 1.7}
                    style={{
                      color: isActive
                        ? "rgba(255,255,255,1)"
                        : "rgba(255,255,255,0.38)",
                      transform: isActive ? "scale(1.12)" : "scale(1)",
                      transition: "all 0.3s cubic-bezier(0.34,1.56,0.64,1)",
                      filter: isActive
                        ? "drop-shadow(0 0 6px rgba(255,255,255,0.4))"
                        : "none",
                    }}
                  />
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: isActive ? 600 : 400,
                      color: isActive
                        ? "rgba(255,255,255,0.95)"
                        : "rgba(255,255,255,0.35)",
                      marginTop: "3px",
                      letterSpacing: "0.02em",
                      transition: "all 0.25s ease",
                      whiteSpace: "nowrap",
                    }}>
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}

export default BottomNavigationBarOSN;
