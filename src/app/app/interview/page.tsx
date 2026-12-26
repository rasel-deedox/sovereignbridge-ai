"use client";

import React, { useState } from "react";
import { Mic, MicOff, Send, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { FlagBadge } from "@/components/FlagBadge";
import { useSovereign } from "@/components/SovereignContext";
import { WorkspaceSubnav } from "@/components/WorkspaceSubnav";
import { runAgentCEvaluateInterview } from "@/lib/agents";
import { InterviewSession } from "@/lib/types";

const PERSONAS: InterviewSession["officer_persona"][] = [
  "Asylum Officer (Strict)",
  "Consular Officer",
  "USCIS Adjudicator",
];

export default function InterviewPrepPage() {
  const { clients, cases, selectedCaseId, interviews, addInterview, appendAuditLog, showToast } =
    useSovereign();

  const activeCase = cases.find((c) => c.id === selectedCaseId) || cases[0];
  const activeClient = clients.find((cl) => cl.id === activeCase?.client_id) || clients[0];

  const [persona, setPersona] = useState<InterviewSession["officer_persona"]>(
    "Asylum Officer (Strict)"
  );
  const [answer, setAnswer] = useState(
    "I arrived at JFK Airport on January 24, 2026 after leaving Damascus because of persecution, and I am filing Form I-589 within the 1-year deadline."
  );
  const [voiceActive, setVoiceActive] = useState(false);
  const [evalOutput, setEvalOutput] = useState<ReturnType<
    typeof runAgentCEvaluateInterview
  > | null>(null);

  const handleEvaluate = () => {
    if (!activeClient || !answer.trim()) return;
    const res = runAgentCEvaluateInterview(persona, activeClient, answer);
    setEvalOutput(res);
    addInterview({
      id: `INT-${Math.floor(200 + Math.random() * 799)}`,
      client_id: activeClient.id,
      officer_persona: persona,
      prompt_question: res.follow_up_question,
      user_answer: answer,
      consistency_score: res.consistency_score,
      coaching_notes: res.coaching_notes,
      cited_rule_id: res.cited_rule_id,
      timestamp: new Date().toISOString(),
    });
    appendAuditLog({
      actor_role: "Agent C",
      action: `Evaluated ${persona} Mock Answer (Score ${res.consistency_score}%)`,
      target_id: activeClient.id,
      rule_id_cited: res.cited_rule_id,
      ai_confidence: res.consistency_score,
    });
    showToast(`Interview evaluated: ${res.consistency_score}% consistency`);
  };

  return (
    <AppShell>
      <WorkspaceSubnav />

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Agent C · Dialect-Tolerant Interview Coach
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl mt-1">
            AI Consular &amp; Asylum Interview Prep
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setVoiceActive((v) => !v)}
          className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-xs font-semibold border transition-colors ${
            voiceActive
              ? "bg-[#D9F93D] text-[#111111] border-transparent"
              : "bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-hairline)]"
          }`}
        >
          {voiceActive ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
          <span>{voiceActive ? "Voice Coach Listening..." : "Enable Voice Practice"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Interactive Practice Console (7 cols) */}
        <section className="card-liquid-glass p-6 sm:p-7 lg:col-span-7 space-y-5">
          {activeClient && (
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <FlagBadge
                  iso={activeClient.country_iso}
                  country={activeClient.origin_country}
                  size="md"
                />
                <div>
                  <p className="text-sm font-semibold">{activeClient.full_name}</p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {activeClient.dialect_note} · Code-switching supported
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 text-[11px] font-medium">
                {activeClient.language_label}
              </span>
            </div>
          )}

          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] block mb-2">
              Officer Persona
            </span>
            <div className="flex flex-wrap gap-2">
              {PERSONAS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPersona(p)}
                  className={`rounded-full px-4 py-2 text-xs font-medium border transition-colors ${
                    persona === p
                      ? "bg-[var(--accent-obsidian)] text-[var(--accent-obsidian-fg)] border-transparent"
                      : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-hairline)]"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
              Officer Prompt
            </p>
            <p className="mt-1.5 text-sm font-medium">
              &ldquo;State your exact date of US arrival, why you left your home country, and whether your filing falls within the statutory 1-year window.&rdquo;
            </p>
          </div>

          <div>
            <label
              htmlFor="interview-answer"
              className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] block mb-2"
            >
              Client Response (English or Mixed Bangla/Spanish/Arabic Code-Switching)
            </label>
            <textarea
              id="interview-answer"
              rows={4}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-full rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() =>
                setAnswer(
                  "Ami January 2026 e Dhaka theke JFK ashchi because of political threat to my family."
                )
              }
              className="rounded-full border border-[var(--border-hairline)] px-3.5 py-2 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              Try Bangla Code-Switch Sample
            </button>
            <button
              type="button"
              onClick={handleEvaluate}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent-obsidian)] px-5 text-xs font-semibold text-[var(--accent-obsidian-fg)]"
            >
              <Send className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Evaluate Answer</span>
            </button>
          </div>
        </section>

        {/* Right: Evaluation & Follow-up Feedback (5 cols) */}
        <section className="space-y-5 lg:col-span-5">
          {evalOutput ? (
            <div className="card-olive-signature grain-overlay p-6 animate-fade-rise">
              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/75">
                    Consistency Score
                  </span>
                  <span className="font-mono text-xs text-[#D9F93D]">
                    {evalOutput.cited_rule_id}
                  </span>
                </div>
                <p className="font-serif-display text-6xl tabular-nums mt-2">
                  {evalOutput.consistency_score}%
                </p>

                <div className="mt-4 rounded-[18px] bg-black/25 p-4 text-xs space-y-2.5 border border-white/15">
                  <div>
                    <span className="text-white/65 uppercase tracking-wider text-[10px] block">
                      Statutory Follow-Up Question
                    </span>
                    <p className="mt-1 text-white font-medium leading-relaxed">
                      {evalOutput.follow_up_question}
                    </p>
                  </div>
                  <div>
                    <span className="text-white/65 uppercase tracking-wider text-[10px] block">
                      Coaching Feedback
                    </span>
                    <p className="mt-1 text-white/90 leading-relaxed">
                      {evalOutput.coaching_notes}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#D9F93D] pt-1">
                    <ShieldCheck className="h-4 w-4 shrink-0" />
                    <span>{evalOutput.dialect_tolerance_note}</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="card-surface p-6">
              <p className="font-serif-display text-2xl">
                Click &ldquo;Evaluate Answer&rdquo; to run Agent C
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Includes dialect/accent bias check and statutory follow-up generation.
              </p>
            </div>
          )}

          <div className="card-surface p-5">
            <h2 className="font-serif-display text-xl mb-3">
              Recent Mock Sessions ({interviews.length})
            </h2>
            <div className="space-y-2.5 max-h-[260px] overflow-y-auto">
              {interviews.slice(0, 5).map((item) => (
                <div
                  key={item.id}
                  className="rounded-[16px] border border-[var(--border-hairline)] p-3 text-xs"
                >
                  <div className="flex items-center justify-between font-semibold">
                    <span>{item.officer_persona}</span>
                    <span className="tabular-nums text-[#1F9D6B]">
                      {item.consistency_score}%
                    </span>
                  </div>
                  <p className="mt-1 text-[var(--text-secondary)] line-clamp-2">
                    {item.coaching_notes}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
