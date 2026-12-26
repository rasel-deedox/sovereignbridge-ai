"use client";

import React, { useState } from "react";
import { Check, CheckCircle2, CloudOff, Play, Upload, X } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { FlagBadge } from "@/components/FlagBadge";
import { useSovereign } from "@/components/SovereignContext";
import { runAgentCEvaluateInterview } from "@/lib/agents";

const MILESTONES = [
  { label: "Intake", done: true },
  { label: "I-94 OCR", done: true },
  { label: "Birth Cert", done: true },
  { label: "Translation", done: true },
  { label: "Date Check", done: false },
  { label: "Interview", done: false },
  { label: "G-28 Sign", done: false },
  { label: "USCIS File", done: false },
];

export default function DemoUserPage() {
  const { clients, cases, messages, appendAuditLog, showToast } = useSovereign();
  const client = clients[0];
  const immCase = cases[0];

  const [tourActive, setTourActive] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [uploadedExhibit, setUploadedExhibit] = useState(false);
  const [ackTranslation, setAckTranslation] = useState(false);
  const [practiceAnswer, setPracticeAnswer] = useState(
    "Ami January 24, 2026 e JFK airport diye eshechi."
  );
  const [practiceScore, setPracticeScore] = useState<number | null>(null);

  const handleStartTour = () => {
    setTourActive(true);
    setStep(1);
    showToast("Guided Client Tour started — Step 1 of 3");
  };

  const handleUploadSim = () => {
    setUploadedExhibit(true);
    appendAuditLog({
      actor_role: "Client",
      action: "Uploaded Foreign Exhibit via Low-Bandwidth Offline Queue (IndexedDB)",
      target_id: immCase?.id || "CASE-2026-101",
      rule_id_cited: "CFR-103-TRANS",
      ai_confidence: 94,
    });
    showToast("Exhibit cached in IndexedDB & queued for OCR");
  };

  const handlePracticeEval = () => {
    if (!client) return;
    const res = runAgentCEvaluateInterview(
      "Asylum Officer (Strict)",
      client,
      practiceAnswer
    );
    setPracticeScore(res.consistency_score);
    appendAuditLog({
      actor_role: "Client",
      action: `Completed Guided Tour Step 3 Interview Practice (${res.consistency_score}%)`,
      target_id: client.id,
      rule_id_cited: res.cited_rule_id,
      ai_confidence: res.consistency_score,
    });
    showToast(`Step 3 complete! Consistency score: ${res.consistency_score}%`);
  };

  return (
    <AppShell>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Pre-Authenticated Immigrant Client Portal · Zero Login Wall
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl mt-1">
            Client Onboarding &amp; Case Journey
          </h1>
        </div>

        <button
          type="button"
          onClick={handleStartTour}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent-obsidian)] px-5 text-xs font-semibold text-[var(--accent-obsidian-fg)]"
        >
          <Play className="h-4 w-4" strokeWidth={1.5} />
          <span>Start Guided Tour</span>
        </button>
      </div>

      {/* Top Bento: Client Profile + Olive Milestone Timeline */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 mb-6">
        <section className="card-liquid-glass p-6 lg:col-span-5 flex flex-col justify-between">
          {client && immCase && (
            <>
              <div className="flex items-center gap-3">
                <FlagBadge
                  iso={client.country_iso}
                  country={client.origin_country}
                  size="lg"
                />
                <div>
                  <h2 className="font-serif-display text-2xl">{client.full_name}</h2>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {immCase.form_type} · {client.language_label} · {client.borough}
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-muted)]">Offline Sync (IndexedDB)</span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#1F9D6B]">
                    <CloudOff className="h-3.5 w-3.5" />
                    <span>Low-Bandwidth Ready</span>
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-muted)]">Assigned Attorney</span>
                  <span className="font-medium">{immCase.attorney_name}</span>
                </div>
              </div>
            </>
          )}
        </section>

        <section className="card-olive-signature grain-overlay p-6 lg:col-span-7">
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/75">
                Case Milestone Timeline
              </span>
              <span className="text-xs font-semibold text-[#D9F93D] tabular-nums">
                4 / 8 Complete
              </span>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-2.5">
              {MILESTONES.map((m) => (
                <div
                  key={m.label}
                  className="rounded-[16px] border border-white/15 bg-black/20 p-3 text-center"
                >
                  <span className="text-[11px] text-white/80 block truncate">
                    {m.label}
                  </span>
                  <span
                    className={`mx-auto mt-2 flex h-7 w-7 items-center justify-center rounded-full ${
                      m.done
                        ? "bg-[#D9F93D] text-[#111111]"
                        : "bg-white/10 text-white/60"
                    }`}
                  >
                    {m.done ? <Check className="h-4 w-4" /> : <X className="h-3.5 w-3.5" />}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* 3-Step Guided Tour */}
      <section className="card-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <h2 className="font-serif-display text-2xl">
              {tourActive ? `Guided Tour · Step ${step} of 3` : "3-Step Client Onboarding Flow"}
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Complete Steps 1–3 below to upload an exhibit, read your translated update, and practice your interview.
            </p>
          </div>
          <div className="flex gap-2">
            {([1, 2, 3] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setTourActive(true);
                  setStep(s);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  step === s
                    ? "bg-[var(--accent-obsidian)] text-[var(--accent-obsidian-fg)]"
                    : "border border-[var(--border-hairline)] text-[var(--text-secondary)]"
                }`}
              >
                Step {s}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          {step === 1 && (
            <div className="space-y-4 animate-fade-rise">
              <p className="text-sm font-medium">
                Step 1: Upload Foreign Birth Certificate or Passport Photo
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleUploadSim}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent-obsidian)] px-5 text-xs font-semibold text-[var(--accent-obsidian-fg)]"
                >
                  <Upload className="h-4 w-4" />
                  <span>Upload Sample Foreign Exhibit</span>
                </button>
                {uploadedExhibit && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1F9D6B]">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Exhibit queued offline &amp; sent to Agent A</span>
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-medium"
              >
                Continue to Step 2 →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-fade-rise">
              <p className="text-sm font-medium">
                Step 2: Review Attorney Update in Your Native Language
              </p>
              {messages[0] && (
                <div className="rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] p-4 text-sm space-y-2">
                  <p className="font-semibold">{messages[0].language_name}</p>
                  <p>{messages[0].original_text}</p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    English: {messages[0].translated_text}
                  </p>
                </div>
              )}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setAckTranslation(true);
                    setStep(3);
                  }}
                  className="rounded-full bg-[var(--accent-obsidian)] px-5 py-2.5 text-xs font-semibold text-[var(--accent-obsidian-fg)]"
                >
                  Acknowledge &amp; Continue to Step 3 →
                </button>
                {ackTranslation && (
                  <span className="text-xs text-[#1F9D6B] self-center">Acknowledged</span>
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-fade-rise">
              <p className="text-sm font-medium">
                Step 3: Practice Mock Interview Question (Code-Switching Supported)
              </p>
              <textarea
                rows={3}
                value={practiceAnswer}
                onChange={(e) => setPracticeAnswer(e.target.value)}
                aria-label="Practice interview answer"
                className="w-full rounded-[18px] border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] p-3 text-sm"
              />
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handlePracticeEval}
                  className="rounded-full bg-[var(--accent-obsidian)] px-5 py-2.5 text-xs font-semibold text-[var(--accent-obsidian-fg)]"
                >
                  Evaluate Practice Answer
                </button>
                {practiceScore !== null && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9F93D] px-3.5 py-1.5 text-xs font-semibold text-[#111111] tabular-nums">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Tour Complete · Score {practiceScore}%</span>
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </AppShell>
  );
}
