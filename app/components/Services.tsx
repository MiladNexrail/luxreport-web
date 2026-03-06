"use client";
import { useState } from "react";

const services = [
  {
    tier: "Tier 01",
    title: "Statutory Reporting",
    desc: "RCS-ready annual accounts in the exact Luxembourg GAAP format required by law — every mandatory line, every reference code.",
    items: [
      "Balance Sheet (loi du 19 déc. 2002 format)",
      "Profit & Loss statement (items 1–17)",
      "Two-year comparative columns",
      "European number formatting",
      "Micro-entity simplified accounts",
    ],
    num: "01",
  },
  {
    tier: "Tier 02",
    title: "Management Reporting",
    desc: "What your fiduciaire doesn't give you — a clean monthly view of your business performance for decision-making.",
    items: [
      "Monthly & quarterly P&L dashboards",
      "Budget vs. Actual comparisons",
      "KPI cards & margin analysis",
      "Cash flow statement (indirect method)",
      "Delivered as PDF or Power BI",
    ],
    num: "02",
  },
  {
    tier: "Tier 03",
    title: "Value-Added Services",
    desc: "For holding structures, PE-backed entities, and fiduciaires looking to white-label management reporting for their clients.",
    items: [
      "Consolidated group accounts",
      "Multi-entity, multi-currency reporting",
      "Intercompany reconciliation",
      "Investor-ready reporting packs",
      "White-label for fiduciaires",
    ],
    num: "03",
  },
];

export default function Services() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="services" style={{ padding: "7rem clamp(1.5rem, 4vw, 4rem)", background: "#0D1F35" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.2rem" }}>
        <span style={{ display: "block", width: "1.5rem", height: "1px", background: "#C9A84C" }} />
        <span style={{ fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", color: "#C9A84C" }}>
          What we deliver
        </span>
      </div>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "white", lineHeight: 1.15 }}>
        Three tiers,<br />one data source.
      </h2>
      <div style={{ width: "3rem", height: "2px", background: "#C9A84C", margin: "1.5rem 0 3.5rem" }} />

      {/* Cards grid */}
      <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1px", background: "rgba(201,168,76,0.1)", maxWidth: 1100 }}>
        {services.map(({ tier, title, desc, items, num }, i) => (
          <div
            key={i}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{
              background: hovered === i ? "rgba(30,58,95,0.9)" : "#152a47",
              padding: "2.5rem 2rem",
              position: "relative", overflow: "hidden",
              transition: "background 0.3s",
            }}
          >
            {/* Top gold line on hover */}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 2,
              background: "#C9A84C",
              opacity: hovered === i ? 1 : 0,
              transition: "opacity 0.3s",
            }} />

            <div style={{ fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#C9A84C", marginBottom: "1rem" }}>
              {tier}
            </div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.25rem", color: "white", marginBottom: "0.75rem", lineHeight: 1.3 }}>
              {title}
            </div>
            <div style={{ fontSize: "0.87rem", lineHeight: 1.7, color: "rgba(255,255,255,0.55)", fontWeight: 300, marginBottom: "1.5rem" }}>
              {desc}
            </div>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {items.map((item, j) => (
                <li key={j} style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.65)", display: "flex", alignItems: "flex-start", gap: "0.6rem", lineHeight: 1.5 }}>
                  <span style={{ color: "#C9A84C", flexShrink: 0, fontSize: "0.75rem", marginTop: "0.15rem" }}>—</span>
                  {item}
                </li>
              ))}
            </ul>

            {/* Background number */}
            <div style={{
              position: "absolute", bottom: "1.5rem", right: "2rem",
              fontFamily: "'Playfair Display', serif", fontSize: "4rem", fontWeight: 700,
              color: "rgba(201,168,76,0.06)", lineHeight: 1, pointerEvents: "none",
            }}>
              {num}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
