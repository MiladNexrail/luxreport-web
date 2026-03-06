"use client";

const stats = [
  { val: "< 10s", label: "Report generation time" },
  { val: "2",     label: "Output formats" },
  { val: "PCN",   label: "Native account mapping" },
];

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "flex-start",
        padding: "8rem clamp(1.5rem, 4vw, 4rem) 4rem",
        position: "relative", overflow: "hidden",
      }}
    >
      {/* Background effects */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse 80% 60% at 70% 50%, rgba(201,168,76,0.06) 0%, transparent 70%)",
      }} />
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: "linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 0%, transparent 100%)",
      }} />

      {/* Eyebrow */}
      <div style={{
        fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.2em",
        textTransform: "uppercase", color: "#C9A84C",
        marginBottom: "1.5rem",
        display: "flex", alignItems: "center", gap: "0.75rem",
        animation: "fadeUp 0.8s ease 0.2s both",
      }}>
        <span style={{ display: "block", width: "2rem", height: "1px", background: "#C9A84C" }} />
        Luxembourg Financial Reporting
      </div>

      {/* Headline */}
      <h1 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: "clamp(2.2rem, 6vw, 5.2rem)", fontWeight: 700,
        lineHeight: 1.08, maxWidth: 700, color: "white",
        animation: "fadeUp 0.8s ease 0.4s both",
      }}>
        Your trial balance.<br />
        A <span style={{ color: "#C9A84C" }}>board-ready</span> report.<br />
        Automatically.
      </h1>

      {/* Subheading */}
      <p style={{
        marginTop: "1.8rem", maxWidth: 480,
        fontSize: "1.05rem", lineHeight: 1.7,
        color: "rgba(255,255,255,0.6)", fontWeight: 300,
        animation: "fadeUp 0.8s ease 0.6s both",
      }}>
        M&amp;M Advisory transforms raw PCN trial balance data into statutory Luxembourg
        GAAP accounts and management dashboards — in seconds, not days.
      </p>

      {/* CTAs */}
      <div style={{
        marginTop: "2.8rem", display: "flex", gap: "1rem", flexWrap: "wrap",
        animation: "fadeUp 0.8s ease 0.8s both",
      }}>
        <button
          onClick={() => scrollTo("transformation")}
          style={{
            fontSize: "0.82rem", fontWeight: 500, letterSpacing: "0.08em",
            textTransform: "uppercase", color: "#0D1F35",
            background: "#C9A84C", border: "none",
            padding: "0.85rem 2rem", cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif",
            transition: "background 0.2s, transform 0.15s, box-shadow 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "#e8c97a"; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(201,168,76,0.3)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "#C9A84C"; e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
        >
          See the transformation
        </button>
        <button
          onClick={() => scrollTo("services")}
          style={{
            fontSize: "0.82rem", fontWeight: 500, letterSpacing: "0.08em",
            textTransform: "uppercase", color: "white",
            background: "transparent", border: "1px solid rgba(255,255,255,0.25)",
            padding: "0.85rem 2rem", cursor: "pointer",
            fontFamily: "'DM Sans', sans-serif",
            transition: "border-color 0.2s, color 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "#C9A84C"; e.currentTarget.style.color = "#C9A84C"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)"; e.currentTarget.style.color = "white"; }}
        >
          What we offer
        </button>
      </div>

      {/* Stats */}
      <div className="hero-stats" style={{
        position: "absolute", bottom: "3rem", right: "clamp(1.5rem, 4vw, 4rem)",
        display: "flex", gap: "3rem",
        animation: "fadeUp 0.8s ease 1s both",
      }}>
        {stats.map(({ val, label }) => (
          <div key={label} style={{ textAlign: "right" }}>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "2rem", fontWeight: 700, color: "#C9A84C", lineHeight: 1,
            }}>{val}</div>
            <div style={{
              fontSize: "0.72rem", letterSpacing: "0.12em",
              textTransform: "uppercase", color: "#8A94A0", marginTop: "0.35rem",
            }}>{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
