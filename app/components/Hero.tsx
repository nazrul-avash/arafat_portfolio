"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import KnowledgeNetwork from "./KnowledgeNetwork";

const metrics = [
  { num: "5+", label: "Years Experience" },
  { num: "50+", label: "Strategic Campaigns" },
  { num: "8+", label: "Global Brands" },
  { num: "Research→Impact", label: "Core Methodology" },
];

export default function Hero() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background: "linear-gradient(135deg, #0B1120 0%, #0F172A 40%, #1a2744 70%, #0f2339 100%)",
      }}
    >
      {/* Animated network canvas */}
      <KnowledgeNetwork />

      {/* Vibrant gradient accents */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "radial-gradient(ellipse 60% 60% at 80% 50%, rgba(182,139,76,0.12) 0%, transparent 60%), radial-gradient(ellipse 50% 80% at 10% 50%, rgba(13,148,136,0.08) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      {/* Top gold line accent */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: "linear-gradient(90deg, transparent, var(--gold), transparent)",
          zIndex: 2,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 3,
          maxWidth: 1100,
          margin: "0 auto",
          padding: "100px 40px 80px",
          width: "100%",
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: 80,
          alignItems: "center",
        }}
        className="hero-grid"
      >
        {/* LEFT: Text content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--gold)",
              marginBottom: 24,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span style={{ display: "inline-block", width: 32, height: 1, background: "var(--gold)" }} />
            Reputation Architect · Strategic Communicator · Researcher
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(46px, 5.5vw, 82px)",
              fontWeight: 300,
              lineHeight: 1.05,
              color: "white",
              marginBottom: 20,
            }}
          >
            Hossain Mahmud
            <br />
            <em style={{ color: "var(--gold-light)", fontStyle: "italic" }}>Arafat Ullah</em>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            style={{
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.5)",
              marginBottom: 28,
              paddingBottom: 28,
              borderBottom: "0.5px solid rgba(255,255,255,0.12)",
            }}
          >
            Corporate Communications &amp; Research Professional
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(17px, 1.8vw, 21px)",
              fontWeight: 300,
              color: "rgba(255,255,255,0.65)",
              maxWidth: 520,
              lineHeight: 1.65,
              marginBottom: 48,
            }}
          >
            Transforming complex business, policy, and sustainability issues into
            narratives that build trust, influence stakeholders, and drive meaningful impact.
          </motion.p>

          {/* Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95 }}
            style={{ display: "flex", gap: 40, flexWrap: "wrap" }}
          >
            {metrics.map((m, i) => (
              <div
                key={i}
                style={{
                  borderTop: `1px solid var(--gold)`,
                  paddingTop: 14,
                  minWidth: 80,
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--serif)",
                    fontSize: m.num.length > 4 ? 14 : 30,
                    fontWeight: 300,
                    color: "white",
                    marginBottom: 4,
                    letterSpacing: m.num.length > 4 ? "0.04em" : 0,
                  }}
                >
                  {m.num}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.35)",
                  }}
                >
                  {m.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* CTA links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.15 }}
            style={{ display: "flex", gap: 20, marginTop: 48 }}
          >
            <a
              href="#contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "var(--gold)",
                color: "white",
                padding: "12px 28px",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                textDecoration: "none",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--gold-light)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "var(--gold)";
              }}
            >
              Start a Conversation
            </a>
            <a
              href="#writing"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                border: "0.5px solid rgba(255,255,255,0.3)",
                color: "rgba(255,255,255,0.7)",
                padding: "12px 28px",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                textDecoration: "none",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--gold)";
                (e.currentTarget as HTMLElement).style.color = "var(--gold)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.3)";
                (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.7)";
              }}
            >
              Read My Work →
            </a>
          </motion.div>
        </div>

        {/* RIGHT: Person image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{ flexShrink: 0 }}
          className="hero-image-wrap"
        >
          <div
            style={{
              position: "relative",
              width: 320,
              height: 420,
            }}
          >
            {/* Gold accent frame */}
            <div
              style={{
                position: "absolute",
                top: -12,
                right: -12,
                width: "100%",
                height: "100%",
                border: "1px solid var(--gold)",
                opacity: 0.4,
                zIndex: 0,
              }}
            />
            {/* Teal accent bottom-left */}
            <div
              style={{
                position: "absolute",
                bottom: -8,
                left: -8,
                width: "50%",
                height: "30%",
                background: "linear-gradient(135deg, rgba(13,148,136,0.25), transparent)",
                zIndex: 0,
              }}
            />

            {/* Image container */}
            <div
              style={{
                position: "relative",
                zIndex: 1,
                width: "100%",
                height: "100%",
                overflow: "hidden",
                background: "rgba(255,255,255,0.05)",
                border: "0.5px solid rgba(255,255,255,0.15)",
              }}
            >
              {/* Try to load the actual photo — fallback to placeholder */}
              <Image
                src="/images/profile.jpeg"
                alt="Hossain Mahmud Arafat Ullah"
                fill
                style={{ objectFit: "cover", objectPosition: "top center" }}
                priority
                onError={(e) => {
                  // Hide broken image, show placeholder
                  (e.currentTarget as HTMLImageElement).style.display = "none";
                  const placeholder = document.getElementById("img-placeholder");
                  if (placeholder) placeholder.style.display = "flex";
                }}
              />

              {/* Placeholder shown when no image is found */}
              <div
                id="img-placeholder"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "100%",
                  height: "100%",
                  background: "linear-gradient(160deg, rgba(182,139,76,0.15) 0%, rgba(15,23,42,0.6) 100%)",
                  gap: 12,
                }}
              >
                {/* Silhouette SVG */}
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                  <circle cx="40" cy="28" r="18" fill="rgba(182,139,76,0.3)" />
                  <ellipse cx="40" cy="70" rx="28" ry="20" fill="rgba(182,139,76,0.2)" />
                </svg>
                <div style={{ textAlign: "center", padding: "0 20px" }}>
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 600,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "var(--gold)",
                      marginBottom: 6,
                    }}
                  >
                    Add Your Photo
                  </div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", lineHeight: 1.5 }}>
                    Place your image at
                    <br />
                    <code
                      style={{
                        color: "rgba(182,139,76,0.8)",
                        background: "rgba(182,139,76,0.08)",
                        padding: "2px 6px",
                        fontSize: 10,
                      }}
                    >
                      /public/images/profile.jpg
                    </code>
                  </div>
                </div>
              </div>
            </div>

            {/* Gold label beneath image */}
            <div
              style={{
                position: "absolute",
                bottom: -40,
                left: 0,
                right: 0,
                textAlign: "center",
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.25)",
              }}
            >
              Dhaka, Bangladesh
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        style={{
          position: "absolute",
          bottom: 32,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          cursor: "pointer",
        }}
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
      >
        <span style={{ fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)" }}>
          Scroll
        </span>
        <div
          style={{
            width: 1,
            height: 40,
            background: "linear-gradient(to bottom, rgba(182,139,76,0.6), transparent)",
          }}
        />
      </motion.div>

      <style>{`
        @media (max-width: 860px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
          }
          .hero-image-wrap {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
