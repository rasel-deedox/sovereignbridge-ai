"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AppShell } from "@/components/AppShell";

const FINANCIALS = [
  {
    year: "Year 1 (Projection)",
    breakdown: "200 NYC/US firms x US$3,600/yr",
    arr: "US$0.72M",
  },
  {
    year: "Year 2 (Projection)",
    breakdown: "1,200 US firms x US$4,800/yr",
    arr: "US$5.76M",
  },
  {
    year: "Year 3 (Projection)",
    breakdown: "4,500 firms x US$6,000/yr (US$27.0M) + 15,000 solo x US$1,200/yr (US$18.0M)",
    arr: "US$45.0M",
  },
  {
    year: "Year 4 (Projection)",
    breakdown: "8,000 firms x US$6,500/yr (US$52.0M) + 22,000 solo x US$1,200/yr (US$26.4M)",
    arr: "US$78.4M",
  },
  {
    year: "Year 5 (Projection)",
    breakdown: "10,000 firms x US$6,500/yr (US$65.0M) + 25,000 solo x US$1,200/yr (US$30.0M) + 250 NGO networks x US$20,000/yr (US$5.0M)",
    arr: "US$100.0M",
  },
];

const EXPANSION = [
  {
    phase: "Local · New York City",
    detail: "Queens & Brooklyn immigration practices; EN/ES/BN/AR UI; offline-ready mobile client checklists.",
  },
  {
    phase: "National · 50 US States",
    detail: "CA, TX, FL, IL expansion; US IOLTA legal trust billing, EOIR court calendar sync, state bar compliance packs.",
  },
  {
    phase: "Global · Canada",
    detail: "English/French, CAD billing, IRPA/IRCC Express Entry & refugee rules, ca-central-1 data residency.",
  },
  {
    phase: "Global · United Kingdom",
    detail: "English, GBP billing, UKVI Points-Based System & UK GDPR, eu-west-2 (London) data residency.",
  },
  {
    phase: "Global · Germany",
    detail: "German/English, EUR billing, AufenthG / EU Blue Card & EU GDPR, eu-central-1 (Frankfurt) data residency.",
  },
];

export default function PitchDeckPage() {
  return (
    <AppShell>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Business Model, Unit Economics &amp; Global Scale
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl mt-1">
            Investor Pitch Deck (Projection)
          </h1>
        </div>
        <Link
          href="/app/launch"
          className="inline-flex h-11 items-center gap-1.5 rounded-full bg-[var(--accent-obsidian)] px-5 text-xs font-semibold text-[var(--accent-obsidian-fg)]"
        >
          <span>Open Launch &amp; GTM Kit</span>
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Unit Economics Hero */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4 mb-6">
        <div className="card-olive-signature grain-overlay p-5">
          <div className="relative z-10">
            <span className="text-[11px] uppercase tracking-wider text-white/75">
              Year 5 Target (Projection)
            </span>
            <p className="font-serif-display text-4xl tabular-nums mt-1">US$100.0M</p>
          </div>
        </div>
        <div className="card-surface p-5">
          <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Firm Plan (Projection)
          </span>
          <p className="font-serif-display text-3xl tabular-nums mt-1">US$500/mo</p>
          <p className="text-xs text-[var(--text-secondary)]">US$6,000/yr · Solo US$100/mo</p>
        </div>
        <div className="card-surface p-5">
          <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Cost to Serve (Projection)
          </span>
          <p className="font-serif-display text-3xl tabular-nums mt-1">US$68/mo</p>
          <p className="text-xs text-[var(--text-secondary)]">LLM + OCR + encrypted storage</p>
        </div>
        <div className="card-surface p-5">
          <span className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
            Gross Margin (Projection)
          </span>
          <p className="font-serif-display text-3xl tabular-nums mt-1">~86%</p>
          <p className="text-xs text-[var(--text-secondary)]">B2B SaaS + case pack</p>
        </div>
      </div>

      {/* 5-Year Path to $100M */}
      <section className="card-surface p-6 mb-6">
        <h2 className="font-serif-display text-2xl mb-4">
          5-Year Path to US$100M ARR (Projection)
        </h2>
        <div className="divide-y divide-[var(--border-hairline)] text-xs">
          {FINANCIALS.map((row) => (
            <div
              key={row.year}
              className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
            >
              <div>
                <p className="font-semibold text-sm">{row.year}</p>
                <p className="text-[var(--text-secondary)] mt-0.5">{row.breakdown}</p>
              </div>
              <span className="font-serif-display text-3xl tabular-nums shrink-0">
                {row.arr}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Local to Global Expansion Roadmap */}
      <section className="card-liquid-glass p-6">
        <h2 className="font-serif-display text-2xl mb-4">
          Local-to-Global Expansion Roadmap
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {EXPANSION.map((item) => (
            <div
              key={item.phase}
              className="rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-xs"
            >
              <p className="font-semibold text-sm">{item.phase}</p>
              <p className="mt-1.5 text-[var(--text-secondary)] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
