"use client";

import { useState } from "react";
import Reveal from "./Reveal";

const experiences = [
  {
    org: "Masthead PR",
    period: "May 2025 – Present",
    role: "Senior Communications Manager",
    points: [
      "Lead thought leadership and corporate communications for multinational clients including Unilever Bangladesh and Mastercard",
      "Develop executive narratives, op-eds, and strategic messaging aligned with business priorities, sustainability, and public policy",
      "Partner with senior stakeholders to strengthen leadership positioning and brand credibility across earned media",
      "Conduct research on economic, technology, and sustainability trends to support reputation-building initiatives",
    ],
    brands: ["Unilever", "Mastercard"],
    accent: "#B68B4C",
  },
  {
    org: "Benchmark PR",
    period: "Apr 2023 – Oct 2024",
    role: "Senior Communications Officer",
    points: [
      "Led corporate communications, media engagement, and crisis response for key accounts including Banglalink and Toffee",
      "Managed client servicing and coordinated multi-channel PR campaigns across national print, online, and broadcast media",
      "Supported high-sensitivity issues management by preparing briefing notes, reactive statements, and media Q&A",
      "Mentored junior team members and contributed to strategic planning for integrated campaigns",
    ],
    brands: ["Banglalink", "Coca-Cola", "Meta", "Uber", "Shohoz", "Toffee"],
    accent: "#0D9488",
  },
  {
    org: "Karuj Communications",
    period: "Nov 2022 – Mar 2023",
    role: "Lead, Research & Contents Strategy",
    points: [
      "Led research and content strategy for development and public-interest projects including BRAC's mental health initiatives and ADB's 50 Years of Partnership campaign",
      "Translated research findings and programme insights into accessible communication materials for diverse stakeholders",
      "Coordinated with clients, creative teams, and researchers to ensure accuracy, clarity, and strategic alignment",
    ],
    brands: ["BRAC", "ADB"],
    accent: "#1E40AF",
  },
  {
    org: "History & Culture Circle Bangladesh",
    period: "Mar 2021 – Feb 2023",
    role: "Research Associate",
    points: [
      "Conducted in-depth research on modern South Asian history, political movements, and cultural studies with a focus on Bangladesh",
      "Contributed as a scriptwriter and content producer for documentary and multimedia projects",
      "Supported archival documentation and long-form narrative development",
    ],
    brands: [],
    accent: "#7C3AED",
  },
];

export default function Experience() {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section
      id="experience"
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
          Strategic Influence Nodes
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
          Experience across
          <br />
          <em style={{ fontStyle: "italic", color: "var(--slate)" }}>
            institutions that shape markets
          </em>
        </h2>
      </Reveal>

      <div>
        {experiences.map((exp, i) => {
          const isOpen = expanded === i;
          return (
            <Reveal key={exp.org} delay={i * 0.05}>
              <div
                style={{
                  borderTop: "0.5px solid var(--gray)",
                  cursor: "pointer",
                }}
                onClick={() => setExpanded(isOpen ? null : i)}
              >
                {/* Header row */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "220px 1fr auto",
                    gap: 32,
                    padding: "32px 0",
                    alignItems: "center",
                  }}
                  className="exp-header"
                >
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--serif)",
                        fontSize: 20,
                        fontWeight: 600,
                        color: isOpen ? exp.accent : "var(--ink)",
                        marginBottom: 4,
                        transition: "color 0.2s",
                      }}
                    >
                      {exp.org}
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        color: "var(--muted)",
                      }}
                    >
                      {exp.period}
                    </div>
                  </div>

                  <div
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: 22,
                      fontWeight: 300,
                      color: "var(--slate)",
                    }}
                  >
                    {exp.role}
                  </div>

                  <div
                    style={{
                      width: 28,
                      height: 28,
                      border: `0.5px solid ${isOpen ? exp.accent : "var(--gray)"}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 16,
                      color: isOpen ? exp.accent : "var(--muted)",
                      transition: "all 0.2s",
                      transform: isOpen ? "rotate(45deg)" : "rotate(0)",
                      flexShrink: 0,
                    }}
                  >
                    +
                  </div>
                </div>

                {/* Expanded content */}
                {isOpen && (
                  <div
                    style={{
                      paddingBottom: 36,
                      paddingLeft: 252,
                    }}
                    className="exp-body"
                  >
                    {/* Accent bar */}
                    <div
                      style={{
                        width: 48,
                        height: 2,
                        background: exp.accent,
                        marginBottom: 20,
                      }}
                    />
                    <ul style={{ listStyle: "none", padding: 0, margin: "0 0 20px", display: "flex", flexDirection: "column", gap: 10 }}>
                      {exp.points.map((pt, j) => (
                        <li
                          key={j}
                          style={{
                            fontSize: 14,
                            color: "var(--slate)",
                            paddingLeft: 20,
                            position: "relative",
                            lineHeight: 1.65,
                          }}
                        >
                          <span
                            style={{
                              position: "absolute",
                              left: 0,
                              color: exp.accent,
                              fontWeight: 600,
                            }}
                          >
                            —
                          </span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                    {exp.brands.length > 0 && (
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        {exp.brands.map((b) => (
                          <span
                            key={b}
                            style={{
                              fontSize: 10,
                              fontWeight: 600,
                              letterSpacing: "0.1em",
                              textTransform: "uppercase",
                              padding: "5px 12px",
                              border: `0.5px solid ${exp.accent}40`,
                              color: exp.accent,
                              background: `${exp.accent}0d`,
                            }}
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </Reveal>
          );
        })}
        <div style={{ borderTop: "0.5px solid var(--gray)" }} />
      </div>

      <style>{`
        @media (max-width: 700px) {
          .exp-header { grid-template-columns: 1fr auto !important; }
          .exp-header > div:nth-child(2) { display: none; }
          .exp-body { padding-left: 0 !important; }
        }
      `}</style>
    </section>
  );
}
