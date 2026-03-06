"use client";
import { useState, type FormEvent } from "react";

const reportOptions = [
  { id: "statutory_bs", label: "Statutory Balance Sheet" },
  { id: "statutory_pnl", label: "Statutory P&L (items 1-17)" },
  { id: "notes_annexe", label: "Notes to Accounts (Annexe)" },
  { id: "mgmt_dashboard", label: "Management Dashboard" },
  { id: "cash_flow", label: "Cash Flow Statement" },
  { id: "budget_vs_actual", label: "Budget vs. Actual" },
  { id: "consolidated", label: "Consolidated Group Accounts" },
  { id: "investor_pack", label: "Investor Reporting Pack" },
  { id: "custom", label: "Custom Report (describe below)" },
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [selectedReports, setSelectedReports] = useState<Set<string>>(new Set());

  const toggleReport = (id: string) => {
    setSelectedReports(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const inputStyle = {
    width: "100%",
    padding: "0.85rem 1rem",
    fontSize: "0.88rem",
    fontFamily: "'DM Sans', sans-serif",
    color: "white",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(201,168,76,0.2)",
    outline: "none",
    transition: "border-color 0.2s",
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      company: (form.elements.namedItem("company") as HTMLInputElement).value,
      reports: Array.from(selectedReports),
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
        setSelectedReports(new Set());
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      style={{
        padding: "7rem clamp(1.5rem, 4vw, 4rem)",
        background: "#0D1F35",
        borderTop: "1px solid rgba(201,168,76,0.12)",
      }}
    >
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.2rem" }}>
          <span style={{ display: "block", width: "1.5rem", height: "1px", background: "#C9A84C" }} />
          <span style={{ fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", color: "#C9A84C" }}>
            Contact
          </span>
        </div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "white" }}>
          Request your custom report
        </h2>
        <p style={{ marginTop: "1rem", marginBottom: "3rem", fontSize: "1rem", color: "rgba(255,255,255,0.55)", fontWeight: 300, lineHeight: 1.7, maxWidth: 560 }}>
          Tell us what you need — select the reports you&apos;re interested in and we&apos;ll
          get back to you within 24 hours with a personalised demo.
        </p>

        <form onSubmit={handleSubmit}>
          {/* Contact info */}
          <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
            <input
              name="name"
              required
              placeholder="Full name"
              style={inputStyle}
              onFocus={e => (e.currentTarget.style.borderColor = "#C9A84C")}
              onBlur={e => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)")}
            />
            <input
              name="email"
              type="email"
              required
              placeholder="Email address"
              style={inputStyle}
              onFocus={e => (e.currentTarget.style.borderColor = "#C9A84C")}
              onBlur={e => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)")}
            />
          </div>
          <input
            name="company"
            placeholder="Company name (optional)"
            style={{ ...inputStyle, marginBottom: "1.5rem" }}
            onFocus={e => (e.currentTarget.style.borderColor = "#C9A84C")}
            onBlur={e => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)")}
          />

          {/* Report selector */}
          <div style={{ marginBottom: "1.5rem" }}>
            <div style={{
              fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.15em",
              textTransform: "uppercase", color: "#C9A84C", marginBottom: "1rem",
              display: "flex", alignItems: "center", gap: "0.75rem",
            }}>
              <span style={{ display: "block", width: "1rem", height: "1px", background: "#C9A84C" }} />
              Which reports do you need?
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "0.5rem" }}>
              {reportOptions.map(({ id, label }) => {
                const selected = selectedReports.has(id);
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => toggleReport(id)}
                    style={{
                      display: "flex", alignItems: "center", gap: "0.6rem",
                      padding: "0.65rem 0.9rem",
                      background: selected ? "rgba(201,168,76,0.1)" : "rgba(255,255,255,0.02)",
                      border: selected ? "1px solid rgba(201,168,76,0.5)" : "1px solid rgba(255,255,255,0.08)",
                      color: selected ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.55)",
                      fontSize: "0.82rem", fontFamily: "'DM Sans', sans-serif",
                      cursor: "pointer", textAlign: "left",
                      transition: "all 0.2s",
                    }}
                  >
                    <span style={{
                      width: 16, height: 16, flexShrink: 0,
                      border: selected ? "1px solid #C9A84C" : "1px solid rgba(255,255,255,0.2)",
                      background: selected ? "#C9A84C" : "transparent",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "0.65rem", color: "#0D1F35", fontWeight: 700,
                      transition: "all 0.2s",
                    }}>
                      {selected ? "✓" : ""}
                    </span>
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Message */}
          <textarea
            name="message"
            rows={4}
            placeholder="Additional details — specific formats, frequency, custom KPIs, currencies, consolidation requirements..."
            style={{ ...inputStyle, resize: "vertical", marginBottom: "1.5rem" }}
            onFocus={e => (e.currentTarget.style.borderColor = "#C9A84C")}
            onBlur={e => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.2)")}
          />

          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
            <button
              type="submit"
              disabled={status === "sending"}
              style={{
                fontSize: "0.82rem", fontWeight: 500, letterSpacing: "0.08em",
                textTransform: "uppercase", color: "#0D1F35",
                background: "#C9A84C", border: "none",
                padding: "0.85rem 2.5rem", cursor: status === "sending" ? "wait" : "pointer",
                fontFamily: "'DM Sans', sans-serif",
                transition: "background 0.2s, transform 0.15s",
                opacity: status === "sending" ? 0.7 : 1,
              }}
              onMouseEnter={e => { if (status !== "sending") { e.currentTarget.style.background = "#e8c97a"; e.currentTarget.style.transform = "translateY(-1px)"; } }}
              onMouseLeave={e => { e.currentTarget.style.background = "#C9A84C"; e.currentTarget.style.transform = "none"; }}
            >
              {status === "sending" ? "Sending..." : "Request custom report"}
            </button>
            {selectedReports.size > 0 && (
              <span style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.4)" }}>
                {selectedReports.size} report{selectedReports.size !== 1 ? "s" : ""} selected
              </span>
            )}
          </div>

          {status === "sent" && (
            <p style={{ marginTop: "1rem", color: "#2D7D46", fontSize: "0.88rem" }}>
              Thank you! We&apos;ll prepare your custom report and get back to you within 24 hours.
            </p>
          )}
          {status === "error" && (
            <p style={{ marginTop: "1rem", color: "#B03030", fontSize: "0.88rem" }}>
              Something went wrong. Please email us at contact@mm-advisory.lu instead.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
