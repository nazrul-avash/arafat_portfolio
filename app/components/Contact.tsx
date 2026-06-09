"use client";

import Reveal from "./Reveal";

const contactItems = [
  {
    label: "Email",
    value: "hmarafat218@gmail.com",
    href: "mailto:hmarafat218@gmail.com",
    accent: "#B68B4C",
  },
  {
    label: "Phone",
    value: "+880 1838 292 854",
    href: "tel:+8801838292854",
    accent: "#0D9488",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/hossain-mahmud",
    href: "https://www.linkedin.com/in/hossain-mahmud",
    accent: "#1E40AF",
  },
  {
    label: "Location",
    value: "Gulshan, Dhaka, Bangladesh",
    href: null,
    accent: "#7C3AED",
  },
];

const engagements = [
  "Strategic Communications Consulting",
  "Thought Leadership & Executive Messaging",
  "Research & Insight Projects",
  "Media Relations & PR Strategy",
  "Speaking Engagements",
  "Sustainability Communications",
];

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        background: "linear-gradient(160deg, #0B1120 0%, #0F172A 50%, #0a1628 100%)",
        padding: "110px 0 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative gold gradient top */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: "linear-gradient(90deg, transparent 0%, var(--gold) 50%, transparent 100%)",
        }}
      />

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 40px 110px" }}>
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
            Start a Meaningful Conversation
          </div>
        </Reveal>

        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}
          className="contact-grid"
        >
          <div>
            <Reveal delay={0.1}>
              <h2
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "clamp(34px, 3.5vw, 52px)",
                  fontWeight: 300,
                  color: "white",
                  lineHeight: 1.1,
                  marginBottom: 24,
                }}
              >
                The right narrative
                <br />
                <em style={{ fontStyle: "italic", color: "rgba(255,255,255,0.4)" }}>
                  begins with a question
                </em>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: 20,
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.5)",
                  lineHeight: 1.65,
                  marginBottom: 48,
                }}
              >
                Whether you&apos;re navigating a reputational challenge, developing
                thought leadership, or seeking a research-driven communications
                partner — let&apos;s talk.
              </p>
            </Reveal>

            {/* Contact items */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>
              {contactItems.map((c, i) => (
                <Reveal key={c.label} delay={0.25 + i * 0.06}>
                  <div
                    style={{
                      padding: "24px 0",
                      borderTop: "0.5px solid rgba(255,255,255,0.1)",
                      borderRight: i % 2 === 0 ? "0.5px solid rgba(255,255,255,0.06)" : "none",
                      paddingRight: i % 2 === 0 ? 24 : 0,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 9,
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: "rgba(255,255,255,0.3)",
                        marginBottom: 8,
                      }}
                    >
                      {c.label}
                    </div>
                    {c.href ? (
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        style={{
                          fontFamily: "var(--serif)",
                          fontSize: 15,
                          color: c.accent,
                          textDecoration: "none",
                          transition: "opacity 0.2s",
                          wordBreak: "break-word",
                        }}
                        onMouseEnter={(e) =>
                          ((e.currentTarget as HTMLElement).style.opacity = "0.7")
                        }
                        onMouseLeave={(e) =>
                          ((e.currentTarget as HTMLElement).style.opacity = "1")
                        }
                      >
                        {c.value}
                      </a>
                    ) : (
                      <div
                        style={{
                          fontFamily: "var(--serif)",
                          fontSize: 15,
                          color: "rgba(255,255,255,0.6)",
                        }}
                      >
                        {c.value}
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right: available for */}
          <Reveal delay={0.3}>
            <div>
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.25)",
                  marginBottom: 24,
                }}
              >
                Available For
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {engagements.map((eng, i) => (
                  <div
                    key={eng}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      padding: "18px 0",
                      borderTop: "0.5px solid rgba(255,255,255,0.07)",
                      cursor: "default",
                    }}
                  >
                    <div
                      style={{
                        width: 6,
                        height: 6,
                        background: ["#B68B4C", "#0D9488", "#1E40AF", "#7C3AED", "#B68B4C", "#0D9488"][i],
                        flexShrink: 0,
                      }}
                    />
                    <div
                      style={{
                        fontFamily: "var(--serif)",
                        fontSize: 18,
                        fontWeight: 300,
                        color: "rgba(255,255,255,0.6)",
                      }}
                    >
                      {eng}
                    </div>
                  </div>
                ))}
                <div style={{ borderTop: "0.5px solid rgba(255,255,255,0.07)" }} />
              </div>

              <div style={{ marginTop: 40 }}>
                <a
                  href="mailto:hmarafat218@gmail.com"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 12,
                    background: "var(--gold)",
                    color: "white",
                    padding: "14px 32px",
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "#D4A96A";
                    (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "var(--gold)";
                    (e.currentTarget as HTMLElement).style.transform = "none";
                  }}
                >
                  Send a Message →
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Footer strip */}
      <div
        style={{
          borderTop: "0.5px solid rgba(255,255,255,0.07)",
          padding: "24px 40px",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div
            style={{
              fontFamily: "var(--serif)",
              fontSize: 15,
              color: "rgba(255,255,255,0.2)",
            }}
          >
            Hossain Mahmud Arafat Ullah
          </div>
          <div
            style={{
              fontSize: 10,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.15)",
            }}
          >
            Strategic Narrative System · Dhaka, Bangladesh
          </div>
          <div style={{ fontSize: 10, color: "rgba(255,255,255,0.15)" }}>
            © {new Date().getFullYear()}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  );
}
