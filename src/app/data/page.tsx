"use client";

import React, { useState } from "react";
import { Download, Search } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useSovereign } from "@/components/SovereignContext";
import { KNOWLEDGE_RULES } from "@/lib/knowledge";

const DATA_DICTIONARY = [
  { entity: "Clients", count: "12 seeded", fields: "id, full_name, origin_country, primary_language, entry_date, a_number_masked" },
  { entity: "Cases", count: "12 seeded", fields: "id, client_id, form_type, attorney_name, status, statutory_deadline, risk_level" },
  { entity: "EvidenceExhibits", count: "18 seeded", fields: "id, case_id, document_type, source_language, ocr_confidence, verified_by_attorney" },
  { entity: "KnowledgeRules", count: "12 rules", fields: "rule_id, statute_ref, title, deadline_days, category" },
  { entity: "AuditLogs", count: "34+ entries", fields: "id, timestamp, actor_role, action, rule_id_cited, hash_digest" },
];

export default function DataExplorerPage() {
  const { cases, clients, showToast } = useSovereign();
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredCases = cases.filter((c) => {
    const cl = clients.find((x) => x.id === c.client_id);
    const matchesStatus = statusFilter === "ALL" || c.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      c.id.toLowerCase().includes(q) ||
      c.form_type.toLowerCase().includes(q) ||
      (cl?.full_name.toLowerCase().includes(q) ?? false);
    return matchesStatus && matchesSearch;
  });

  const downloadFile = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${filteredCases.length} records to ${filename}`);
  };

  const handleExportJson = () => {
    downloadFile(
      JSON.stringify(filteredCases, null, 2),
      "sovereignbridge-cases.json",
      "application/json"
    );
  };

  const handleExportCsv = () => {
    const header = [
      "id",
      "client_name",
      "form_type",
      "status",
      "statutory_deadline",
      "days_remaining",
      "risk_level",
      "cited_rule_id",
    ];
    const rows = filteredCases.map((c) => {
      const cl = clients.find((x) => x.id === c.client_id);
      return [
        c.id,
        `"${cl?.full_name || ""}"`,
        c.form_type,
        `"${c.status}"`,
        c.statutory_deadline,
        c.days_remaining,
        c.risk_level,
        c.cited_rule_id,
      ].join(",");
    });
    downloadFile([header.join(","), ...rows].join("\n"), "sovereignbridge-cases.csv", "text/csv");
  };

  return (
    <AppShell>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Context Engineering · Data Dictionary &amp; Lineage
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl mt-1">
            Live Data Explorer &amp; Export
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--accent-obsidian)] px-4 text-xs font-semibold text-[var(--accent-obsidian-fg)]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export JSON</span>
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-xs font-semibold"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Lineage & Retention Notice */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-6">
        <div className="card-surface p-4 text-xs">
          <span className="text-[var(--text-muted)] uppercase tracking-wider text-[10px] block">
            Synthetic Data Notice
          </span>
          <p className="mt-1 font-medium">
            100% synthetic NYC Queens/Brooklyn client profiles. Zero real A-Numbers or SSNs.
          </p>
        </div>
        <div className="card-surface p-4 text-xs">
          <span className="text-[var(--text-muted)] uppercase tracking-wider text-[10px] block">
            Data Sources &amp; Lineage
          </span>
          <p className="mt-1 font-medium">
            USCIS INA Statutes + 8 CFR Rules ({KNOWLEDGE_RULES.length} records) → Agent A/B/C/D → IndexedDB.
          </p>
        </div>
        <div className="card-surface p-4 text-xs">
          <span className="text-[var(--text-muted)] uppercase tracking-wider text-[10px] block">
            Retention &amp; Residency
          </span>
          <p className="mt-1 font-medium">
            US-East primary residency · 30-day configurable draft retention.
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <section className="card-surface p-5 sm:p-6 mb-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              placeholder="Search case ID, client, or form..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 w-full rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] pl-10 pr-4 text-xs"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {["ALL", "Conflict Hold", "Draft Ready", "OCR Review", "Attorney Approved", "Filed"].map(
              (st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium border ${
                    statusFilter === st
                      ? "bg-[var(--accent-obsidian)] text-[var(--accent-obsidian-fg)] border-transparent"
                      : "border-[var(--border-hairline)] text-[var(--text-secondary)]"
                  }`}
                >
                  {st}
                </button>
              )
            )}
          </div>
        </div>

        {/* Hairline Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[var(--border-hairline)] text-[var(--text-muted)]">
              <tr>
                <th className="py-3 pr-4 font-medium">Case ID</th>
                <th className="py-3 pr-4 font-medium">Client</th>
                <th className="py-3 pr-4 font-medium">Form</th>
                <th className="py-3 pr-4 font-medium">Status</th>
                <th className="py-3 pr-4 font-medium">Deadline</th>
                <th className="py-3 pr-4 font-medium">Remaining</th>
                <th className="py-3 font-medium">Cited Rule</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {filteredCases.map((c) => {
                const cl = clients.find((x) => x.id === c.client_id);
                return (
                  <tr key={c.id} className="h-14">
                    <td className="pr-4 font-mono font-medium">{c.id}</td>
                    <td className="pr-4 font-semibold">{cl?.full_name || c.client_id}</td>
                    <td className="pr-4 tabular-nums">{c.form_type}</td>
                    <td className="pr-4">
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            c.risk_level === "CRITICAL"
                              ? "bg-[#EF4444]"
                              : c.risk_level === "HIGH"
                              ? "bg-[#F59E0B]"
                              : "bg-[#1F9D6B]"
                          }`}
                        />
                        <span>{c.status}</span>
                      </span>
                    </td>
                    <td className="pr-4 tabular-nums">{c.statutory_deadline}</td>
                    <td className="pr-4 tabular-nums font-semibold">{c.days_remaining}d</td>
                    <td className="font-mono text-[var(--text-secondary)]">{c.cited_rule_id}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Data Model Dictionary */}
      <section className="card-surface p-5 sm:p-6">
        <h2 className="font-serif-display text-2xl mb-3">Data Model Dictionary</h2>
        <div className="divide-y divide-[var(--border-hairline)] text-xs">
          {DATA_DICTIONARY.map((d) => (
            <div key={d.entity} className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <span className="font-semibold text-sm">{d.entity}</span>
                <span className="ml-2 text-[var(--text-muted)]">({d.count})</span>
              </div>
              <span className="font-mono text-[var(--text-secondary)]">{d.fields}</span>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
