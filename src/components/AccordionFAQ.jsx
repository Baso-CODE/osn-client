/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import { getAllFAQIsDeleted } from "../request/faq/getAllIsDeletedFAQ";

const AccordionFAQ = ({ title, content, index }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [contentHeight, setContentHeight] = useState(0);
  const contentRef = useRef(null);

  return (
    <div
      style={{
        position: "relative",
        borderRadius: 16,
        overflow: "hidden",
        marginBottom: 10,
        background: isOpen
          ? [
              "linear-gradient(160deg, rgba(255,255,255,0.90) 0%, rgba(255,255,255,0.70) 100%)",
              "rgba(4,57,125,0.06)",
            ].join(", ")
          : [
              "linear-gradient(160deg, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0.55) 100%)",
              "rgba(4,57,125,0.03)",
            ].join(", "),
        backdropFilter: "blur(24px) saturate(160%)",
        WebkitBackdropFilter: "blur(24px) saturate(160%)",
        border: isOpen
          ? "1px solid rgba(4,57,125,0.18)"
          : "1px solid rgba(4,57,125,0.10)",
        boxShadow: isOpen
          ? [
              "0 1px 0 rgba(255,255,255,0.95) inset",
              "0 -1px 0 rgba(4,57,125,0.08) inset",
              "0 8px 32px rgba(4,57,125,0.10)",
              "0 2px 8px rgba(0,0,0,0.06)",
            ].join(", ")
          : [
              "0 1px 0 rgba(255,255,255,0.90) inset",
              "0 2px 8px rgba(0,0,0,0.05)",
            ].join(", "),
        transition:
          "background 0.35s ease, border 0.35s ease, box-shadow 0.35s ease",
      }}>
      {/* Specular top */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 0,
          left: "4%",
          right: "4%",
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.90) 35%, rgba(255,255,255,1) 50%, rgba(255,255,255,0.90) 65%, transparent)",
          pointerEvents: "none",
          zIndex: 3,
        }}
      />

      {/* Question button */}
      <button
        onClick={() => {
          setContentHeight(contentRef.current?.scrollHeight ?? 0);
          setIsOpen(!isOpen);
        }}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          padding: "18px 20px",
          background: "none",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
        }}>
        {/* Number + title */}
        <div
          style={{ display: "flex", alignItems: "center", gap: 14, flex: 1 }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 28,
              height: 28,
              borderRadius: "50%",
              flexShrink: 0,
              fontSize: 11,
              fontWeight: 700,
              color: isOpen ? "white" : "rgba(4,57,125,0.75)",
              background: isOpen
                ? "linear-gradient(135deg, rgba(4,57,125,0.90), rgba(2,34,90,0.85))"
                : "rgba(4,57,125,0.10)",
              border: isOpen
                ? "1px solid rgba(255,255,255,0.25)"
                : "1px solid rgba(4,57,125,0.18)",
              boxShadow: isOpen
                ? "0 1px 0 rgba(255,255,255,0.25) inset, 0 2px 8px rgba(4,57,125,0.30)"
                : "none",
              transition: "all 0.3s ease",
            }}>
            {String(index + 1).padStart(2, "0")}
          </span>

          <span
            className="font-title"
            style={{
              fontSize: "clamp(14px, 2vw, 17px)",
              fontWeight: 600,
              color: isOpen ? "#0f3a7a" : "#1e3a5f",
              lineHeight: 1.4,
              transition: "color 0.25s ease",
            }}>
            {title}
          </span>
        </div>

        {/* Arrow icon */}
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 32,
            height: 32,
            borderRadius: "50%",
            flexShrink: 0,
            marginLeft: 12,
            background: isOpen
              ? "linear-gradient(135deg, rgba(250,174,23,0.18), rgba(250,174,23,0.08))"
              : "rgba(4,57,125,0.07)",
            border: isOpen
              ? "1px solid rgba(250,174,23,0.40)"
              : "1px solid rgba(4,57,125,0.12)",
            boxShadow: isOpen
              ? "0 1px 0 rgba(255,255,255,0.60) inset, 0 2px 8px rgba(250,174,23,0.20)"
              : "0 1px 0 rgba(255,255,255,0.80) inset",
            transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
            transition:
              "transform 0.35s cubic-bezier(0.34,1.3,0.64,1), background 0.25s ease, border 0.25s ease",
          }}>
          <svg
            width="14"
            height="14"
            fill="none"
            stroke={isOpen ? "#d4900a" : "rgba(4,57,125,0.60)"}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </span>
      </button>

      {/* Answer panel */}
      <div
        ref={contentRef}
        style={{
          overflow: "hidden",
          maxHeight: isOpen
            ? `${contentHeight}px`
            : "0px",
          transition: "max-height 0.38s cubic-bezier(0.4,0,0.2,1)",
        }}>
        <div
          style={{
            padding: "4px 20px 20px 62px",
            borderTop: "1px solid rgba(4,57,125,0.08)",
          }}>
          <div
            style={{
              position: "relative",
              padding: "14px 18px",
              borderRadius: 12,
              background:
                "linear-gradient(160deg, rgba(4,57,125,0.07) 0%, rgba(4,57,125,0.03) 100%)",
              border: "1px solid rgba(4,57,125,0.10)",
              boxShadow: "0 1px 0 rgba(255,255,255,0.80) inset",
            }}>
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                top: 0,
                left: "5%",
                right: "5%",
                height: "1px",
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.80) 50%, transparent)",
                pointerEvents: "none",
              }}
            />
            <p
              className="font-desc"
              style={{
                fontSize: 14,
                lineHeight: 1.7,
                color: "rgba(30,58,100,0.80)",
                margin: 0,
              }}>
              {content}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Accordion = () => {
  const [faqsData, setFaqsData] = useState([]);

  useEffect(() => {
    const fetchFaqsData = async () => {
      try {
        const result = await getAllFAQIsDeleted();
        setFaqsData(result.data);
      } catch (error) {
        console.error("Error fetching FAQs data:", error);
      }
    };
    fetchFaqsData();
  }, []);

  return (
    <>
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          padding: "64px 0 72px",
          background: "#ffffff",
        }}>
        {/* Subtle blobs */}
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
              "radial-gradient(ellipse, rgba(4,57,125,0.05) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: "-20%",
            right: "-10%",
            width: "50%",
            height: "65%",
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse, rgba(250,174,23,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div
          className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8"
          style={{ position: "relative", zIndex: 2 }}>
          {/* Badge */}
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
                color: "rgba(4,57,125,0.70)",
                background: "rgba(4,57,125,0.07)",
                border: "1px solid rgba(4,57,125,0.14)",
                boxShadow: "0 1px 0 rgba(255,255,255,0.90) inset",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
              }}>
              ❓ FAQ
            </span>
          </div>

          <h2
            className="font-title text-3xl md:text-4xl font-bold text-center mb-4"
            style={{ color: "#133B79" }}>
            Frequently Asked Questions
          </h2>

          <p
            className="font-desc text-center mb-12 max-w-2xl mx-auto"
            style={{
              fontSize: 16,
              color: "rgba(30,58,100,0.65)",
              lineHeight: 1.7,
            }}>
            Temukan jawaban atas pertanyaan yang sering ditanyakan seputar
            program bimbingan kami.
          </p>

          {/* List */}
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            {faqsData?.map((item, index) => (
              <AccordionFAQ
                key={index}
                index={index}
                title={item.pertanyaan}
                content={item.jawaban}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Wave divider */}
      <div className="mb-[-1px]">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
          <path
            fill="#04397d"
            fillOpacity="1"
            d="M0,96L34.3,112C68.6,128,137,160,206,149.3C274.3,139,343,85,411,106.7C480,128,549,224,617,229.3C685.7,235,754,149,823,138.7C891.4,128,960,192,1029,208C1097.1,224,1166,192,1234,181.3C1302.9,171,1371,181,1406,186.7L1440,192L1440,320L1405.7,320C1371.4,320,1303,320,1234,320C1165.7,320,1097,320,1029,320C960,320,891,320,823,320C754.3,320,686,320,617,320C548.6,320,480,320,411,320C342.9,320,274,320,206,320C137.1,320,69,320,34,320L0,320Z"
          />
        </svg>
      </div>
    </>
  );
};

export default Accordion;
