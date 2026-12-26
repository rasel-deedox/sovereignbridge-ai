"use client";

import React, { useState } from "react";
import { CheckCircle2, Languages, Send } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { FlagBadge } from "@/components/FlagBadge";
import { useSovereign } from "@/components/SovereignContext";
import { WorkspaceSubnav } from "@/components/WorkspaceSubnav";
import { runAgentCDraftMessage } from "@/lib/agents";
import { LanguageCode } from "@/lib/types";

const TARGET_LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: "bn", label: "Bangla (বাংলা)" },
  { code: "es", label: "Spanish (Español)" },
  { code: "ar", label: "Arabic (العربية)" },
  { code: "uk", label: "Ukrainian (Українська)" },
];

export default function CommunicationsHubPage() {
  const { clients, cases, selectedCaseId, messages, addMessage, appendAuditLog, showToast } =
    useSovereign();

  const activeCase = cases.find((c) => c.id === selectedCaseId) || cases[0];
  const activeClient = clients.find((cl) => cl.id === activeCase?.client_id) || clients[0];

  const [targetLang, setTargetLang] = useState<LanguageCode>("bn");
  const [draftPair, setDraftPair] = useState<ReturnType<
    typeof runAgentCDraftMessage
  > | null>(null);

  const handleDraft = () => {
    if (!activeClient || !activeCase) return;
    const res = runAgentCDraftMessage(activeClient, activeCase, targetLang);
    setDraftPair(res);
    appendAuditLog({
      actor_role: "Agent C",
      action: `Drafted ${res.language_name} Client Update with English Back-Translation`,
      target_id: activeCase.id,
      rule_id_cited: res.cited_rule_id,
      ai_confidence: 96,
    });
    showToast(`Drafted ${res.language_name} update + English back-translation`);
  };

  const handleAttorneySend = () => {
    if (!draftPair || !activeCase) return;
    addMessage({
      id: `MSG-${Math.floor(100 + Math.random() * 899)}`,
      case_id: activeCase.id,
      language: targetLang,
      language_name: draftPair.language_name,
      original_text: draftPair.original_text,
      translated_text: draftPair.translated_text,
      sent_by_role: "Attorney",
      approved_by_attorney: true,
      timestamp: new Date().toISOString(),
    });
    appendAuditLog({
      actor_role: "Attorney",
      action: `Approved & Sent ${draftPair.language_name} Update to Client`,
      target_id: activeCase.id,
      rule_id_cited: draftPair.cited_rule_id,
      ai_confidence: 100,
    });
    showToast("Client update approved and dispatched");
  };

  return (
    <AppShell>
      <WorkspaceSubnav />

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Agent C · Bilingual Client Messenger
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl mt-1">
            Multilingual Client Communication Hub
          </h1>
        </div>
        <button
          type="button"
          onClick={handleDraft}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent-obsidian)] px-5 text-xs font-semibold text-[var(--accent-obsidian-fg)]"
        >
          <Languages className="h-4 w-4" strokeWidth={1.5} />
          <span>Draft Client Update</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Composer (7 cols) */}
        <section className="card-liquid-glass p-6 sm:p-7 lg:col-span-7 space-y-5">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)] block mb-2">
              Target Client Language
            </span>
            <div className="flex flex-wrap gap-2">
              {TARGET_LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setTargetLang(l.code)}
                  className={`rounded-full px-4 py-2 text-xs font-medium border transition-colors ${
                    targetLang === l.code
                      ? "bg-[var(--accent-obsidian)] text-[var(--accent-obsidian-fg)] border-transparent"
                      : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-hairline)]"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {draftPair && activeClient ? (
            <div className="space-y-4 animate-fade-rise">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Client Message ({draftPair.language_name})
                  </p>
                  <p className="mt-2 text-sm leading-relaxed font-bengali">
                    {draftPair.original_text}
                  </p>
                </div>

                <div className="rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    English Back-Translation (Attorney Review)
                  </p>
                  <p className="mt-2 text-sm leading-relaxed">
                    {draftPair.translated_text}
                  </p>
                </div>
              </div>

              {/* Flag Card under AI response */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] p-3.5 text-xs">
                <div className="flex items-center gap-2.5">
                  <FlagBadge
                    iso={activeClient.country_iso}
                    country={activeClient.origin_country}
                    size="sm"
                  />
                  <span>
                    This update is for <strong>{activeClient.full_name}</strong> (
                    {activeClient.origin_country}) · Cited Rule{" "}
                    <span className="font-mono font-semibold">
                      {draftPair.cited_rule_id}
                    </span>
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleAttorneySend}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-obsidian)] px-4 py-2 text-xs font-semibold text-[var(--accent-obsidian-fg)]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Approve &amp; Send</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 text-center">
              <p className="font-serif-display text-2xl">
                Choose Bangla or Spanish and click &ldquo;Draft Client Update&rdquo;
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Agent C cannot dispatch external client messages without explicit attorney approval.
              </p>
            </div>
          )}
        </section>

        {/* Message Log (5 cols) */}
        <section className="card-surface p-5 sm:p-6 lg:col-span-5">
          <h2 className="font-serif-display text-2xl mb-3">
            Dispatched Client Updates ({messages.length})
          </h2>
          <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
            {messages.map((m) => (
              <div
                key={m.id}
                className="rounded-[18px] border border-[var(--border-hairline)] p-3.5 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold">
                    {m.case_id} · {m.language_name}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#1F9D6B] font-medium">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{m.sent_by_role}</span>
                  </span>
                </div>
                <p className="mt-1.5 text-[var(--text-primary)] font-bengali">
                  {m.original_text}
                </p>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Back-translation: {m.translated_text}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
