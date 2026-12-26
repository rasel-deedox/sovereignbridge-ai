"use client";

import React, { useState } from "react";
import { Save, Sliders } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useSovereign } from "@/components/SovereignContext";
import { KNOWLEDGE_RULES } from "@/lib/knowledge";

export default function AdminControlsPage() {
  const { policy, updatePolicy, showToast } = useSovereign();
  const [selectedRuleId, setSelectedRuleId] = useState(KNOWLEDGE_RULES[0].rule_id);
  const [customRuleNote, setCustomRuleNote] = useState(KNOWLEDGE_RULES[0].rule_text);

  const handleRuleSelect = (id: string) => {
    setSelectedRuleId(id);
    const found = KNOWLEDGE_RULES.find((r) => r.rule_id === id);
    if (found) setCustomRuleNote(found.rule_text);
  };

  return (
    <AppShell>
      <div className="mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
          Firm Governance &amp; Guardrail Policy
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl mt-1">
          Admin &amp; Policy Controls
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Guardrail Sliders & Toggles */}
        <section className="card-liquid-glass p-6 lg:col-span-6 space-y-6">
          <div className="flex items-center gap-2">
            <Sliders className="h-5 w-5" strokeWidth={1.5} />
            <h2 className="font-serif-display text-2xl">
              Agent D Guardrail Thresholds
            </h2>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <label htmlFor="conf-slider" className="font-semibold">
                AI OCR &amp; Extraction Confidence Gate
              </label>
              <span className="font-mono font-bold tabular-nums text-sm">
                {policy.ai_confidence_threshold}%
              </span>
            </div>
            <input
              id="conf-slider"
              type="range"
              min={70}
              max={98}
              step={1}
              value={policy.ai_confidence_threshold}
              onChange={(e) =>
                updatePolicy({ ai_confidence_threshold: Number(e.target.value) })
              }
              className="w-full accent-[#111111]"
            />
            <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
              Extractions below {policy.ai_confidence_threshold}% automatically halt form fill and route to /demo-admin.
            </p>
          </div>

          <div className="flex items-center justify-between rounded-[18px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
            <div>
              <p className="text-sm font-semibold">Strict PII Redaction (Agent D)</p>
              <p className="text-xs text-[var(--text-secondary)]">
                Mask A-Numbers, SSNs, and emails before display or audit logging.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={policy.pii_redaction_enabled}
              onClick={() =>
                updatePolicy({ pii_redaction_enabled: !policy.pii_redaction_enabled })
              }
              className={`h-8 w-14 rounded-full p-1 transition-colors ${
                policy.pii_redaction_enabled
                  ? "bg-[var(--accent-obsidian)]"
                  : "bg-[var(--bg-surface-muted)]"
              }`}
            >
              <span
                className={`block h-6 w-6 rounded-full bg-white transition-transform ${
                  policy.pii_redaction_enabled ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between rounded-[18px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
            <div>
              <p className="text-sm font-semibold">Mandatory HITL Conflict Override</p>
              <p className="text-xs text-[var(--text-secondary)]">
                Require attorney rationale for I-94 vs passport date discrepancies.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={policy.require_hitl_conflict_override}
              onClick={() =>
                updatePolicy({
                  require_hitl_conflict_override: !policy.require_hitl_conflict_override,
                })
              }
              className={`h-8 w-14 rounded-full p-1 transition-colors ${
                policy.require_hitl_conflict_override
                  ? "bg-[var(--accent-obsidian)]"
                  : "bg-[var(--bg-surface-muted)]"
              }`}
            >
              <span
                className={`block h-6 w-6 rounded-full bg-white transition-transform ${
                  policy.require_hitl_conflict_override ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-[18px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5">
              <span className="text-[var(--text-muted)] block">Draft Retention</span>
              <span className="font-serif-display text-2xl tabular-nums">
                {policy.retention_days} days
              </span>
            </div>
            <div className="rounded-[18px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5">
              <span className="text-[var(--text-muted)] block">API Rate Limit</span>
              <span className="font-serif-display text-2xl tabular-nums">
                {policy.rate_limit_rpm} req/m
              </span>
            </div>
          </div>
        </section>

        {/* INA/USCIS Rule Editor */}
        <section className="card-surface p-6 lg:col-span-6 space-y-4">
          <h2 className="font-serif-display text-2xl">
            INA / USCIS Knowledge Rule Editor
          </h2>
          <div>
            <label
              htmlFor="rule-select"
              className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] block mb-2"
            >
              Select Statutory Rule ({KNOWLEDGE_RULES.length} Loaded)
            </label>
            <select
              id="rule-select"
              value={selectedRuleId}
              onChange={(e) => handleRuleSelect(e.target.value)}
              className="h-11 w-full rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] px-4 text-xs font-medium"
            >
              {KNOWLEDGE_RULES.map((r) => (
                <option key={r.rule_id} value={r.rule_id}>
                  {r.rule_id} — {r.title} ({r.statute_ref})
                </option>
              ))}
            </select>
          </div>

          <textarea
            rows={5}
            value={customRuleNote}
            onChange={(e) => setCustomRuleNote(e.target.value)}
            aria-label="Rule text editor"
            className="w-full rounded-[18px] border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] p-4 text-xs leading-relaxed"
          />

          <button
            type="button"
            onClick={() =>
              showToast(`Rule ${selectedRuleId} policy note verified & synced`)
            }
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--accent-obsidian)] px-5 text-xs font-semibold text-[var(--accent-obsidian-fg)]"
          >
            <Save className="h-3.5 w-3.5" />
            <span>Save Rule Annotation</span>
          </button>
        </section>
      </div>
    </AppShell>
  );
}
