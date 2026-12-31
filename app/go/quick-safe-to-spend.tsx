"use client";

import { useState } from "react";
import { PlayCta } from "../conversion-cta";

const CURRENCIES = [
  { code: "USD", symbol: "$", balance: 2400, bills: 1920 },
  { code: "GBP", symbol: "£", balance: 2100, bills: 1710 },
  { code: "EUR", symbol: "€", balance: 2600, bills: 2090 },
  { code: "CAD", symbol: "C$", balance: 2500, bills: 2030 },
  { code: "AUD", symbol: "A$", balance: 2800, bills: 2260 },
] as const;

export function QuickSafeToSpendPreview() {
  const [currencyIdx, setCurrencyIdx] = useState(0);
  const [balance, setBalance] = useState<number>(CURRENCIES[0].balance);
  const [bills, setBills] = useState<number>(CURRENCIES[0].bills);
  const [daysLeft, setDaysLeft] = useState<number>(14);
  const [tracked, setTracked] = useState(false);

  const cur = CURRENCIES[currencyIdx];
  const safeTotal = Math.max(0, balance - bills);
  const safePerDay = Math.round(safeTotal / Math.max(1, daysLeft));

  function markInteracted() {
    if (tracked) return;
    setTracked(true);
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "web_bio_calc_used", {
        page_path: "/go/",
        currency: cur.code,
      });
    }
  }

  return (
    <section className="card" style={{ marginBottom: 24 }}>
      <div className="eyebrow" style={{ marginBottom: 10 }}>
        10-SECOND PREVIEW · ZERO BANK LOGIN
      </div>
      <h2 style={{ fontSize: 22, marginBottom: 6 }}>
        Check Your Real Safe-to-Spend Right Now
      </h2>
      <p style={{ margin: "0 0 14px", fontSize: 14, color: "var(--text-secondary)" }}>
        Your bank balance lies before bills clear. Slide or type rough numbers (stays 100% in your browser):
      </p>

      <div className="chip-row" role="group" aria-label="Choose currency">
        {CURRENCIES.map((c, idx) => (
          <button
            key={c.code}
            type="button"
            className="btn-chip"
            aria-pressed={idx === currencyIdx}
            onClick={() => {
              setCurrencyIdx(idx);
              setBalance(c.balance);
              setBills(c.bills);
              markInteracted();
            }}
          >
            {c.code} ({c.symbol})
          </button>
        ))}
      </div>

      <div className="tool-row" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))" }}>
        <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 700 }}>
          Bank Balance ({cur.symbol})
          <input
            type="number"
            min={0}
            value={balance}
            onChange={(e) => {
              setBalance(Math.max(0, Number(e.target.value) || 0));
              markInteracted();
            }}
            style={{
              minHeight: 44,
              padding: "8px 12px",
              borderRadius: 10,
              border: "1px solid var(--border-control)",
              fontSize: 15,
            }}
          />
        </label>

        <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 700 }}>
          Upcoming Bills ({cur.symbol})
          <input
            type="number"
            min={0}
            value={bills}
            onChange={(e) => {
              setBills(Math.max(0, Number(e.target.value) || 0));
              markInteracted();
            }}
            style={{
              minHeight: 44,
              padding: "8px 12px",
              borderRadius: 10,
              border: "1px solid var(--border-control)",
              fontSize: 15,
            }}
          />
        </label>

        <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 700 }}>
          Days Until Payday
          <input
            type="number"
            min={1}
            max={60}
            value={daysLeft}
            onChange={(e) => {
              setDaysLeft(Math.max(1, Math.min(60, Number(e.target.value) || 1)));
              markInteracted();
            }}
            style={{
              minHeight: 44,
              padding: "8px 12px",
              borderRadius: 10,
              border: "1px solid var(--border-control)",
              fontSize: 15,
            }}
          />
        </label>
      </div>

      <div
        className="spend-card"
        style={{
          marginTop: 14,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          background: "var(--bg-muted)",
        }}
      >
        <div>
          <div className="spend-label">
            {cur.symbol}
            {balance.toLocaleString()} in bank ≠ real spending cash
          </div>
          <div className="spend-value" style={{ fontSize: 32 }}>
            {cur.symbol}
            {safeTotal.toLocaleString()} Safe ({cur.symbol}
            {safePerDay.toLocaleString()}/day)
          </div>
          <span className="pill">100% Offline · Auto-Updated Every Payday on Android</span>
        </div>

        <PlayCta
          placement="bio-calc-primary"
          label="Track This Offline Free on Google Play →"
        />
      </div>
    </section>
  );
}
