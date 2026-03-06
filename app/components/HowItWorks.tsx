const steps = [
  {
    num: "01",
    title: "Export your trial balance",
    desc: "Any accounting software supporting the Luxembourg PCN can export a trial balance. We accept Excel, CSV, or direct integration.",
  },
  {
    num: "02",
    title: "We map the accounts",
    desc: "Our PCN classification engine automatically maps every account code to the correct Balance Sheet or P&L line — no manual work required.",
  },
  {
    num: "03",
    title: "Reports are generated",
    desc: "Statutory accounts and management dashboards are produced simultaneously, formatted and ready to use — in under 10 seconds.",
  },
  {
    num: "04",
    title: "Delivered to you",
    desc: "PDFs, Excel workbooks, or live Power BI dashboards — we deliver in the format that works for your team or your auditor.",
  },
];

export default function HowItWorks() {
  return (
    <>
      {/* HOW IT WORKS */}
      <section
        id="how"
        style={{
          padding: "7rem clamp(1.5rem, 4vw, 4rem)",
          background: "#152a47",
          borderTop: "1px solid rgba(201,168,76,0.12)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.2rem" }}>
          <span style={{ display: "block", width: "1.5rem", height: "1px", background: "#C9A84C" }} />
          <span style={{ fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", color: "#C9A84C" }}>
            Process
          </span>
        </div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "white" }}>
          How it works
        </h2>
        <div style={{ width: "3rem", height: "2px", background: "#C9A84C", margin: "1.5rem 0 3.5rem" }} />

        <div className="steps-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "2rem", maxWidth: 1100, position: "relative" }}>
          {/* Connector line */}
          <div className="steps-connector" style={{
            position: "absolute", top: "1.2rem", left: "12.5%", right: "12.5%", height: 1,
            background: "linear-gradient(to right, transparent, rgba(201,168,76,0.3), rgba(201,168,76,0.3), rgba(201,168,76,0.3), transparent)",
          }} />

          {steps.map(({ num, title, desc }) => (
            <div key={num}>
              <div style={{
                width: "2.5rem", height: "2.5rem",
                border: "1px solid rgba(201,168,76,0.35)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "'DM Mono', monospace", fontSize: "0.8rem", color: "#C9A84C",
                marginBottom: "1.5rem", background: "#152a47", position: "relative", zIndex: 1,
              }}>
                {num}
              </div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", color: "white", marginBottom: "0.6rem" }}>
                {title}
              </div>
              <div style={{ fontSize: "0.83rem", lineHeight: 1.65, color: "rgba(255,255,255,0.5)", fontWeight: 300 }}>
                {desc}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{
        padding: "5rem clamp(1.5rem, 4vw, 4rem)", textAlign: "center",
        background: "linear-gradient(135deg, #1e3a5f 0%, #0D1F35 100%)",
        borderTop: "1px solid rgba(201,168,76,0.2)",
        borderBottom: "1px solid rgba(201,168,76,0.2)",
      }}>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700, color: "white",
          maxWidth: 600, margin: "0 auto",
        }}>
          Ready to automate<br />your financial reporting?
        </h2>
        <p style={{ margin: "1.25rem auto 2.5rem", fontSize: "1rem", color: "rgba(255,255,255,0.55)", fontWeight: 300, maxWidth: 460, lineHeight: 1.7 }}>
          Send us your trial balance and we&apos;ll send back a sample report — free, no commitment.
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <a
            href="#contact"
            style={{
              fontSize: "0.82rem", fontWeight: 500, letterSpacing: "0.08em",
              textTransform: "uppercase", color: "#0D1F35",
              background: "#C9A84C", border: "none",
              padding: "0.85rem 2rem", cursor: "pointer",
              textDecoration: "none", display: "inline-block",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Request a free demo report
          </a>
          <a
            href="#transformation"
            style={{
              fontSize: "0.82rem", fontWeight: 500, letterSpacing: "0.08em",
              textTransform: "uppercase", color: "white",
              background: "transparent", border: "1px solid rgba(255,255,255,0.25)",
              padding: "0.85rem 2rem", cursor: "pointer",
              textDecoration: "none", display: "inline-block",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            See the demo again
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        background: "#07131f",
        borderTop: "1px solid rgba(201,168,76,0.12)",
        padding: "3rem clamp(1.5rem, 4vw, 4rem)",
      }}>
        <div className="footer-inner" style={{
          display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1.5rem",
        }}>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", color: "white" }}>
              Lux<span style={{ color: "#C9A84C" }}>Report</span>
            </div>
            <div style={{ marginTop: "0.4rem", fontSize: "0.78rem", color: "#8A94A0" }}>
              Financial Services S.à r.l. — Luxembourg
            </div>
          </div>
          <div style={{ fontSize: "0.75rem", color: "#8A94A0", lineHeight: 1.6, maxWidth: 420 }}>
            All financial figures, company names and registration numbers shown in this
            demonstration are entirely fictional and used for illustrative purposes only.
          </div>
          <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.6)", textAlign: "right", display: "flex", flexDirection: "column", gap: "0.3rem" }}>
            <span>contact@luxreport.lu</span>
            <a href="#" style={{ color: "#C9A84C", textDecoration: "none" }}>www.luxreport.lu</a>
            <span style={{ color: "#8A94A0", fontSize: "0.7rem", marginTop: "0.2rem" }}>© 2025 LuxReport</span>
          </div>
        </div>
      </footer>
    </>
  );
}
