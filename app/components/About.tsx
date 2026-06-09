"use client";

import Reveal from "./Reveal";

const skills = [
  "Corporate Communications", "Strategic Planning",
  "Media & Public Relations", "Stakeholder Engagement",
  "Reputation Management", "Crisis Communications",
  "Thought Leadership", "Executive Messaging",
  "Research & Insights", "Sustainability Comms",
  "Technology & AI Comms", "Content Strategy",
];

export default function About() {
  return (
    <section
      id="about"
      style={{
        maxWidth: 1100,
        margin: "0 auto",
        padding: "110px 40px",
      }}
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
          <span style={{ display: "inline-block", width: 28, height: 1, background: "var(--gold)" }} />
          Who I Am
        </div>
      </Reveal>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 80,
          alignItems: "start",
        }}
        className="about-grid"
      >
        {/* Left */}
        <div>
          <Reveal delay={0.1}>
            <h2
              style={{
                fontFamily: "var(--serif)",
                fontSize: "clamp(34px, 3.5vw, 52px)",
                fontWeight: 300,
                lineHeight: 1.1,
                marginBottom: 32,
              }}
            >
              A strategist at the
              <br />
              <em style={{ fontStyle: "italic", color: "var(--slate)" }}>
                intersection of research
                <br />
                &amp; narrative
              </em>
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p
              style={{
                fontFamily: "var(--serif)",
                fontSize: 20,
                fontWeight: 300,
                lineHeight: 1.7,
                color: "var(--slate)",
                marginBottom: 24,
              }}
            >
              Communications and research professional with over five years of
              experience working across corporate communications, media relations,
              crisis management, and thought leadership — for multinational and
              development organisations.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <p
              style={{
                fontFamily: "var(--serif)",
                fontSize: 20,
                fontWeight: 300,
                lineHeight: 1.7,
                color: "var(--slate)",
                marginBottom: 32,
              }}
            >
              From Unilever and Mastercard to BRAC and the Asian Development Bank,
              the work has always been the same at its core: translate complexity
              into credibility.
            </p>
          </Reveal>

          <Reveal delay={0.35}>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              {["BA, English & Humanities", "Minor: Media Studies", "ULAB · 2021"].map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    padding: "6px 14px",
                    border: "0.5px solid var(--gold)",
                    color: "var(--gold)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Right: skills */}
        <Reveal delay={0.2}>
          <div>
            <div
              style={{
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--muted)",
                marginBottom: 16,
              }}
            >
              Core Capabilities
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 0,
              }}
            >
              {skills.map((skill, i) => (
                <div
                  key={skill}
                  style={{
                    padding: "14px 0",
                    borderTop: "0.5px solid var(--gray)",
                    borderRight: i % 2 === 0 ? "0.5px solid var(--gray)" : "none",
                    paddingRight: i % 2 === 0 ? 20 : 0,
                    paddingLeft: i % 2 !== 0 ? 20 : 0,
                    fontSize: 13,
                    fontWeight: 500,
                    color: "var(--slate)",
                    transition: "color 0.2s",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "var(--gold)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = "var(--slate)")
                  }
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  );
}
