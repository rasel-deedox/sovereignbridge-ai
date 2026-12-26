"use client";

import React, { useState } from "react";
import { CheckCircle2, Play, Search, XCircle } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useSovereign } from "@/components/SovereignContext";
import { runTenCaseAccuracyEval } from "@/lib/agents";
import { EvalCaseResult } from "@/lib/types";

export default function AuditAndEvalPage() {
  const { auditLogs, policy, appendAuditLog, showToast } = useSovereign();
  const [search, setSearch] = useState("");
  const [evalResults, setEvalResults] = useState<EvalCaseResult[] | null>(null);

  const handleRunEval = () => {
    const results = runTenCaseAccuracyEval(policy.ai_confidence_threshold);
    setEvalResults(results);
    const passedCount = results.filter((r) => r.passed).length;
    appendAuditLog({
      actor_role: "Agent D",
      action: `Executed 10-Case AI Accuracy Eval (${passedCount}/${results.length} passed)`,
      target_id: "EVAL-BENCHMARK-10",
      rule_id_cited: "INA-208-1YR",
      ai_confidence: Math.round((passedCount / results.length) * 100),
    });
    showToast(`AI Accuracy Eval complete: ${passedCount}/${results.length} passed`);
  };

  const filteredLogs = auditLogs.filter((log) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      log.action.toLowerCase().includes(q) ||
      log.actor_role.toLowerCase().includes(q) ||
      log.rule_id_cited.toLowerCase().includes(q) ||
      log.target_id.toLowerCase().includes(q)
    );
  });

  return (
    <AppShell>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Obsidian Crimson Vault · Cryptographic Audit &amp; Benchmark
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl mt-1">
            Immutable Audit Log &amp; AI Eval
          </h1>
        </div>

        <button
          type="button"
          onClick={handleRunEval}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-[#D9F93D] px-5 text-xs font-semibold text-[#111111]"
        >
          <Play className="h-4 w-4" strokeWidth={1.5} />
          <span>Run AI Accuracy Eval</span>
        </button>
      </div>

      {/* 10-Case AI Accuracy Eval Table */}
      {evalResults && (
        <section className="card-liquid-glass p-6 mb-6 animate-fade-rise">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="font-serif-display text-2xl">
              10-Case Legal AI Accuracy Benchmark
            </h2>
            <span className="rounded-full bg-[#D9F93D] px-3 py-1 text-xs font-bold text-[#111111] tabular-nums">
              {evalResults.filter((r) => r.passed).length} / {evalResults.length} Passed
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[var(--border-hairline)] text-[var(--text-muted)]">
                <tr>
                  <th className="py-2.5 pr-4">ID</th>
                  <th className="py-2.5 pr-4">Test Case</th>
                  <th className="py-2.5 pr-4">Expected</th>
                  <th className="py-2.5 pr-4">Actual</th>
                  <th className="py-2.5 pr-4">Rule</th>
                  <th className="py-2.5">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {evalResults.map((r) => (
                  <tr key={r.id} className="h-11">
                    <td className="pr-4 font-mono">{r.id}</td>
                    <td className="pr-4 font-medium">{r.test_name}</td>
                    <td className="pr-4 text-[var(--text-secondary)]">{r.expected}</td>
                    <td className="pr-4">{r.actual}</td>
                    <td className="pr-4 font-mono">{r.cited_rule}</td>
                    <td>
                      {r.passed ? (
                        <span className="inline-flex items-center gap-1 text-[#1F9D6B] font-semibold">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>PASS</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[#EF4444] font-semibold">
                          <XCircle className="h-3.5 w-3.5" />
                          <span>FAIL</span>
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Chronological Audit Stream */}
      <section className="card-surface p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-4">
          <h2 className="font-serif-display text-2xl">
            Chronological Audit Stream ({filteredLogs.length})
          </h2>
          <div className="relative max-w-xs w-full">
            <Search className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              placeholder="Filter actor, rule, or action..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-10 w-full rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] pl-10 pr-4 text-xs"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[var(--border-hairline)] text-[var(--text-muted)]">
              <tr>
                <th className="py-2.5 pr-4">Timestamp</th>
                <th className="py-2.5 pr-4">Actor</th>
                <th className="py-2.5 pr-4">Action</th>
                <th className="py-2.5 pr-4">Target</th>
                <th className="py-2.5 pr-4">Rule</th>
                <th className="py-2.5 pr-4">Conf.</th>
                <th className="py-2.5">Hash Digest</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="h-12">
                  <td className="pr-4 font-mono tabular-nums text-[var(--text-muted)] whitespace-nowrap">
                    {log.timestamp.slice(0, 19).replace("T", " ")}
                  </td>
                  <td className="pr-4 font-semibold whitespace-nowrap">{log.actor_role}</td>
                  <td className="pr-4">{log.action}</td>
                  <td className="pr-4 font-mono">{log.target_id}</td>
                  <td className="pr-4 font-mono text-[#D9F93D]">{log.rule_id_cited}</td>
                  <td className="pr-4 tabular-nums">{log.ai_confidence}%</td>
                  <td className="font-mono text-[var(--text-muted)]">{log.hash_digest}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  );
}
