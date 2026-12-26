"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, FileText } from "lucide-react";
import { AppShell } from "@/components/AppShell";

const SLIDES = [
  {
    eyebrow: "Slide 01 · Problem & User",
    title: "NYC Immigration Practices Lose 16 Hours Per Case to Manual Re-Keying",
    body: "Solo attorneys and 3–15 person firms in Queens and Brooklyn manage 80–250 active humanitarian and employment cases/year across Spanish, Bangla, Arabic, and Ukrainian clients. Manual passport/I-94 extraction and missed 1-year asylum bars drive an 18% RFE/rejection rate, costing US$2,500–US$4,500 in unbillable rework per case.",
    metric: "16h → <45m",
    metricLabel: "Intake-to-filing-draft target",
  },
  {
    eyebrow: "Slide 02 · Real-World 6-Step Workflow",
    title: "One Connected Pipeline from Multilingual Intake to Attorney Sign-Off",
    body: "1. Multilingual Intake & I-94 OCR → 2. INA Statutory Deadline Audit → 3. Certified Foreign Exhibit Translation (8 CFR § 103.2(b)(3)) → 4. Zero-Re-Entry USCIS Form Generation → 5. Bilingual Client Updates & Interview Prep → 6. Attorney HITL Approval & Cryptographic Audit.",
    metric: "18% → <3%",
    metricLabel: "Target preventable RFE reduction",
  },
  {
    eyebrow: "Slide 03 · 4-Agent AI Depth",
    title: "Fail-Closed Guardrails Built for High-Stakes Legal Defense",
    body: "Agent A detects I-94 vs passport stamp variances and halts auto-fill below 85% OCR confidence. Agent B retrieves exact INA/8 CFR Rule IDs before mapping I-589, I-765, and I-485 drafts. Agent C normalizes Bangla/Spanish/Arabic code-switching. Agent D masks PII before display.",
    metric: "4 Agents",
    metricLabel: "Scoped tools + mandatory HITL",
  },
  {
    eyebrow: "Slide 04 · Live Demo Highlights",
    title: "11 Public Routes · Zero Login Walls · 10-Case Built-In AI Eval",
    body: "Test Amira Al-Mansoor's 29-day 1-year asylum bar on /app, resolve her I-94 date conflict at /demo-admin, inspect PII redaction on /security, and run the 10-case legal accuracy benchmark on /audit.",
    metric: "10 / 10",
    metricLabel: "Verifiable F1–F10 feature claims",
  },
];

export default function PresentationPage() {
  const [idx, setIdx] = useState(0);
  const [showNotes, setShowNotes] = useState(true);
  const slide = SLIDES[idx];

  return (
    <AppShell>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Product Walkthrough Deck
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl mt-1">
            SovereignBridge Presentation
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setShowNotes((s) => !s)}
          className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 text-xs font-medium"
        >
          <FileText className="h-3.5 w-3.5" />
          <span>{showNotes ? "Hide Speaker Notes" : "Show Speaker Notes"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="card-liquid-glass p-7 sm:p-10 lg:col-span-8 flex flex-col justify-between min-h-[340px]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {slide.eyebrow}
            </p>
            <h2 className="font-serif-display text-3xl sm:text-5xl mt-2 leading-tight">
              {slide.title}
            </h2>
            {showNotes && (
              <p className="mt-5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {slide.body}
              </p>
            )}
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-[var(--border-hairline)] pt-4">
            <span className="text-xs text-[var(--text-muted)] tabular-nums">
              Slide {idx + 1} of {SLIDES.length}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => setIdx((i) => Math.max(0, i - 1))}
                aria-label="Previous slide"
                className="rounded-full border border-[var(--border-hairline)] p-2.5 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                disabled={idx === SLIDES.length - 1}
                onClick={() => setIdx((i) => Math.min(SLIDES.length - 1, i + 1))}
                aria-label="Next slide"
                className="rounded-full bg-[var(--accent-obsidian)] p-2.5 text-[var(--accent-obsidian-fg)] disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        <section className="card-olive-signature grain-overlay p-7 lg:col-span-4 flex flex-col justify-center">
          <div className="relative z-10">
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/75">
              Key Benchmark
            </span>
            <p className="font-serif-display text-6xl tabular-nums mt-2">
              {slide.metric}
            </p>
            <p className="mt-2 text-sm text-white/85">{slide.metricLabel}</p>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
