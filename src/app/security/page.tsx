"use client";

import React, { useState } from "react";
import { RotateCcw, ShieldCheck, Trash2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useSovereign } from "@/components/SovereignContext";
import { redactPII } from "@/lib/agents";

const ROLE_MATRIX = [
  { role: "Client", viewOwn: "Yes", uploadExhibit: "Yes", runOcr: "No", approveConflict: "No", editPolicy: "No" },
  { role: "Paralegal", viewOwn: "All Assigned", uploadExhibit: "Yes", runOcr: "Yes", approveConflict: "No", editPolicy: "No" },
  { role: "Attorney", viewOwn: "All Firm", uploadExhibit: "Yes", runOcr: "Yes", approveConflict: "Yes (HITL)", editPolicy: "Read" },
  { role: "Admin", viewOwn: "Metadata", uploadExhibit: "No", runOcr: "No", approveConflict: "No", editPolicy: "Yes" },
];

export default function SecurityVaultPage() {
  const {
    policy,
    updatePolicy,
    deleteSyntheticData,
    resetSyntheticData,
    appendAuditLog,
    showToast,
  } = useSovereign();

  const [rawInput, setRawInput] = useState(
    "Synthetic intake note: Applicant A-Number A-098-765-432, SSN 123-45-6789, email client.demo@example.org, Passport P-8849201."
  );
  const [redactedOutput, setRedactedOutput] = useState<ReturnType<typeof redactPII> | null>(
    null
  );

  const handleTestPii = () => {
    const res = redactPII(rawInput, policy.pii_redaction_enabled);
    setRedactedOutput(res);
    appendAuditLog({
      actor_role: "Agent D",
      action: `Executed PII Redaction Check (${res.redactions.length} tokens masked)`,
      target_id: "SECURITY-TESTER",
      rule_id_cited: "OCR-CONF-85",
      ai_confidence: 100,
    });
    showToast(`Masked ${res.redactions.length} PII patterns`);
  };

  return (
    <AppShell>
      <div className="mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
          Obsidian Crimson Vault · Data Sovereignty &amp; Responsible AI
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl mt-1">
          Security, PII Redaction &amp; Controls
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 mb-6">
        {/* Live PII Redaction Tester (7 cols) */}
        <section className="card-liquid-glass p-6 lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif-display text-2xl">
              Agent D Live PII Redaction Tester
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9F93D] px-3 py-1 text-[11px] font-semibold text-[#111111]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Fail-Closed Active</span>
            </span>
          </div>

          <textarea
            rows={3}
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            aria-label="Synthetic PII input text"
            className="w-full rounded-[18px] border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] p-3.5 text-xs font-mono"
          />

          <button
            type="button"
            onClick={handleTestPii}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--accent-obsidian)] px-5 text-xs font-semibold text-[var(--accent-obsidian-fg)]"
          >
            Run PII Redaction Check
          </button>

          {redactedOutput && (
            <div className="rounded-[18px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-xs space-y-2 animate-fade-rise">
              <p className="text-[var(--text-muted)] uppercase tracking-wider text-[10px]">
                Sanitized Output ({redactedOutput.redactions.join(", ") || "No PII found"})
              </p>
              <p className="font-mono leading-relaxed text-[#D9F93D]">
                {redactedOutput.sanitized}
              </p>
            </div>
          )}
        </section>

        {/* Sovereignty, Consent & Data Deletion (5 cols) */}
        <section className="card-surface p-6 lg:col-span-5 space-y-4">
          <h2 className="font-serif-display text-2xl">
            Data Residency, Consent &amp; Purge
          </h2>
          <div className="space-y-2.5 text-xs">
            <div className="flex justify-between border-b border-[var(--border-hairline)] pb-2">
              <span className="text-[var(--text-muted)]">Primary Residency</span>
              <span className="font-medium">US-East (Virginia)</span>
            </div>
            <div className="flex justify-between border-b border-[var(--border-hairline)] pb-2">
              <span className="text-[var(--text-muted)]">Global Expansion Zones</span>
              <span className="font-medium">CA-Central / EU-West-2 / EU-Central-1</span>
            </div>
            <div className="flex justify-between border-b border-[var(--border-hairline)] pb-2">
              <span className="text-[var(--text-muted)]">Secret Handling</span>
              <span className="font-medium">Zero frontend API keys</span>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-[16px] border border-[var(--border-hairline)] p-3.5 text-xs">
            <span>Explicit Client AI Consent</span>
            <button
              type="button"
              onClick={() =>
                updatePolicy({ client_consent_active: !policy.client_consent_active })
              }
              className={`rounded-full px-3 py-1 font-semibold ${
                policy.client_consent_active
                  ? "bg-[#D9F93D] text-[#111111]"
                  : "bg-[var(--bg-surface-muted)] text-[var(--text-secondary)]"
              }`}
            >
              {policy.client_consent_active ? "Granted" : "Revoked"}
            </button>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={deleteSyntheticData}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#EF4444]/50 bg-[#EF4444]/15 px-4 text-xs font-semibold text-[#EF4444]"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Delete Synthetic Case Data</span>
            </button>
            <button
              type="button"
              onClick={resetSyntheticData}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--border-hairline)] px-4 text-xs font-medium"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Restore Seed Data</span>
            </button>
          </div>
        </section>
      </div>

      {/* Roles & Permissions Matrix + Known Limits */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="card-surface p-6 lg:col-span-7 overflow-x-auto">
          <h2 className="font-serif-display text-2xl mb-3">
            Roles &amp; Permissions Matrix
          </h2>
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[var(--border-hairline)] text-[var(--text-muted)]">
              <tr>
                <th className="py-2.5 pr-4">Role</th>
                <th className="py-2.5 pr-4">View Cases</th>
                <th className="py-2.5 pr-4">Upload</th>
                <th className="py-2.5 pr-4">OCR</th>
                <th className="py-2.5 pr-4">HITL Approve</th>
                <th className="py-2.5">Policy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {ROLE_MATRIX.map((r) => (
                <tr key={r.role} className="h-11">
                  <td className="pr-4 font-semibold">{r.role}</td>
                  <td className="pr-4">{r.viewOwn}</td>
                  <td className="pr-4">{r.uploadExhibit}</td>
                  <td className="pr-4">{r.runOcr}</td>
                  <td className="pr-4">{r.approveConflict}</td>
                  <td>{r.editPolicy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="card-surface p-6 lg:col-span-5">
          <h2 className="font-serif-display text-2xl mb-3">Known Limits</h2>
          <ul className="space-y-2 text-xs text-[var(--text-secondary)] list-disc pl-4">
            <li>SovereignBridge is an AI workflow copilot, not licensed legal counsel.</li>
            <li>All conflicting I-94/passport dates require mandatory attorney sign-off.</li>
            <li>Dialect normalization reduces accent bias but does not replace certified court interpreters.</li>
            <li>Demo environment runs on synthetic NYC records with client-side IndexedDB/localStorage.</li>
          </ul>
        </section>
      </div>
    </AppShell>
  );
}
