"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useSovereign } from "@/components/SovereignContext";

export default function DemoAdminPage() {
  const { approvalQueue, approveQueueItem } = useSovereign();
  const [rationales, setRationales] = useState<Record<string, string>>({});

  const pendingItems = approvalQueue.filter((q) => q.status === "Pending");

  return (
    <AppShell>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Pre-Authenticated Immigration Attorney Command Center
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl mt-1">
            Human-in-the-Loop Approval Queue
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold tabular-nums">
            Pending Queue: {pendingItems.length}
          </div>
          <Link
            href="/audit"
            className="rounded-full bg-[var(--accent-obsidian)] px-4 py-2 text-xs font-semibold text-[var(--accent-obsidian-fg)]"
          >
            View /audit Log
          </Link>
        </div>
      </div>

      <div className="space-y-4">
        {approvalQueue.map((item) => {
          const isPending = item.status === "Pending";
          const rationaleVal =
            rationales[item.id] ??
            "Verified CBP I-94 electronic admission date controls over smudged ink stamp; cleared for I-589 filing.";

          return (
            <div
              key={item.id}
              className="card-surface p-5 sm:p-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
            >
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      isPending ? "bg-[#EF4444]" : "bg-[#1F9D6B]"
                    }`}
                  />
                  <span className="font-mono text-xs font-semibold">
                    {item.id} · {item.case_id}
                  </span>
                  <span className="text-xs text-[var(--text-muted)]">
                    {item.type} · Rule {item.rule_id} · {item.ai_confidence}% AI confidence
                  </span>
                </div>
                <h2 className="font-serif-display text-2xl">{item.client_name}</h2>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {item.summary}
                </p>

                {isPending && (
                  <input
                    type="text"
                    value={rationaleVal}
                    onChange={(e) =>
                      setRationales((prev) => ({ ...prev, [item.id]: e.target.value }))
                    }
                    aria-label={`Attorney rationale for ${item.id}`}
                    className="mt-2 w-full rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] px-4 py-2 text-xs"
                  />
                )}
              </div>

              <div className="shrink-0">
                {isPending ? (
                  <button
                    type="button"
                    onClick={() => approveQueueItem(item.id, rationaleVal)}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent-obsidian)] px-5 text-xs font-semibold text-[var(--accent-obsidian-fg)]"
                  >
                    <ShieldAlert className="h-4 w-4" strokeWidth={1.5} />
                    <span>Approve with Rationale</span>
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9F93D] px-4 py-2 text-xs font-semibold text-[#111111]">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Approved &amp; Logged</span>
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </AppShell>
  );
}
