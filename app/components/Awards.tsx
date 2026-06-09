"use client";

import Reveal from "./Reveal";

const awards = [
  {
    title: "1st Place — DEH Curriculum Integration Programme",
    type: "Award",
    accent: "#B68B4C",
  },
  {
    title: "Paper Presenter — International Conference on Gendered Spaces in Language, Literature & Culture",
    org: "University of Dhaka",
    type: "Academic",
    accent: "#0D9488",
  },
  {
    title: "PR Partner — Cashless Bangladesh Summit 2025",
    org: "Mastercard & ICMAB",
    type: "Professional",
    accent: "#1E40AF",
  },
  {
    title: "Certificate Course on Genocide and Justice",
    type: "Certification",
    accent: "#7C3AED",
  },
  {
    title: "Runner-up — British Council Book Reading Competition",
    org: "ULAB",
    type: "Award",
    accent: "#B68B4C",
  },
  {
    title: "Certified: Content Development and Management",
    org: "Microsoft",
    type: "Certification",
    accent: "#0D9488",
  },
  {
    title: "Regional Media Stakeholders' Engagement & Knowledge-Sharing Session",
    org: "Unilever Bangladesh",
    type: "Professional",
    accent: "#1E40AF",
  },
  {
    title: "Executive Member — The Ulabian Campus Newspaper",
    type: "Leadership",
    accent: "#7C3AED",
  },
];

export default function Awards() {
  return (
    <section
      style={{
        background: "linear-gradient(160deg, #080E1C 0%, #0F172A 60%, #0a1628 100%)",
        padding: "110px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Grid bg */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.015) 0px, rgba(255,255,255,0.015) 1px, transparent 1px, transparent 60px), repeating-linear-gradient(90deg, rgba(255,255,255,0.015) 0px, rgba(255,255,255,0.015) 1px, transparent 1px, transparent 60px)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 40px", position: "relative" }}>
        <Reveal>
          <div
            style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--gold)",
              marginBottom: 20,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span style={{ width: 28, height: 1, background: "var(--gold)", display: "inline-block" }} />
            Professional Engagements &amp; Awards
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(34px, 3.5vw, 52px)",
              fontWeight: 300,
              color: "white",
              lineHeight: 1.1,
              marginBottom: 56,
            }}
          >
            Recognition &amp; milestones —
            <br />
            <em style={{ fontStyle: "italic", color: "rgba(255,255,255,0.4)" }}>
              proof of the work
            </em>
          </h2>
        </Reveal>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 0,
          }}
          className="awards-grid"
        >
          {awards.map((a, i) => (
            <Reveal key={a.title} delay={i * 0.04}>
              <div
                style={{
                  padding: "28px 24px",
                  borderTop: `0.5px solid rgba(255,255,255,0.08)`,
                  borderRight: (i + 1) % 4 !== 0 ? "0.5px solid rgba(255,255,255,0.05)" : "none",
                  transition: "background 0.2s",
                  cursor: "default",
                  minHeight: 160,
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.03)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.background = "transparent")
                }
              >
                <div
                  style={{
                    fontSize: 9,
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: a.accent,
                    marginBottom: 12,
                  }}
                >
                  {a.type}
                </div>
                <div
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: 15,
                    fontWeight: 400,
                    color: "rgba(255,255,255,0.7)",
                    lineHeight: 1.5,
                    marginBottom: 8,
                  }}
                >
                  {a.title}
                </div>
                {a.org && (
                  <div
                    style={{
                      fontSize: 11,
                      color: "rgba(255,255,255,0.3)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {a.org}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .awards-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 500px) {
          .awards-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
