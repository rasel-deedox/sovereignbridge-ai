"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, FileSearch, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useSovereign } from "@/components/SovereignContext";
import { WorkspaceSubnav } from "@/components/WorkspaceSubnav";
import { runAgentAOcrAnalysis } from "@/lib/agents";
import { EvidenceExhibit } from "@/lib/types";

export default function EvidenceOcrPage() {
  const { exhibits, policy, selectedCaseId, appendAuditLog, updateExhibit, showToast } =
    useSovereign();

  const [selectedExhibitId, setSelectedExhibitId] = useState<string>("EXH-01");
  const [analysis, setAnalysis] = useState<ReturnType<typeof runAgentAOcrAnalysis> | null>(
    null
  );

  const foreignBirthExhibits = exhibits.filter(
    (e) => e.document_type === "Birth Certificate" && e.source_language !== "English"
  );
  const currentExhibit: EvidenceExhibit | undefined =
    exhibits.find((e) => e.id === selectedExhibitId) || exhibits[0];

  const handleAnalyze = (exhibit: EvidenceExhibit) => {
    setSelectedExhibitId(exhibit.id);
    const res = runAgentAOcrAnalysis(exhibit, policy.ai_confidence_threshold);
    setAnalysis(res);
    appendAuditLog({
      actor_role: "Agent A",
      action: `OCR Analyzed ${exhibit.id} (${exhibit.title}) — Confidence ${res.confidence}%`,
      target_id: exhibit.case_id,
      rule_id_cited: res.cited_rules[0] || "CFR-103-TRANS",
      ai_confidence: res.confidence,
    });
    showToast(`Agent A analyzed ${exhibit.id} (${res.confidence}% confidence)`);
  };

  return (
    <AppShell>
      <WorkspaceSubnav />

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Agent A · Intake &amp; Evidence OCR (Read-Only)
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl mt-1">
            Passport, I-94 &amp; Foreign Exhibit OCR
          </h1>
        </div>
        {currentExhibit && (
          <button
            type="button"
            onClick={() => handleAnalyze(currentExhibit)}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent-obsidian)] px-5 text-xs font-semibold text-[var(--accent-obsidian-fg)]"
          >
            <FileSearch className="h-4 w-4" strokeWidth={1.5} />
            <span>Analyze Sample Foreign Exhibit</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Exhibit Selector (5 cols) */}
        <section className="card-surface p-5 sm:p-6 lg:col-span-5">
          <h2 className="font-serif-display text-2xl">
            Seeded Foreign &amp; Travel Exhibits ({exhibits.length})
          </h2>
          <p className="text-xs text-[var(--text-secondary)] mt-1">
            Click any exhibit to run Agent A extraction, 8 CFR § 103.2(b)(3) translation check, and date mismatch verification.
          </p>

          <div className="mt-4 space-y-2 max-h-[540px] overflow-y-auto pr-1">
            {exhibits.map((ex) => {
              const active = ex.id === currentExhibit?.id;
              const isSelectedCase = ex.case_id === selectedCaseId;
              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => handleAnalyze(ex)}
                  className={`w-full rounded-[18px] border p-3.5 text-left transition-colors ${
                    active
                      ? "border-[var(--accent-obsidian)] bg-[var(--bg-surface-muted)]"
                      : "border-[var(--border-hairline)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold">
                      {ex.id} · {ex.document_type}
                    </span>
                    <span
                      className={`text-[11px] font-semibold tabular-nums ${
                        ex.ocr_confidence < policy.ai_confidence_threshold
                          ? "text-[#EF4444]"
                          : "text-[#1F9D6B]"
                      }`}
                    >
                      {ex.ocr_confidence}% OCR
                    </span>
                  </div>
                  <p className="text-xs font-medium mt-1">{ex.title}</p>
                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                    <span>
                      {ex.source_language} · {ex.translation_status}
                    </span>
                    {isSelectedCase && (
                      <span className="text-[var(--text-primary)] font-medium">
                        Active Case
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Right: Extraction, Certified Translation & Mismatch Inspector (7 cols) */}
        <section className="card-liquid-glass p-6 sm:p-7 lg:col-span-7">
          {currentExhibit ? (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    {currentExhibit.case_id} · {currentExhibit.source_language}
                  </span>
                  <h2 className="font-serif-display text-3xl mt-0.5">
                    {currentExhibit.title}
                  </h2>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-[var(--text-muted)] block">
                    OCR Confidence (Gate {policy.ai_confidence_threshold}%)
                  </span>
                  <span className="font-serif-display text-4xl tabular-nums">
                    {currentExhibit.ocr_confidence}%
                  </span>
                </div>
              </div>

              {/* Side-by-Side Source & Certified English Translation */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Original Source ({currentExhibit.source_language})
                  </p>
                  <p className="mt-2 text-sm leading-relaxed">
                    {currentExhibit.raw_excerpt}
                  </p>
                </div>

                <div className="rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Certified English Translation (8 CFR § 103.2(b)(3))
                  </p>
                  <p className="mt-2 text-sm leading-relaxed">
                    {currentExhibit.certified_translation}
                  </p>
                  <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#1F9D6B]">
                    <ShieldCheck className="h-4 w-4" strokeWidth={1.5} />
                    <span>
                      {currentExhibit.translator_certificate_signed
                        ? "Signed Certificate of Translator Competence Attached (CFR-103-TRANS)"
                        : "Pending Translator Competence Certificate"}
                    </span>
                  </p>
                </div>
              </div>

              {/* Extracted Dates & Mismatch Check */}
              <div className="rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Agent A Strict JSON Extraction &amp; Mismatch Check
                  </p>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {analysis?.cited_rules.join(", ") || "CFR-103-TRANS"}
                  </span>
                </div>
                <pre className="mt-2 overflow-x-auto rounded-[12px] bg-[var(--bg-surface-muted)] p-3 text-xs font-mono tabular-nums">
                  {JSON.stringify(
                    {
                      exhibit_id: currentExhibit.id,
                      extracted_dates: currentExhibit.extracted_dates_json,
                      confidence: currentExhibit.ocr_confidence,
                      conflicts:
                        analysis?.conflicts ??
                        (currentExhibit.extracted_dates_json.i94_admission_date &&
                        currentExhibit.extracted_dates_json.passport_stamp_date &&
                        currentExhibit.extracted_dates_json.i94_admission_date !==
                          currentExhibit.extracted_dates_json.passport_stamp_date
                          ? ["I-94 vs Passport Stamp Date Variance"]
                          : []),
                    },
                    null,
                    2
                  )}
                </pre>

                {analysis?.requires_attorney_review ||
                currentExhibit.ocr_confidence < policy.ai_confidence_threshold ? (
                  <div className="mt-3 flex items-start justify-between gap-3 rounded-[16px] border border-[#F59E0B]/40 bg-[#F59E0B]/10 p-3 text-xs">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-[#F59E0B] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">Requires Attorney Review</p>
                        <p className="text-[var(--text-secondary)] mt-0.5">
                          {analysis?.rationale ||
                            "Below confidence threshold or date variance detected. Auto-fill halted."}
                        </p>
                      </div>
                    </div>
                    <Link
                      href="/demo-admin"
                      className="shrink-0 rounded-full bg-[var(--accent-obsidian)] px-3 py-1.5 text-[11px] font-medium text-[var(--accent-obsidian-fg)]"
                    >
                      Open Queue
                    </Link>
                  </div>
                ) : (
                  <div className="mt-3 flex items-center justify-between text-xs text-[#1F9D6B]">
                    <span className="flex items-center gap-1.5 font-medium">
                      <CheckCircle2 className="h-4 w-4" strokeWidth={1.5} />
                      <span>No date mismatch detected; ready for USCIS form mapping.</span>
                    </span>
                    {!currentExhibit.verified_by_attorney && (
                      <button
                        type="button"
                        onClick={() => {
                          updateExhibit(currentExhibit.id, { verified_by_attorney: true });
                          showToast(`${currentExhibit.id} marked verified`);
                        }}
                        className="rounded-full border border-[var(--border-hairline)] px-3 py-1 text-[var(--text-primary)]"
                      >
                        Mark Verified
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Quick sample switchers for foreign birth certificates */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs text-[var(--text-muted)]">
                  Foreign Birth Certificates:
                </span>
                {foreignBirthExhibits.slice(0, 4).map((fb) => (
                  <button
                    key={fb.id}
                    type="button"
                    onClick={() => handleAnalyze(fb)}
                    className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 text-xs hover:border-[var(--border-strong)]"
                  >
                    {fb.id} ({fb.source_language})
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </AppShell>
  );
}
