"use client";
import { useState, useEffect, useRef } from "react";

// ── Raw trial balance rows ───────────────────────────────────────────────────
const tbRows = [
  { section: "CAPITAUX PROPRES" },
  { code: "1011", name: "Capital souscrit",         obD: "",             obC: "12 500,00",  mvD: "",             mvC: "",             clD: "",             clC: "12 500,00" },
  { code: "1111", name: "Réserve légale",            obD: "",             obC: "1 250,00",   mvD: "",             mvC: "",             clD: "",             clC: "1 250,00" },
  { code: "1121", name: "Report à nouveau",          obD: "",             obC: "42 200,00",  mvD: "",             mvC: "116 000,00",   clD: "",             clC: "158 200,00" },
  { section: "ACTIFS IMMOBILISÉS" },
  { code: "2132", name: "Matériel informatique",     obD: "74 000,00",   obC: "",           mvD: "18 500,00",   mvC: "",             clD: "92 500,00",   clC: "" },
  { code: "2813", name: "Amort. mat. info.",         obD: "",             obC: "43 500,00",  mvD: "",             mvC: "12 000,00",   clD: "",             clC: "55 500,00" },
  { section: "CRÉANCES & DETTES" },
  { code: "4111", name: "Clients",                   obD: "134 500,00",  obC: "",           mvD: "788 500,00",  mvC: "766 800,00",  clD: "156 200,00",  clC: "" },
  { code: "4011", name: "Fournisseurs",              obD: "",             obC: "12 400,00",  mvD: "107 200,00",  mvC: "103 200,00",  clD: "",             clC: "8 400,00" },
  { code: "4421", name: "État – TVA collectée",      obD: "",             obC: "6 800,00",   mvD: "102 400,00",  mvC: "105 400,00",  clD: "",             clC: "9 800,00" },
  { code: "4511", name: "CNSS / Mutualité",          obD: "",             obC: "11 500,00",  mvD: "63 000,00",   mvC: "64 000,00",   clD: "",             clC: "12 500,00" },
  { section: "TRÉSORERIE" },
  { code: "5121", name: "Banque – ING",              obD: "142 300,00",  obC: "",           mvD: "987 450,00",  mvC: "955 900,00",  clD: "173 850,00",  clC: "" },
  { code: "5141", name: "Caisse",                    obD: "2 100,00",    obC: "",           mvD: "8 200,00",    mvC: "8 800,00",    clD: "1 500,00",    clC: "" },
  { section: "PRODUITS" },
  { code: "7011", name: "Prestations consulting",    obD: "",             obC: "",           mvD: "",             mvC: "720 000,00",  clD: "",             clC: "720 000,00" },
  { code: "7012", name: "Prestations licences",      obD: "",             obC: "",           mvD: "",             mvC: "30 000,00",   clD: "",             clC: "30 000,00" },
  { section: "CHARGES" },
  { code: "6211", name: "Rémunérations personnel",   obD: "",             obC: "",           mvD: "320 000,00",  mvC: "",             clD: "320 000,00",  clC: "" },
  { code: "6221", name: "Charges sociales",          obD: "",             obC: "",           mvD: "60 800,00",   mvC: "",             clD: "60 800,00",   clC: "" },
  { code: "6911", name: "Impôt sur le revenu",       obD: "",             obC: "",           mvD: "51 700,00",   mvC: "",             clD: "51 700,00",   clC: "" },
];

// ── Statutory BS rows (with FY2023 comparative) ────────────────────────────
const bsRows: BsRow[] = [
  { hdr: "ASSETS" },
  { ref: "108", label: "C. Fixed assets",                          bold: true,  val: "",            prev: "" },
  { ref: "125", label: "  II. Tangible assets",                    bold: true,  val: "43 500,00",   prev: "30 500,00" },
  { ref: "130", label: "    3. Other fixtures & fittings",         bold: false, val: "43 500,00",   prev: "30 500,00" },
  { ref: "151", label: "D. Current assets",                        bold: true,  val: "343 950,00",  prev: "279 200,00" },
  { ref: "162", label: "  II. Debtors",                            bold: true,  val: "168 600,00",  prev: "141 100,00" },
  { ref: "166", label: "    1. Trade debtors",                     bold: false, val: "156 200,00",  prev: "134 500,00" },
  { ref: "167", label: "      a) due within one year",             bold: false, val: "156 200,00",  prev: "134 500,00" },
  { ref: "183", label: "    4. Other debtors",                     bold: false, val: "12 400,00",   prev: "6 600,00" },
  { ref: "207", label: "  IV. Cash at bank and in hand",           bold: false, val: "175 350,00",  prev: "138 100,00" },
  { total: "TOTAL ASSETS", val: "387 450,00", prev: "309 700,00" },
  { hdr: "EQUITY AND LIABILITIES" },
  { ref: "301", label: "A. Capital and reserves",                  bold: true,  val: "327 450,00",  prev: "255 950,00" },
  { ref: "302", label: "  I. Subscribed capital",                  bold: false, val: "12 500,00",   prev: "12 500,00" },
  { ref: "308", label: "  IV. Reserves",                           bold: false, val: "1 250,00",    prev: "1 250,00" },
  { ref: "318", label: "  V. Profit / loss brought forward",       bold: false, val: "158 200,00",  prev: "42 200,00" },
  { ref: "320", label: "  VI. Profit for the financial year",      bold: false, val: "155 500,00",  prev: "120 000,00" },
  { ref: "501", label: "C. Creditors",                             bold: true,  val: "60 000,00",   prev: "53 750,00" },
  { ref: "514", label: "  2. Amounts owed to credit institutions", bold: false, val: "18 000,00",   prev: "22 000,00" },
  { ref: "522", label: "  4. Trade creditors",                     bold: false, val: "8 400,00",    prev: "12 400,00" },
  { ref: "542", label: "  8. Other creditors",                     bold: false, val: "28 000,00",   prev: "19 350,00" },
  { total: "TOTAL EQUITY AND LIABILITIES", val: "387 450,00", prev: "309 700,00" },
];

// ── P&L rows (with FY2023 comparative) ─────────────────────────────────────
const pnlRows: PnlRow[] = [
  { ref: "701", label: "1. Net turnover",                  bold: true,  val: "758 500,00",   prev: "625 200,00" },
  { ref: "705", label: "5. External expenses",             bold: true,  val: "(95 000,00)",  prev: "(78 400,00)" },
  { ref: "709", label: "6. Staff costs",                   bold: true,  val: "(385 300,00)", prev: "(318 500,00)" },
  { ref: "710", label: "  a) Wages and salaries",          bold: false, val: "(320 000,00)", prev: "(264 000,00)" },
  { ref: "712", label: "  b) Social security",             bold: false, val: "(60 800,00)",  prev: "(50 200,00)" },
  { ref: "718", label: "  c) Other staff costs",           bold: false, val: "(4 500,00)",   prev: "(4 300,00)" },
  { ref: "719", label: "7. Value adjustments",             bold: true,  val: "(15 500,00)",  prev: "(12 000,00)" },
  { ref: "725", label: "8. Other operating expenses",      bold: false, val: "(51 000,00)",  prev: "(42 300,00)" },
  { ref: "740", label: "13. Interest payable",             bold: false, val: "(1 500,00)",   prev: "(2 100,00)" },
  { ref: "744", label: "14. Tax on profit (IRC)",          bold: true,  val: "(51 700,00)",  prev: "(39 900,00)" },
  { ref: "746", label: "15. Profit after taxation",        bold: true,  val: "155 500,00",   prev: "120 000,00" },
  { ref: "748", label: "16. Other taxes",                  bold: false, val: "(2 800,00)",   prev: "(2 500,00)" },
  { total: "17. PROFIT FOR THE FINANCIAL YEAR", val: "155 500,00", prev: "120 000,00" },
];

// ── Notes / Annexe ─────────────────────────────────────────────────────────
const notes = [
  {
    num: "1",
    title: "Accounting policies",
    content: "The annual accounts have been prepared in accordance with Luxembourg legal and regulatory requirements (loi modifiée du 19 décembre 2002). Assets are valued at historical cost. Tangible fixed assets are depreciated on a straight-line basis over their estimated useful life (IT equipment: 3–5 years).",
  },
  {
    num: "2",
    title: "Net turnover",
    content: "Revenue is recognised at the point of service delivery. All turnover is generated in Luxembourg and relates to IT consulting services (€720 000) and software licence resale (€38 500).",
  },
  {
    num: "3",
    title: "Staff",
    content: "Average number of employees during the financial year: 5.0 FTE (FY2023: 4.0 FTE). Staff costs include employer social security contributions at the applicable Luxembourg rates.",
  },
  {
    num: "4",
    title: "Taxation",
    content: "The company is subject to IRC at 17%, municipal business tax (MBT) at 6.75% on the Luxembourg City rate, and solidarity surcharge of 1.19%, resulting in an effective rate of approximately 24.94%.",
  },
  {
    num: "5",
    title: "Commitments",
    content: "The company has an operating lease commitment for office premises at 12 Rue du Commerce, L-1351 Luxembourg, expiring 31/12/2026. Annual rent: €36 000.",
  },
];

// ── KPIs ──────────────────────────────────────────────────────────────────────
const kpis = [
  { label: "Revenue",      val: "€ 759k", delta: "+21.3%", pos: true },
  { label: "Net Profit",   val: "€ 156k", delta: "+29.8%", pos: true },
  { label: "EBIT Margin",  val: "27.5%",  delta: "+1.6pp", pos: true },
  { label: "Cash",         val: "€ 175k", delta: "+96.1%", pos: true },
];

const bars = [
  { label: "Staff costs",   pct: 100, color: "#1e3a5f", text: "50.8%" },
  { label: "Subcontracting",pct: 49,  color: "#C9A84C", text: "12.5%" },
  { label: "IRC Tax",       pct: 34,  color: "#2E5F8A", text: "6.8%"  },
  { label: "Rent & equip.", pct: 27,  color: "#4A7FB5", text: "5.4%"  },
  { label: "Depreciation",  pct: 10,  color: "#8BA8C4", text: "2.0%"  },
];

// ── Types ────────────────────────────────────────────────────────────────────
type BsRow =
  | { hdr: string; ref?: never; label?: never; bold?: never; val?: never; prev?: never; total?: never }
  | { ref: string; label: string; bold: boolean; val: string; prev: string; hdr?: never; total?: never }
  | { total: string; val: string; prev: string; hdr?: never; ref?: never; label?: never; bold?: never };

type PnlRow =
  | { ref: string; label: string; bold: boolean; val: string; prev: string; total?: never }
  | { total: string; val: string; prev: string; ref?: never; label?: never; bold?: never };

// ── Sub-components ────────────────────────────────────────────────────────────
function StatRow({ ref: r, label, bold, val, prev, total, hdr }: {
  ref?: string; label?: string; bold?: boolean; val?: string; prev?: string;
  total?: string; hdr?: string;
}) {
  if (hdr) return (
    <div style={{
      fontSize: "0.63rem", letterSpacing: "0.1em", textTransform: "uppercase",
      color: "#C9A84C", background: "rgba(201,168,76,0.06)",
      padding: "0.3rem 0.5rem", margin: "0.3rem 0", fontFamily: "'DM Sans', sans-serif",
    }}>{hdr}</div>
  );
  if (total) return (
    <div style={{
      display: "flex", justifyContent: "space-between",
      borderTop: "1px solid #C9A84C", marginTop: "0.4rem",
      padding: "0.45rem 0 0", color: "#C9A84C", fontWeight: 600,
      fontFamily: "'DM Mono', monospace", fontSize: "0.72rem",
    }}>
      <span style={{ flex: 1 }}>{total}</span>
      <span style={{ width: 100, textAlign: "right" }}>{val}</span>
      <span style={{ width: 100, textAlign: "right", opacity: 0.5 }}>{prev}</span>
    </div>
  );
  return (
    <div style={{
      display: "flex", alignItems: "baseline",
      padding: "0.28rem 0", borderBottom: "1px solid rgba(255,255,255,0.04)",
      fontSize: "0.72rem", fontFamily: "'DM Mono', monospace",
      color: bold ? "rgba(255,255,255,0.85)" : "rgba(255,255,255,0.5)",
      fontWeight: bold ? 500 : 400,
    }}>
      <span style={{ flex: 1 }}>
        {r && <span style={{ color: "rgba(201,168,76,0.4)", marginRight: "0.5rem" }}>{r}</span>}
        {label}
      </span>
      <span style={{ width: 100, textAlign: "right", color: bold ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.7)" }}>{val}</span>
      <span style={{ width: 100, textAlign: "right", color: "rgba(255,255,255,0.35)" }}>{prev}</span>
    </div>
  );
}

function ColumnHeaders() {
  return (
    <div style={{
      display: "flex", alignItems: "baseline", padding: "0 0 0.5rem",
      borderBottom: "1px solid rgba(201,168,76,0.2)", marginBottom: "0.3rem",
      fontSize: "0.58rem", letterSpacing: "0.1em", textTransform: "uppercase",
      color: "#8A94A0", fontFamily: "'DM Sans', sans-serif",
    }}>
      <span style={{ flex: 1 }}></span>
      <span style={{ width: 100, textAlign: "right" }}>FY 2024</span>
      <span style={{ width: 100, textAlign: "right" }}>FY 2023</span>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function Transformation() {
  const [tab, setTab] = useState<"statutory" | "pnl" | "notes" | "mgmt">("statutory");
  const [barsAnimated, setBarsAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setBarsAnimated(true); obs.disconnect(); }
    }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const tabStyle = (active: boolean) => ({
    flex: 1, padding: "0.7rem",
    fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase" as const,
    background: active ? "rgba(201,168,76,0.1)" : "transparent",
    color: active ? "#C9A84C" : "#8A94A0",
    border: "none", borderBottom: active ? "2px solid #C9A84C" : "2px solid transparent",
    cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
    transition: "all 0.2s",
  });

  const panelStyle = {
    background: "#0D1F35", border: "1px solid rgba(201,168,76,0.15)", overflow: "hidden" as const,
  };

  const panelHeaderStyle = {
    padding: "1rem 1.5rem",
    background: "rgba(201,168,76,0.05)",
    borderBottom: "1px solid rgba(201,168,76,0.15)",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    flexWrap: "wrap" as const, gap: "0.5rem",
  };

  const dlBtnStyle = {
    fontSize: "0.6rem", letterSpacing: "0.08em", textTransform: "uppercase" as const,
    color: "#C9A84C", background: "rgba(201,168,76,0.08)",
    border: "1px solid rgba(201,168,76,0.25)",
    padding: "0.35rem 0.8rem", cursor: "pointer",
    fontFamily: "'DM Sans', sans-serif",
    textDecoration: "none" as const,
    display: "inline-flex" as const, alignItems: "center" as const, gap: "0.3rem",
    transition: "background 0.2s",
  };

  return (
    <section
      id="transformation"
      ref={ref}
      style={{
        padding: "7rem clamp(1.5rem, 4vw, 4rem)",
        background: "#152a47",
        borderTop: "1px solid rgba(201,168,76,0.12)",
        borderBottom: "1px solid rgba(201,168,76,0.12)",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", maxWidth: 680, margin: "0 auto 4rem" }}>
        <div style={{
          fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.2em",
          textTransform: "uppercase", color: "#C9A84C",
          display: "flex", alignItems: "center", justifyContent: "center", gap: "0.75rem",
          marginBottom: "1rem",
        }}>
          The Transformation
        </div>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "white",
        }}>
          From raw data to finished report
        </h2>
        <p style={{
          marginTop: "1rem", fontSize: "1rem", color: "rgba(255,255,255,0.55)",
          fontWeight: 300, lineHeight: 1.7,
        }}>
          This is the actual output from a real trial balance. Left: what your accountant exports.
          Right: what we deliver — with two-year comparatives.
        </p>
      </div>

      {/* Stage */}
      <div style={{
        display: "grid", gridTemplateColumns: "1fr 60px 1fr",
        maxWidth: 1200, margin: "0 auto", gap: 0, alignItems: "start",
      }}
      className="transformation-grid"
      >

        {/* INPUT PANEL */}
        <div style={panelStyle}>
          <div style={panelHeaderStyle}>
            <span style={{ fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase", color: "#C9A84C" }}>
              Input — Trial Balance (PCN)
            </span>
            <span style={{
              fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase",
              color: "#8A94A0", background: "rgba(255,255,255,0.05)",
              padding: "0.2rem 0.6rem", border: "1px solid rgba(255,255,255,0.1)",
            }}>
              trial_balance_2024.xlsx
            </span>
          </div>
          <div style={{ padding: "1.5rem", overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'DM Mono', monospace" }}>
              <thead>
                <tr>
                  {["Account", "Description", "OB Debit", "OB Credit", "Mv Debit", "Mv Credit", "Cl Debit", "Cl Credit"].map((h, i) => (
                    <th key={h} style={{
                      fontSize: "0.6rem", letterSpacing: "0.1em", textTransform: "uppercase",
                      color: "#8A94A0", fontWeight: 500, padding: "0 0.6rem 0.6rem",
                      textAlign: i < 2 ? "left" : "right",
                      borderBottom: "1px solid rgba(255,255,255,0.08)",
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tbRows.map((row, i) => {
                  if ("section" in row) return (
                    <tr key={i}>
                      <td colSpan={8} style={{
                        fontSize: "0.62rem", letterSpacing: "0.1em", textTransform: "uppercase",
                        color: "rgba(201,168,76,0.7)", background: "rgba(201,168,76,0.04)",
                        padding: "0.3rem 0.6rem", fontFamily: "'DM Sans', sans-serif", fontWeight: 500,
                      }}>{row.section}</td>
                    </tr>
                  );
                  const r = row as { code: string; name: string; obD: string; obC: string; mvD: string; mvC: string; clD: string; clC: string };
                  return (
                    <tr key={i} style={{ transition: "background 0.15s" }}
                      onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.02)")}
                      onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                    >
                      <td style={{ fontSize: "0.72rem", padding: "0.45rem 0.6rem", color: "#C9A84C", opacity: 0.85, borderBottom: "1px solid rgba(255,255,255,0.04)" }}>{r.code}</td>
                      <td style={{ fontSize: "0.72rem", padding: "0.45rem 0.6rem", color: "rgba(255,255,255,0.65)", borderBottom: "1px solid rgba(255,255,255,0.04)", whiteSpace: "nowrap" }}>{r.name}</td>
                      {[r.obD, r.obC, r.mvD, r.mvC, r.clD, r.clC].map((v, j) => (
                        <td key={j} style={{
                          fontSize: "0.72rem", padding: "0.45rem 0.6rem", textAlign: "right",
                          color: v ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.15)",
                          borderBottom: "1px solid rgba(255,255,255,0.04)", whiteSpace: "nowrap",
                        }}>{v || "—"}</td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* ARROW */}
        <div className="transformation-arrow" style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: "3rem", gap: "0.5rem" }}>
          <div style={{ width: 1, height: "4rem", background: "linear-gradient(to bottom, transparent, #C9A84C, transparent)" }} />
          <span style={{ color: "#C9A84C", fontSize: "1.4rem" }}>⟶</span>
          <div style={{ width: 1, height: "4rem", background: "linear-gradient(to bottom, #C9A84C, transparent)" }} />
        </div>

        {/* OUTPUT PANEL */}
        <div style={panelStyle}>
          <div style={panelHeaderStyle}>
            <span style={{ fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.15em", textTransform: "uppercase", color: "#C9A84C" }}>
              Output — Financial Reports
            </span>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              <span style={{
                fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase",
                color: "#8A94A0", background: "rgba(255,255,255,0.05)",
                padding: "0.2rem 0.6rem", border: "1px solid rgba(255,255,255,0.1)",
              }}>
                4 documents generated
              </span>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", borderBottom: "1px solid rgba(201,168,76,0.15)", background: "rgba(0,0,0,0.2)", flexWrap: "wrap" }}>
            <button style={tabStyle(tab === "statutory")} onClick={() => setTab("statutory")}>Balance Sheet</button>
            <button style={tabStyle(tab === "pnl")}       onClick={() => setTab("pnl")}>P&amp;L</button>
            <button style={tabStyle(tab === "notes")}     onClick={() => setTab("notes")}>Notes</button>
            <button style={tabStyle(tab === "mgmt")}      onClick={() => { setTab("mgmt"); setBarsAnimated(true); }}>Dashboard</button>
          </div>

          <div style={{ padding: "1.5rem" }}>
            {/* Statutory BS */}
            {tab === "statutory" && (
              <>
                <div style={{ fontSize: "0.63rem", color: "#8A94A0", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.75rem", display: "flex", justifyContent: "space-between" }}>
                  <span>LuxTech Consulting S.à r.l.</span><span>lux GAAP — EUR</span>
                </div>
                <ColumnHeaders />
                {bsRows.map((row, i) => <StatRow key={i} {...row as Parameters<typeof StatRow>[0]} />)}
                <div style={{ marginTop: "1.25rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  <a href="#contact" style={dlBtnStyle}>↓ Download PDF</a>
                  <a href="#contact" style={dlBtnStyle}>↓ Excel</a>
                </div>
              </>
            )}

            {/* P&L */}
            {tab === "pnl" && (
              <>
                <div style={{ fontSize: "0.63rem", color: "#8A94A0", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "0.75rem", display: "flex", justifyContent: "space-between" }}>
                  <span>01/01/2024 to 31/12/2024</span><span>EUR</span>
                </div>
                <ColumnHeaders />
                {pnlRows.map((row, i) => <StatRow key={i} {...row as Parameters<typeof StatRow>[0]} />)}
                <div style={{ marginTop: "1.25rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  <a href="#contact" style={dlBtnStyle}>↓ Download PDF</a>
                  <a href="#contact" style={dlBtnStyle}>↓ Excel</a>
                </div>
              </>
            )}

            {/* Notes / Annexe */}
            {tab === "notes" && (
              <>
                <div style={{ fontSize: "0.63rem", color: "#8A94A0", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "1rem", display: "flex", justifyContent: "space-between" }}>
                  <span>Notes to the Annual Accounts (Annexe)</span><span>FY 2024</span>
                </div>
                {notes.map(({ num, title, content }) => (
                  <div key={num} style={{ marginBottom: "1.2rem" }}>
                    <div style={{
                      fontSize: "0.75rem", fontWeight: 500, color: "rgba(255,255,255,0.85)",
                      fontFamily: "'DM Sans', sans-serif", marginBottom: "0.3rem",
                      display: "flex", alignItems: "baseline", gap: "0.5rem",
                    }}>
                      <span style={{ color: "#C9A84C", fontFamily: "'DM Mono', monospace", fontSize: "0.7rem" }}>
                        Note {num}
                      </span>
                      {title}
                    </div>
                    <div style={{
                      fontSize: "0.78rem", lineHeight: 1.65, color: "rgba(255,255,255,0.5)",
                      fontWeight: 300, paddingLeft: "0.5rem",
                      borderLeft: "2px solid rgba(201,168,76,0.15)",
                    }}>
                      {content}
                    </div>
                  </div>
                ))}
                <div style={{ marginTop: "1.25rem" }}>
                  <a href="#contact" style={dlBtnStyle}>↓ Download full Annexe PDF</a>
                </div>
              </>
            )}

            {/* Management dashboard */}
            {tab === "mgmt" && (
              <>
                {/* KPI grid */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", marginBottom: "1.5rem" }}>
                  {kpis.map(({ label, val, delta }) => (
                    <div key={label} style={{
                      background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
                      padding: "0.8rem",
                    }}>
                      <div style={{ fontSize: "0.62rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#8A94A0", marginBottom: "0.3rem" }}>{label}</div>
                      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", color: "white", lineHeight: 1 }}>{val}</div>
                      <div style={{ fontSize: "0.65rem", color: "#2D7D46", marginTop: "0.3rem" }}>▲ {delta} vs FY2023</div>
                    </div>
                  ))}
                </div>

                {/* Bars */}
                <div style={{ fontSize: "0.63rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#C9A84C", marginBottom: "0.8rem" }}>
                  Cost Structure — FY 2024
                </div>
                {bars.map(({ label, pct, color, text }) => (
                  <div key={label} style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.5rem" }}>
                    <div style={{ width: 90, fontSize: "0.68rem", color: "rgba(255,255,255,0.5)", flexShrink: 0 }}>{label}</div>
                    <div style={{ flex: 1, height: 5, background: "rgba(255,255,255,0.07)", borderRadius: 2, overflow: "hidden" }}>
                      <div style={{
                        height: "100%", borderRadius: 2, background: color,
                        width: barsAnimated ? `${pct}%` : "0%",
                        transition: "width 1.4s cubic-bezier(0.16,1,0.3,1)",
                      }} />
                    </div>
                    <div style={{ width: 40, textAlign: "right", fontFamily: "'DM Mono', monospace", fontSize: "0.68rem", color: "rgba(255,255,255,0.6)" }}>{text}</div>
                  </div>
                ))}
                <div style={{ marginTop: "1.25rem" }}>
                  <a href="#contact" style={dlBtnStyle}>↓ Download Dashboard PDF</a>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
