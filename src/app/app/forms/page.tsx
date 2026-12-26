"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, FileText, Lock } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { FlagBadge } from "@/components/FlagBadge";
import { useSovereign } from "@/components/SovereignContext";
import { WorkspaceSubnav } from "@/components/WorkspaceSubnav";
import { runAgentBGenerateFormDraft } from "@/lib/agents";
import { FormDraft } from "@/lib/types";

const FORM_CODES: FormDraft["form_code"][] = ["I-765", "I-589", "I-485", "N-400", "G-28"];

export default function FormsGeneratorPage() {
  const { cases, clients, selectedCaseId, setSelectedCaseId, appendAuditLog, showToast } =
    useSovereign();

  const [formCode, setFormCode] = useState<FormDraft["form_code"]>("I-765");
  const [draft, setDraft] = useState<FormDraft | null>(null);

  const activeCase = cases.find((c) => c.id === selectedCaseId) || cases[0];
  const activeClient = clients.find((cl) => cl.id === activeCase?.client_id) || clients[0];

  const handleGenerate = () => {
    if (!activeCase || !activeClient) return;
    const generated = runAgentBGenerateFormDraft(activeClient, activeCase, formCode);
    setDraft(generated);
    appendAuditLog({
      actor_role: "Agent B",
      action: `Generated ${formCode} Draft Packet for ${activeClient.full_name} (${generated.validation_errors_count} flags)`,
      target_id: activeCase.id,
      rule_id_cited: generated.cited_rule_ids[0] || "CFR-274A-180D",
      ai_confidence: generated.validation_errors_count > 0 ? 74 : 98,
    });
    showToast(`Draft ${formCode} packet generated with zero manual re-entry`);
  };

  return (
    <AppShell>
      <WorkspaceSubnav />

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Agent B · USCIS Form Auto-Generator
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl mt-1">
            Zero-Re-Entry USCIS Form Packets
          </h1>
        </div>

        <button
          type="button"
          onClick={handleGenerate}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent-obsidian)] px-5 text-xs font-semibold text-[var(--accent-obsidian-fg)]"
        >
          <FileText className="h-4 w-4" strokeWidth={1.5} />
          <span>Generate Draft Packet</span>
        </button>
      </div>

      {/* Controls */}
      <section className="card-surface p-5 sm:p-6 mb-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="form-case-select"
              className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] block mb-2"
            >
              Select Seeded Client &amp; Case
            </label>
            <select
              id="form-case-select"
              value={activeCase?.id || ""}
              onChange={(e) => {
                setSelectedCaseId(e.target.value);
                setDraft(null);
              }}
              className="h-11 w-full rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] px-4 text-sm"
            >
              {cases.map((c) => {
                const cl = clients.find((x) => x.id === c.client_id);
                return (
                  <option key={c.id} value={c.id}>
                    {cl?.full_name} ({c.form_type}) — {c.status}
                  </option>
                );
              })}
            </select>
          </div>

          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] block mb-2">
              Target USCIS Form Code
            </span>
            <div className="flex flex-wrap gap-2">
              {FORM_CODES.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setFormCode(code)}
                  className={`h-11 rounded-full px-4 text-xs font-semibold border transition-colors ${
                    formCode === code
                      ? "bg-[var(--accent-obsidian)] text-[var(--accent-obsidian-fg)] border-transparent"
                      : "bg-[var(--bg-surface-muted)] text-[var(--text-secondary)] border-[var(--border-hairline)]"
                  }`}
                >
                  Form {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Generated Draft Output */}
      {draft && activeClient && activeCase ? (
        <section className="card-liquid-glass p-6 sm:p-7 animate-fade-rise">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
            <div className="flex items-center gap-3">
              <FlagBadge
                iso={activeClient.country_iso}
                country={activeClient.origin_country}
                size="md"
              />
              <div>
                <h2 className="font-serif-display text-2xl sm:text-3xl">
                  Form {draft.form_code} Draft · {activeClient.full_name}
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Cited Rules:{" "}
                  <span className="font-mono font-semibold">
                    {draft.cited_rule_ids.join(" · ")}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {draft.validation_errors_count > 0 ? (
                <Link
                  href="/demo-admin"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/40 bg-[#F59E0B]/15 px-3.5 py-1.5 text-xs font-semibold text-[#B45309]"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>Blocked: Resolve Conflict at /demo-admin</span>
                </Link>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9F93D] px-3.5 py-1.5 text-xs font-semibold text-[#111111]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Ready for Attorney Sign-off</span>
                </span>
              )}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {Object.entries(draft.populated_fields_json).map(([field, info]) => (
              <div
                key={field}
                className={`rounded-[20px] border p-4 ${
                  info.flag
                    ? "border-[#F59E0B]/50 bg-[#F59E0B]/10"
                    : "border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                    {field}
                  </span>
                  <span className="text-[11px] tabular-nums text-[var(--text-muted)]">
                    {info.confidence}%
                  </span>
                </div>
                <p className="mt-1.5 text-sm font-semibold">{info.value}</p>
                <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                  Source: {info.source}
                </p>
                {info.flag && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#B45309]">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    <span>{info.flag}</span>
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      ) : (
        <div className="card-surface p-8 text-center">
          <p className="font-serif-display text-2xl">
            Select a client and form code above, then click &ldquo;Generate Draft Packet&rdquo;.
          </p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Fields are auto-mapped from verified Exhibits, Form I-94, and INA Knowledge Rules.
          </p>
        </div>
      )}
    </AppShell>
  );
}
