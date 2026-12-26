"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  FileWarning,
  ShieldAlert,
  Sparkles,
  Trash2,
} from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { FlagBadge } from "@/components/FlagBadge";
import { useSovereign } from "@/components/SovereignContext";
import { WorkspaceSubnav } from "@/components/WorkspaceSubnav";
import { runAgentBDeadlineAudit } from "@/lib/agents";
import { retrieveRuleById } from "@/lib/knowledge";

export default function AppWorkspacePage() {
  const {
    clients,
    cases,
    selectedCaseId,
    setSelectedCaseId,
    appendAuditLog,
    updateCase,
    scratchpadNote,
    setScratchpadNote,
    clientMemoryActive,
    forgetClientMemory,
    showToast,
  } = useSovereign();

  const [auditResult, setAuditResult] = useState<ReturnType<
    typeof runAgentBDeadlineAudit
  > | null>(null);

  const activeCase =
    cases.find((c) => c.id === selectedCaseId) || cases[0] || null;
  const activeClient =
    clients.find((cl) => cl.id === activeCase?.client_id) || clients[0] || null;
  const activeRule = activeCase ? retrieveRuleById(activeCase.cited_rule_id) : null;

  const handleRunAudit = () => {
    if (!activeCase || !activeClient) return;
    const res = runAgentBDeadlineAudit(activeClient, activeCase);
    setAuditResult(res);
    updateCase(activeCase.id, {
      days_remaining: res.days_remaining,
      risk_level: res.risk_level,
    });
    appendAuditLog({
      actor_role: "Agent B",
      action: `Ran Statutory Deadline Audit (${res.rule_id}: ${res.days_remaining}d remaining, ${res.risk_level})`,
      target_id: activeCase.id,
      rule_id_cited: res.rule_id,
      ai_confidence: 99,
    });
    showToast(`Deadline Audit complete: ${res.rule_id} (${res.risk_level})`);
  };

  const criticalCount = cases.filter((c) => c.risk_level === "CRITICAL").length;
  const conflictCount = cases.filter((c) => c.has_date_conflict).length;

  return (
    <AppShell>
      <WorkspaceSubnav />

      {/* Editorial Hero Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Queens &amp; Brooklyn Practice Workspace
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl mt-1">
            Case &amp; Statutory Deadline Command
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleRunAudit}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent-obsidian)] px-5 text-xs font-semibold text-[var(--accent-obsidian-fg)] transition-opacity hover:opacity-90"
          >
            <Clock className="h-4 w-4" strokeWidth={1.5} />
            <span>Run Deadline Audit</span>
          </button>
          <Link
            href="/demo-admin"
            className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 text-xs font-medium hover:border-[var(--border-strong)]"
          >
            <span>HITL Queue ({conflictCount})</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      {activeCase && activeClient ? (
        <>
          {/* Bento Hero: Liquid Glass Case Pass + Olive Grain Signature Card */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Liquid Glass Case Pass (7 cols) */}
            <section className="card-liquid-glass p-6 sm:p-7 lg:col-span-7 animate-fade-rise">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <FlagBadge
                    iso={activeClient.country_iso}
                    country={activeClient.origin_country}
                    size="lg"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-serif-display text-2xl sm:text-3xl">
                        {activeClient.full_name}
                      </h2>
                      <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-0.5 text-[11px] font-semibold tabular-nums">
                        {activeCase.form_type}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                      {activeClient.origin_country} · {activeClient.language_label} ·{" "}
                      {activeClient.borough} · {activeClient.a_number_masked}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Packet Readiness
                  </p>
                  <p className="font-serif-display text-4xl tabular-nums">
                    {activeCase.readiness_score}%
                  </p>
                </div>
              </div>

              {/* Segmented Pastel Range Bar */}
              <div className="mt-6">
                <div className="flex justify-between text-[11px] text-[var(--text-muted)] mb-1.5 tabular-nums">
                  <span>0% Intake</span>
                  <span>50% OCR Verified</span>
                  <span>85% Gate</span>
                  <span>100% Lock</span>
                </div>
                <div className="relative h-3 w-full overflow-hidden rounded-full bg-[var(--bg-surface-muted)] flex gap-0.5 p-0.5">
                  <div className="h-full w-1/4 rounded-l-full bg-[#EF4444]/65" />
                  <div className="h-full w-1/4 bg-[#F59E0B]/65" />
                  <div className="h-full w-1/4 bg-[#5B7C99]/65" />
                  <div className="h-full w-1/4 rounded-r-full bg-[#1F9D6B]/75" />
                </div>
                <div
                  className="relative -mt-1.5 h-3 transition-all"
                  style={{
                    paddingLeft: `calc(${Math.min(96, Math.max(2, activeCase.readiness_score))}% - 6px)`,
                  }}
                >
                  <div className="h-0 w-0 border-x-[6px] border-x-transparent border-b-[8px] border-b-[var(--text-primary)]" />
                </div>
              </div>

              {/* Conflict Banner if any */}
              {activeCase.has_date_conflict && (
                <div className="mt-5 flex items-start gap-3 rounded-[20px] border border-[#EF4444]/30 bg-[#EF4444]/10 p-4">
                  <FileWarning
                    className="h-5 w-5 text-[#EF4444] shrink-0 mt-0.5"
                    strokeWidth={1.5}
                  />
                  <div className="text-xs">
                    <p className="font-semibold text-[#EF4444]">
                      Critical Evidentiary Variance · Form Finalization Blocked
                    </p>
                    <p className="mt-0.5 text-[var(--text-secondary)]">
                      {activeCase.conflict_detail}
                    </p>
                  </div>
                </div>
              )}

              {/* Quick Workflow Actions */}
              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <Link
                  href="/app/evidence"
                  className="rounded-[18px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 text-xs hover:border-[var(--border-strong)]"
                >
                  <span className="text-[var(--text-muted)] block">Step 2</span>
                  <span className="font-semibold mt-0.5 block">OCR Evidence →</span>
                </Link>
                <Link
                  href="/app/forms"
                  className="rounded-[18px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 text-xs hover:border-[var(--border-strong)]"
                >
                  <span className="text-[var(--text-muted)] block">Step 3</span>
                  <span className="font-semibold mt-0.5 block">USCIS Forms →</span>
                </Link>
                <Link
                  href="/app/interview"
                  className="rounded-[18px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 text-xs hover:border-[var(--border-strong)]"
                >
                  <span className="text-[var(--text-muted)] block">Step 4</span>
                  <span className="font-semibold mt-0.5 block">Interview AI →</span>
                </Link>
                <Link
                  href="/app/communications"
                  className="rounded-[18px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 text-xs hover:border-[var(--border-strong)]"
                >
                  <span className="text-[var(--text-muted)] block">Step 5</span>
                  <span className="font-semibold mt-0.5 block">Client Comms →</span>
                </Link>
              </div>
            </section>

            {/* Olive Grain Signature Card (5 cols) */}
            <section className="card-olive-signature grain-overlay p-6 sm:p-7 lg:col-span-5 flex flex-col justify-between animate-fade-rise">
              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/75">
                    Statutory Deadline Audit
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                      (auditResult?.risk_level || activeCase.risk_level) ===
                      "CRITICAL"
                        ? "bg-[#D9F93D] text-[#111111]"
                        : "bg-white/20 text-white"
                    }`}
                  >
                    {auditResult?.risk_level || activeCase.risk_level}
                  </span>
                </div>

                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-serif-display text-6xl tabular-nums">
                    {auditResult?.days_remaining ?? activeCase.days_remaining}d
                  </span>
                  <span className="text-sm text-white/80">
                    remaining · Due{" "}
                    <span className="tabular-nums font-medium">
                      {activeCase.statutory_deadline}
                    </span>
                  </span>
                </div>

                <div className="mt-4 rounded-[20px] bg-black/20 p-4 backdrop-blur-md border border-white/15">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/70">Cited Rule ID</span>
                    <span className="font-mono font-semibold text-[#D9F93D]">
                      {auditResult?.rule_id || activeCase.cited_rule_id}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-white/85 leading-relaxed">
                    {auditResult?.explanation ||
                      activeRule?.rule_text ||
                      "Click Run Deadline Audit to evaluate statutory bar."}
                  </p>
                </div>
              </div>

              <div className="relative z-10 mt-5 flex items-center justify-between border-t border-white/15 pt-4 text-xs text-white/80">
                <span>
                  {activeRule?.statute_ref || "INA § 208(a)(2)(B)"} · Entry{" "}
                  <span className="tabular-nums">{activeClient.entry_date}</span>
                </span>
                <span className="font-medium text-[#D9F93D]">
                  {criticalCount} Critical Firmwide
                </span>
              </div>
            </section>
          </div>

          {/* Case Roster Selector + Context Memory */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Active Cases Roster (8 cols) */}
            <section className="card-surface p-5 sm:p-6 lg:col-span-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-serif-display text-2xl">
                    Active Firm Caseload ({cases.length})
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Select any client to switch workspace context and run statutory audits.
                  </p>
                </div>
                <Link
                  href="/data"
                  className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline underline-offset-4"
                >
                  Full Data Explorer
                </Link>
              </div>

              <div className="divide-y divide-[var(--border-hairline)]">
                {cases.map((c) => {
                  const cl = clients.find((x) => x.id === c.client_id);
                  if (!cl) return null;
                  const isSelected = c.id === activeCase.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setSelectedCaseId(c.id);
                        setAuditResult(null);
                      }}
                      className={`w-full flex items-center justify-between gap-3 py-3.5 px-3 text-left rounded-[16px] transition-colors ${
                        isSelected
                          ? "bg-[var(--bg-surface-muted)]"
                          : "hover:bg-[var(--bg-surface-muted)]/60"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <FlagBadge iso={cl.country_iso} country={cl.origin_country} size="sm" />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold truncate">
                            {cl.full_name}{" "}
                            <span className="font-normal text-[var(--text-muted)]">
                              ({c.form_type})
                            </span>
                          </p>
                          <p className="text-xs text-[var(--text-secondary)] truncate">
                            {cl.language_label} · {c.attorney_name} · {c.cited_rule_id}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <div className="text-right">
                          <span className="text-xs font-semibold tabular-nums block">
                            {c.days_remaining}d left
                          </span>
                          <span className="text-[11px] text-[var(--text-muted)]">
                            {c.status}
                          </span>
                        </div>
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${
                            c.risk_level === "CRITICAL"
                              ? "bg-[#EF4444]"
                              : c.risk_level === "HIGH"
                              ? "bg-[#F59E0B]"
                              : "bg-[#1F9D6B]"
                          }`}
                          title={c.risk_level}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Short-term Scratchpad & Long-term Memory (4 cols) */}
            <section className="card-surface p-5 sm:p-6 lg:col-span-4 flex flex-col justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Context Engineering Memory
                </p>
                <h2 className="font-serif-display text-2xl mt-1">
                  Case Scratchpad &amp; Preferences
                </h2>
                <p className="text-xs text-[var(--text-secondary)] mt-1">
                  Short-term session notes + long-term dialect preference ({activeClient.dialect_note}).
                </p>

                <textarea
                  value={scratchpadNote}
                  onChange={(e) => setScratchpadNote(e.target.value)}
                  rows={4}
                  aria-label="Case session scratchpad"
                  className="mt-3 w-full rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] p-3 text-xs text-[var(--text-primary)]"
                />

                <div className="mt-3 rounded-[16px] border border-[var(--border-hairline)] p-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--text-muted)]">Long-Term Memory</span>
                    <span className="font-medium text-[#1F9D6B]">
                      {clientMemoryActive ? "Active (IndexedDB)" : "Cleared"}
                    </span>
                  </div>
                  <p className="mt-1 text-[var(--text-secondary)]">
                    Preferred Language: {activeClient.language_label}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={forgetClientMemory}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] px-4 text-xs font-medium hover:bg-[var(--bg-surface-muted)]"
              >
                <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Clear / Forget Client Memory</span>
              </button>
            </section>
          </div>
        </>
      ) : (
        <div className="card-surface p-8 text-center">
          <ShieldAlert className="mx-auto h-8 w-8 text-[var(--text-muted)]" />
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            Synthetic case data was purged. Visit /security to restore seed data.
          </p>
        </div>
      )}
    </AppShell>
  );
}
