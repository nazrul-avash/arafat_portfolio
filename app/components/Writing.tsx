"use client";

import Reveal from "./Reveal";

const writings = [
  {
    pub: "Feature · Banglalink · TBS",
    title: "Banglalink Reemerges by Doubling its Nationwide Network Coverage",
    abstract:
      "A strategic communications piece positioning Banglalink's infrastructure expansion as a national development narrative, connecting corporate investment to public benefit across Bangladesh.",
    tags: ["Telecom", "Corporate Comms", "Bangladesh"],
    year: "TBS",
    accent: "#0D9488",
  },
  {
    pub: "Op-Ed · Ulkasemi · Daily Star",
    title: "Semiconductors Can Be the New RMG",
    abstract:
      "An argument for Bangladesh's strategic entry into the global semiconductor supply chain — framing the technology sector as the next engine of economic transformation beyond garments.",
    tags: ["Technology", "Policy", "Economic Development"],
    year: "DS",
    accent: "#1E40AF",
  },
  {
    pub: "Op-Ed · Coca-Cola · Daily Observer",
    title: "Bangladesh Moves to a Merit-Based Society",
    abstract:
      "Examining how governance reforms signal a shift toward meritocracy — and what this means for businesses, institutions, and public trust in the country's future trajectory.",
    tags: ["Governance", "Sustainability", "Public Affairs"],
    year: "DO",
    accent: "#B68B4C",
  },
  {
    pub: "Book Review · The Financial Express",
    title: "People's History Beneath Kings and Dynasties",
    abstract:
      "A long-form review exploring how subaltern histories are suppressed by dominant political narratives, and the role of historians and communicators in recovering marginalised voices.",
    tags: ["History", "Narrative", "South Asia"],
    year: "FE",
    accent: "#7C3AED",
  },
  {
    pub: "Op-Ed · Ulkasemi · Samakal",
    title: "চতুর্থ শিল্পবিপ্লবের প্রস্তুতিকেমন",
    abstract:
      "An analysis of Bangladesh's readiness for the Fourth Industrial Revolution, examining skill gaps, digital infrastructure, and the communications imperative for institutional change.",
    tags: ["Industry 4.0", "Bangladesh", "Digital Economy"],
    year: "Samakal",
    accent: "#0D9488",
  },
];

export default function Writing() {
  return (
    <section
      id="writing"
      style={{
        background: "#F8F7F4",
        padding: "110px 0",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 40px" }}>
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
            Selected Writing &amp; Publications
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
            Ideas in print —
            <br />
            <em style={{ fontStyle: "italic", color: "var(--slate)" }}>
              research made public
            </em>
          </h2>
        </Reveal>

        <div>
          {writings.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.06}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 72px",
                  gap: 24,
                  padding: "40px 0",
                  borderTop: "0.5px solid var(--gray)",
                  alignItems: "start",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                className="writing-item"
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.paddingLeft = "12px";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.paddingLeft = "0";
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 600,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: w.accent,
                      marginBottom: 10,
                    }}
                  >
                    {w.pub}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: "clamp(20px, 2.2vw, 26px)",
                      fontWeight: 400,
                      marginBottom: 12,
                      lineHeight: 1.25,
                      color: "var(--ink)",
                    }}
                  >
                    {w.title}
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "var(--muted)",
                      lineHeight: 1.65,
                      maxWidth: 620,
                      marginBottom: 16,
                    }}
                  >
                    {w.abstract}
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {w.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: 10,
                          fontWeight: 600,
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          padding: "4px 10px",
                          background: "var(--gray)",
                          color: "var(--slate)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: 36,
                    fontWeight: 300,
                    color: "#D1D5DB",
                    textAlign: "right",
                    lineHeight: 1,
                    paddingTop: 4,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {w.year}
                </div>
              </div>
            </Reveal>
          ))}
          <div style={{ borderTop: "0.5px solid var(--gray)" }} />
        </div>
      </div>

      <style>{`
        .writing-item { transition: padding-left 0.25s ease !important; }
      `}</style>
    </section>
  );
}
