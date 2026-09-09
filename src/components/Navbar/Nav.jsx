/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { navLinks } from "./NavLink";

const Nav = ({ openNav }) => {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const location = useLocation();

  useEffect(() => {
    let timeout = null;
    let lastScrollY = window.pageYOffset;

    const handleScroll = () => {
      const currentScrollY = window.pageYOffset;
      setScrolled(currentScrollY > 50);
      setVisible(currentScrollY <= lastScrollY);
      lastScrollY = currentScrollY;
      if (timeout) clearTimeout(timeout);
      timeout = setTimeout(() => setVisible(true), 800);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (timeout) clearTimeout(timeout);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const isDaftarActive = location.pathname.startsWith("/daftar");

  return (
    <>
      <style>{`
        /* ── Navbar liquid glass shell ────────────────────────────── */
        .nav-glass {
          position: relative;
          border-radius: 999px;
          max-width: 1240px;
          margin: 0 auto;

          /* Glass background — dua layer:
             1. tint warna brand (biru gelap) semi-transparan
             2. gradient putih tipis untuk efek kaca */
          background:
            linear-gradient(
              180deg,
              rgba(255,255,255,0.08) 0%,
              rgba(255,255,255,0.02) 100%
            ),
            rgba(0, 32, 80, 0.55);

          /* Frosted glass */
          backdrop-filter: blur(32px) saturate(180%) brightness(1.05);
          -webkit-backdrop-filter: blur(32px) saturate(180%) brightness(1.05);

          /* Border: luar + dalam */
          border: 1px solid rgba(255,255,255,0.18);

          /* Shadows bertingkat:
             inset atas  → specular line (pantulan cahaya)
             inset bawah → depth bawah
             luar        → ambient glow + drop shadow */
          box-shadow:
            0 1px 0  rgba(255,255,255,0.30) inset,
            0 -1px 0 rgba(0,0,0,0.15)       inset,
            0 0  0 1px rgba(255,255,255,0.06) inset,
            0 8px 32px  rgba(0,0,0,0.28),
            0 2px  8px  rgba(0,0,0,0.18),
            0 0   40px  rgba(0,60,160,0.15);

          transition:
            background     0.4s ease,
            box-shadow     0.4s ease,
            backdrop-filter 0.4s ease;
        }

        /* Saat scroll: sedikit lebih gelap & opak */
        .nav-glass.scrolled {
          background:
            linear-gradient(
              180deg,
              rgba(255,255,255,0.10) 0%,
              rgba(255,255,255,0.03) 100%
            ),
            rgba(0, 22, 70, 0.78);
          box-shadow:
            0 1px 0  rgba(255,255,255,0.28) inset,
            0 -1px 0 rgba(0,0,0,0.20)       inset,
            0 0  0 1px rgba(255,255,255,0.06) inset,
            0 12px 48px rgba(0,0,0,0.40),
            0  4px 16px rgba(0,0,0,0.25),
            0  0   48px rgba(0,40,120,0.20);
        }

        /* Top specular refraction line (pseudo — lebih halus dari inset) */
        .nav-glass::before {
          content: "";
          position: absolute;
          top: 0; left: 4%; right: 4%;
          height: 1px;
          border-radius: 999px;
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(255,255,255,0.55) 25%,
            rgba(255,255,255,0.75) 50%,
            rgba(255,255,255,0.55) 75%,
            transparent 100%
          );
          pointer-events: none;
          z-index: 10;
        }

        /* Bottom depth line */
        .nav-glass::after {
          content: "";
          position: absolute;
          bottom: 0; left: 8%; right: 8%;
          height: 1px;
          border-radius: 999px;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(0,0,0,0.12) 30%,
            rgba(0,0,0,0.12) 70%,
            transparent
          );
          pointer-events: none;
        }

        /* ── Nav links ─────────────────────────────────────────────── */
        .nav-link-item {
          font-size: 15px;
          font-weight: 400;
          color: rgba(255,255,255,0.80);
          cursor: pointer;
          transition: color 0.25s, text-shadow 0.25s;
          text-decoration: none;
          white-space: nowrap;
        }
        .nav-link-item:hover {
          color: #FAAE17;
          text-shadow: 0 0 12px rgba(250,174,23,0.5);
        }
        .nav-link-item.active {
          color: #FAAE17;
          font-weight: 700;
          text-shadow: 0 0 16px rgba(250,174,23,0.55);
        }

        /* ── Daftar button (liquid gold glass) ─────────────────────── */
        .daftar-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 9px 22px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 700;
          color: #fff;
          letter-spacing: 0.03em;
          cursor: pointer;
          border: none;
          outline: none;
          text-decoration: none;
          overflow: hidden;
          background:
            linear-gradient(
              135deg,
              rgba(250,174,23,0.95) 0%,
              rgba(236,148,0,0.90)  50%,
              rgba(250,174,23,0.95) 100%
            );
          border: 1px solid rgba(255,255,255,0.25);
          box-shadow:
            0 1px 0  rgba(255,255,255,0.50) inset,
            0 -1px 0 rgba(0,0,0,0.18)        inset,
            0 4px 20px rgba(250,174,23,0.50),
            0 1px  6px rgba(0,0,0,0.15);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition:
            transform  0.18s cubic-bezier(0.34,1.56,0.64,1),
            box-shadow 0.2s ease,
            filter     0.2s ease;
        }

        /* Gold specular highlight */
        .daftar-btn::before {
          content: "";
          position: absolute;
          top: 0; left: 8%; right: 8%;
          height: 48%;
          border-radius: 999px 999px 60% 60%;
          background: linear-gradient(
            180deg,
            rgba(255,255,255,0.52) 0%,
            rgba(255,255,255,0.06) 100%
          );
          pointer-events: none;
          z-index: 1;
        }

        /* Shimmer sweep on hover */
        .daftar-btn::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 999px;
          background: linear-gradient(
            105deg,
            transparent 30%,
            rgba(255,255,255,0.30) 50%,
            transparent 70%
          );
          background-size: 200% 100%;
          opacity: 0;
          transition: opacity 0.25s;
          pointer-events: none;
          z-index: 2;
        }

        .daftar-btn:hover {
          transform: translateY(-1px) scale(1.03);
          box-shadow:
            0 1px 0  rgba(255,255,255,0.55) inset,
            0 -1px 0 rgba(0,0,0,0.18)        inset,
            0 8px 28px rgba(250,174,23,0.70),
            0 2px  8px rgba(0,0,0,0.18);
          filter: brightness(1.07);
        }
        .daftar-btn:hover::after { opacity: 1; }

        .daftar-btn:active {
          transform: scale(0.97);
          box-shadow:
            0 1px 0 rgba(255,255,255,0.35) inset,
            0 -1px 0 rgba(0,0,0,0.18) inset,
            0 2px 10px rgba(250,174,23,0.35);
        }

        .daftar-btn.active-state {
          box-shadow:
            0 1px 0  rgba(255,255,255,0.55) inset,
            0 -1px 0 rgba(0,0,0,0.18)        inset,
            0 6px 24px rgba(250,174,23,0.75),
            0 0 0 3px rgba(250,174,23,0.22);
        }

        .daftar-btn span, .daftar-btn svg {
          position: relative;
          z-index: 3;
        }
      `}</style>

      <div
        className={`fixed top-4 z-[10000] w-full px-4 transition-opacity duration-500 ${
          visible ? "opacity-100" : "opacity-0"
        }`}>
        {/* ── Liquid Glass Navbar Shell ── */}
        <div className={`nav-glass ${scrolled ? "scrolled" : ""}`}>
          <div className="flex justify-between items-center h-20 px-5 text-white">
            {/* Logo */}
            <Link to="/">
              <img
                src="/images/logo.png"
                alt="Pusat bimbingan belajar dan les privat berkualitas dengan tutor terbaik"
                className="w-[107px] h-[40px] relative z-10"
                width="214"
                height="80"
                loading="eager"
              />
            </Link>

            {/* Kanan: nav links (desktop only) + daftar button (selalu tampil) */}
            <div className="flex items-center gap-4 relative z-10">
              {/* Nav links — hanya muncul di desktop */}
              <div className="hidden lg:flex items-center gap-9">
                {navLinks.map((link) => {
                  const isActive =
                    location.pathname === link.to ||
                    (link.to !== "/" && location.pathname.startsWith(link.to));
                  return (
                    <Link key={link.id} to={link.to}>
                      <span
                        className={`nav-link-item font-desc ${isActive ? "active" : ""}`}>
                        {link.label}
                      </span>
                    </Link>
                  );
                })}
              </div>

              {/* Daftar button — tampil di semua ukuran layar */}
              <Link
                to="/daftar"
                className={`daftar-btn ${isDaftarActive ? "active-state" : ""}`}>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                </svg>
                <span>Daftar</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Nav;
