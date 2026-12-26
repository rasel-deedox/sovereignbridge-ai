"use client";

import React, { useState } from "react";
import { AppShell } from "@/components/AppShell";

const LAYERS = [
  {
    id: "ui",
    title: "1. Porcelain & Vault Multi-Surface UI",
    summary: "Next.js 15 App Router, 11+ public routes, 390px mobile-first, IndexedDB offline cache for low-bandwidth clients.",
    details: "Includes Client Portal (/demo-user), Attorney Command (/demo-admin), Workspace (/app), and Evaluator Hub Bar.",
  },
  {
    id: "agents",
    title: "2. 4-Agent Orchestration Harness",
    summary: "Agent A (Read-Only OCR), Agent B (Statutory Deadlines & Forms), Agent C (Interview & Comms), Agent D (Compliance & PII).",
    details: "Strict tool boundaries: Agent A cannot overwrite verified dates; Agent B caps at 3 schema-repair retries; Agent C requires attorney click to send.",
  },
  {
    id: "knowledge",
    title: "3. INA / 8 CFR Knowledge Store",
    summary: "12 structured statutory rules (INA-208-1YR, CFR-274A-180D, CFR-103-TRANS, USCIS-RFE-84D, DOC-DATE-MATCH).",
    details: "Retrieval-first execution: every AI output cites exact Rule IDs or fails closed with 'No matching policy found'.",
  },
  {
    id: "guardrails",
    title: "4. Agent D Guardrails & HITL Gate",
    summary: "Fail-closed confidence threshold (default 85%), regex PII masking ([REDACTED-A-NUM]), and I-94/Passport conflict blocking.",
    details: "Any variance or low-confidence extraction halts auto-fill and routes to /demo-admin for attorney rationale.",
  },
  {
    id: "audit",
    title: "5. Immutable Cryptographic Audit Layer",
    summary: "Chronological ledger logging actor role, action, target ID, cited Rule ID, AI confidence, and SHA-256-style digest.",
    details: "Backed by the 10-case AI Accuracy Evaluation suite on /audit.",
  },
];

export default function ArchitecturePage() {
  const [selectedLayer, setSelectedLayer] = useState(LAYERS[1]);

  return (
    <AppShell>
      <div className="mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
          System Topology &amp; Agent Harness
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl mt-1">
          SovereignBridge Architecture
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Editorial Diagram Nodes (7 cols) */}
        <section className="space-y-3 lg:col-span-7">
          {LAYERS.map((layer) => {
            const active = selectedLayer.id === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() => setSelectedLayer(layer)}
                className={`w-full text-left rounded-[24px] border p-5 transition-colors ${
                  active
                    ? "card-olive-signature grain-overlay border-transparent"
                    : "card-surface hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="relative z-10">
                  <h2 className="font-serif-display text-2xl">{layer.title}</h2>
                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      active ? "text-white/85" : "text-[var(--text-secondary)]"
                    }`}
                  >
                    {layer.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </section>

        {/* Inspector + Known Limits (5 cols) */}
        <section className="space-y-5 lg:col-span-5">
          <div className="card-liquid-glass p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
              Selected Layer Specification
            </p>
            <h2 className="font-serif-display text-3xl mt-1">
              {selectedLayer.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {selectedLayer.details}
            </p>
          </div>

          <div className="card-surface p-6">
            <h2 className="font-serif-display text-2xl mb-2">Known Limits</h2>
            <ul className="space-y-2 text-xs text-[var(--text-secondary)] list-disc pl-4">
              <li>AI outputs are workflow drafts for attorney review, not licensed legal advice.</li>
              <li>USCIS e-filing submission remains attorney-controlled outside the demo sandbox.</li>
              <li>Zero external LLM keys are stored in client-side code.</li>
            </ul>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
