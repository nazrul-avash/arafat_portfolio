"use client";

import { useState, useEffect } from "react";
import Reveal from "./Reveal";

const stages = [
  {
    num: "01",
    title: "Question",
    desc: "What is the real strategic challenge beneath the surface request?",
    color: "#B68B4C",
  },
  {
    num: "02",
    title: "Research",
    desc: "Deep dives into stakeholder landscapes, media environments, and policy contexts.",
    color: "#0D9488",
  },
  {
    num: "03",
    title: "Insight",
    desc: "The one truth that changes how we should communicate — and who to.",
    color: "#1E40AF",
  },
  {
    num: "04",
    title: "Narrative",
    desc: "Crafting the message architecture: what to say, to whom, and through which channels.",
    color: "#7C3AED",
  },
  {
    num: "05",
    title: "Influence",
    desc: "Earned media, leadership positioning, and stakeholder trust — built systematically.",
    color: "#B68B4C",
  },
  {
    num: "06",
    title: "Impact",
    desc: "Reputation strengthened. Perception shifted. Business objectives met.",
    color: "#0D9488",
  },
];

export default function IdeaEngine() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % stages.length), 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="idea-engine"
      style={{
        background: "linear-gradient(160deg, #080E1C 0%, #0F172A 50%, #0a1628 100%)",
        padding: "110px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background texture lines */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.015) 0px, rgba(255,255,255,0.015) 1px, transparent 1px, transparent 80px)",
          pointerEvents: "none",
        }}
      />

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
            How I Think
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(34px, 4vw, 56px)",
              fontWeight: 300,
              color: "white",
              lineHeight: 1.1,
              marginBottom: 16,
            }}
          >
            The Idea Engine —
          </h2>
          <h2
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(34px, 4vw, 56px)",
              fontWeight: 300,
              fontStyle: "italic",
              color: "rgba(255,255,255,0.4)",
              lineHeight: 1.1,
              marginBottom: 32,
            }}
          >
            from question to impact
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p
            style={{
              fontFamily: "var(--serif)",
              fontSize: 20,
              fontWeight: 300,
              color: "rgba(255,255,255,0.5)",
              maxWidth: 560,
              lineHeight: 1.6,
              marginBottom: 64,
            }}
          >
            Every communication challenge is a research problem first. This is the
            system by which complexity becomes clarity, and clarity becomes influence.
          </p>
        </Reveal>

        {/* Stage grid */}
        <Reveal delay={0.3}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(6, 1fr)",
              gap: 0,
            }}
            className="engine-grid"
          >
            {stages.map((s, i) => {
              const isActive = active === i;
              return (
                <div
                  key={s.num}
                  onClick={() => setActive(i)}
                  style={{
                    padding: "32px 20px",
                    borderTop: isActive
                      ? `2px solid ${s.color}`
                      : "1px solid rgba(255,255,255,0.08)",
                    borderRight: i < stages.length - 1 ? "0.5px solid rgba(255,255,255,0.06)" : "none",
                    cursor: "pointer",
                    transition: "all 0.3s",
                    background: isActive ? "rgba(255,255,255,0.03)" : "transparent",
                    position: "relative",
                  }}
                >
                  {isActive && (
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 2,
                        background: s.color,
                        boxShadow: `0 0 16px ${s.color}80`,
                      }}
                    />
                  )}
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      color: isActive ? s.color : "rgba(255,255,255,0.2)",
                      marginBottom: 16,
                      transition: "color 0.3s",
                    }}
                  >
                    {s.num}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--serif)",
                      fontSize: 20,
                      fontWeight: 300,
                      color: isActive ? "white" : "rgba(255,255,255,0.3)",
                      marginBottom: 12,
                      transition: "color 0.3s",
                    }}
                  >
                    {s.title}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      lineHeight: 1.6,
                      color: isActive ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.18)",
                      transition: "color 0.3s",
                    }}
                  >
                    {s.desc}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Progress dots */}
        <Reveal delay={0.4}>
          <div style={{ display: "flex", gap: 8, marginTop: 32, justifyContent: "center" }}>
            {stages.map((s, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                style={{
                  width: active === i ? 24 : 6,
                  height: 6,
                  background: active === i ? stages[active].color : "rgba(255,255,255,0.15)",
                  border: "none",
                  cursor: "pointer",
                  borderRadius: 3,
                  transition: "all 0.3s",
                  padding: 0,
                }}
                aria-label={`Stage ${i + 1}`}
              />
            ))}
          </div>
        </Reveal>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .engine-grid { grid-template-columns: repeat(3,1fr) !important; }
        }
        @media (max-width: 560px) {
          .engine-grid { grid-template-columns: repeat(2,1fr) !important; }
        }
      `}</style>
    </section>
  );
}
