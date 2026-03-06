"use client";
import { useEffect, useState } from "react";

const links = [
  { label: "The Demo", id: "transformation" },
  { label: "Services", id: "services" },
  { label: "How It Works", id: "how" },
  { label: "Contact", id: "contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "1.25rem clamp(1.5rem, 4vw, 4rem)",
        background: scrolled ? "rgba(13,31,53,0.96)" : "rgba(13,31,53,0.75)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(201,168,76,0.15)",
        transition: "background 0.3s",
      }}
    >
      {/* Logo */}
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.35rem", color: "white" }}>
        M&amp;M <span style={{ color: "#C9A84C" }}>Advisory</span>
      </div>

      {/* Desktop Links */}
      <ul className="nav-desktop" style={{ display: "flex", gap: "2.5rem", listStyle: "none", margin: 0, padding: 0 }}>
        {links.map(({ label, id }) => (
          <li key={id}>
            <button
              onClick={() => scrollTo(id)}
              style={{
                fontSize: "0.78rem", fontWeight: 400, letterSpacing: "0.08em",
                textTransform: "uppercase", color: "#D8DDE4",
                background: "none", border: "none", cursor: "pointer",
                transition: "color 0.2s", fontFamily: "'DM Sans', sans-serif",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "#C9A84C")}
              onMouseLeave={e => (e.currentTarget.style.color = "#D8DDE4")}
            >
              {label}
            </button>
          </li>
        ))}
      </ul>

      {/* Desktop CTA */}
      <button
        className="nav-desktop"
        onClick={() => scrollTo("contact")}
        style={{
          fontSize: "0.78rem", fontWeight: 500, letterSpacing: "0.08em",
          textTransform: "uppercase", color: "#0D1F35",
          background: "#C9A84C", border: "none",
          padding: "0.6rem 1.5rem", cursor: "pointer",
          transition: "background 0.2s, transform 0.15s",
          fontFamily: "'DM Sans', sans-serif",
        }}
        onMouseEnter={e => { e.currentTarget.style.background = "#e8c97a"; e.currentTarget.style.transform = "translateY(-1px)"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "#C9A84C"; e.currentTarget.style.transform = "none"; }}
      >
        Get in Touch
      </button>

      {/* Hamburger (mobile) */}
      <button
        className="nav-hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        style={{
          display: "none", background: "none", border: "none", cursor: "pointer",
          flexDirection: "column", gap: "5px", padding: "4px",
        }}
      >
        <span style={{ display: "block", width: 24, height: 2, background: menuOpen ? "#C9A84C" : "white", transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
        <span style={{ display: "block", width: 24, height: 2, background: "white", transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
        <span style={{ display: "block", width: 24, height: 2, background: menuOpen ? "#C9A84C" : "white", transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="nav-mobile-menu"
          style={{
            position: "absolute", top: "100%", left: 0, right: 0,
            background: "rgba(13,31,53,0.98)", backdropFilter: "blur(16px)",
            borderBottom: "1px solid rgba(201,168,76,0.15)",
            display: "flex", flexDirection: "column", padding: "1rem 1.5rem",
          }}
        >
          {links.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              style={{
                fontSize: "0.85rem", fontWeight: 400, letterSpacing: "0.08em",
                textTransform: "uppercase", color: "#D8DDE4",
                background: "none", border: "none", cursor: "pointer",
                padding: "0.75rem 0", textAlign: "left",
                fontFamily: "'DM Sans', sans-serif",
                borderBottom: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("contact")}
            style={{
              marginTop: "0.75rem", fontSize: "0.82rem", fontWeight: 500,
              letterSpacing: "0.08em", textTransform: "uppercase",
              color: "#0D1F35", background: "#C9A84C", border: "none",
              padding: "0.75rem", cursor: "pointer",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Get in Touch
          </button>
        </div>
      )}
    </nav>
  );
}
