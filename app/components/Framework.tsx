"use client";

import Reveal from "./Reveal";

const stages = [
  { letter: "L", label: "Listen", desc: "Understand the full landscape before forming any view" },
  { letter: "R", label: "Research", desc: "Primary and secondary inquiry into context and stakeholders" },
  { letter: "A", label: "Analyse", desc: "Pattern recognition across data, media, and behaviour" },
  { letter: "F", label: "Frame", desc: "Identify the narrative that will resonate and persuade" },
  { letter: "C", label: "Communicate", desc: "Deploy across the right channels, in the right voice" },
  { letter: "I", label: "Influence", desc: "Measure trust-building, perception shift, and coverage" },
];

const colors = ["#B68B4C", "#0D9488", "#1E40AF", "#7C3AED", "#B68B4C", "#0D9488"];

export default function Framework() {
  return (
    <section
      id="framework"
      style={{ maxWidth: 1100, margin: "0 auto", padding: "110px 40px" }}
    >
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
          Thinking Framework
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <h2
          style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(34px, 3.5vw, 52px)",
            fontWeight: 300,
            lineHeight: 1.1,
            marginBottom: 56,
          }}
        >
          How strategy
          <br />
          <em style={{ fontStyle: "italic", color: "var(--slate)" }}>becomes action</em>
        </h2>
      </Reveal>

      <Reveal delay={0.2}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(6, 1fr)",
            gap: 0,
            position: "relative",
          }}
          className="fw-grid"
        >
          {/* Connecting line */}
          <div
            style={{
              position: "absolute",
              top: 36,
              left: "8%",
              right: "8%",
              height: 1,
              background: "linear-gradient(90deg, var(--gray), var(--gold), var(--gray))",
              zIndex: 0,
            }}
            className="fw-line"
          />

          {stages.map((s, i) => (
            <div
              key={s.label}
              style={{
                textAlign: "center",
                padding: "0 12px 32px",
                position: "relative",
                zIndex: 1,
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  border: `1px solid ${colors[i]}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 20px",
                  fontFamily: "var(--serif)",
                  fontSize: 22,
                  color: colors[i],
                  background: "var(--paper)",
                  transition: "all 0.2s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = colors[i];
                  (e.currentTarget as HTMLElement).style.color = "white";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "var(--paper)";
                  (e.currentTarget as HTMLElement).style.color = colors[i];
                }}
              >
                {s.letter}
              </div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "var(--slate)",
                  marginBottom: 8,
                }}
              >
                {s.label}
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: "var(--muted)",
                  lineHeight: 1.5,
                }}
              >
                {s.desc}
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      <style>{`
        @media (max-width: 800px) {
          .fw-grid { grid-template-columns: repeat(3,1fr) !important; }
          .fw-line { display: none !important; }
        }
        @media (max-width: 480px) {
          .fw-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
      `}</style>
    </section>
  );
}
