"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";

const FEATURE_CLAIMS = [
  {
    id: "F1",
    title: "Multilingual Case & Deadline Dashboard",
    where: "/app",
    doText: 'Select sample case "Amira Al-Mansoor (I-589)" and click "Run Deadline Audit"',
    seeText: "Remaining days to 1-year asylum bar, risk badge, and cited rule ID INA-208-1YR.",
    status: "Built",
  },
  {
    id: "F2",
    title: "Passport & I-94 OCR Evidence Organizer",
    where: "/app/evidence",
    doText: 'Click "Analyze Sample Foreign Exhibit" on a non-English birth certificate',
    seeText: "Extracted fields, confidence score, certified English translation preview, and mismatch check.",
    status: "Built",
  },
  {
    id: "F3",
    title: "USCIS Form Auto-Generator (I-589 / I-765 / I-485)",
    where: "/app/forms",
    doText: 'Choose Form I-765 for a seeded client and click "Generate Draft Packet"',
    seeText: "Populated form fields mapped from case context with zero manual re-entry.",
    status: "Built",
  },
  {
    id: "F4",
    title: "AI Consular & Asylum Interview Prep",
    where: "/app/interview",
    doText: 'Select "Asylum Officer (Strict)" persona, enter a sample response, and click "Evaluate Answer"',
    seeText: "Consistency score, statutory follow-up question, and coaching feedback.",
    status: "Built",
  },
  {
    id: "F5",
    title: "Multilingual Client Communication Hub",
    where: "/app/communications",
    doText: 'Choose target language (Bangla or Spanish) and click "Draft Client Update"',
    seeText: "Plain-language status update paired with English back-translation for attorney review.",
    status: "Built",
  },
  {
    id: "F6",
    title: "Guided Client & Attorney Demo Journeys",
    where: "/demo-user",
    doText: 'Click "Start Guided Tour" and complete Step 1-3',
    seeText: "Interactive client onboarding from document upload to interview prep with zero login wall.",
    status: "Built",
  },
  {
    id: "F7",
    title: "Attorney Human-in-the-Loop Approval Queue",
    where: "/demo-admin",
    doText: 'Review a flagged date-mismatch item and click "Approve with Rationale"',
    seeText: "Queue count decrement, case status update, and cryptographic entry written to /audit.",
    status: "Built",
  },
  {
    id: "F8",
    title: "Working Admin & Policy Controls",
    where: "/admin",
    doText: "Adjust AI confidence threshold slider (e.g., 85% -> 90%) and toggle PII redaction",
    seeText: "Saved policy confirmation toast and live audit entry.",
    status: "Built",
  },
  {
    id: "F9",
    title: "Live Data Explorer & CSV/JSON Export",
    where: "/data",
    doText: 'Filter Cases table by status and click "Export JSON" or "Export CSV"',
    seeText: "Filtered synthetic records and immediate file download.",
    status: "Built",
  },
  {
    id: "F10",
    title: "Security PII Redaction & AI Accuracy Eval",
    where: "/security",
    doText: 'Test PII masking on /security with synthetic A-Number/SSN text, then click "Run AI Accuracy Eval" on /audit',
    seeText: "Masked tokens ([REDACTED-A-NUM]) on /security and 10-case benchmark pass/fail table on /audit.",
    status: "Built",
    secondaryWhere: "/audit",
  },
];

export default function FeaturesPage() {
  return (
    <AppShell>
      <div className="mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
          Section 3 · Verifiable Feature Claims
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl mt-1">
          F1–F10 Verification Directory
        </h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)] max-w-2xl">
          Every claim below is wired to live client-side state, synthetic NYC immigration records, and an immutable audit log. Click any route to test end-to-end.
        </p>
      </div>

      <div className="space-y-3">
        {FEATURE_CLAIMS.map((f) => (
          <div
            key={f.id}
            className="card-surface p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="space-y-1.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs font-bold">{f.id}</span>
                <h2 className="font-serif-display text-2xl">{f.title}</h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#D9F93D] px-2.5 py-0.5 text-[11px] font-semibold text-[#111111]">
                  <CheckCircle2 className="h-3 w-3" />
                  <span>{f.status}</span>
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                <strong>Where:</strong>{" "}
                <span className="font-mono">{f.where}</span>
                {f.secondaryWhere ? (
                  <>
                    {" "}
                    and <span className="font-mono">{f.secondaryWhere}</span>
                  </>
                ) : null}{" "}
                · <strong>Do:</strong> {f.doText}
              </p>
              <p className="text-xs text-[var(--text-primary)]">
                <strong>See:</strong> {f.seeText}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Link
                href={f.where}
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--accent-obsidian)] px-4 text-xs font-semibold text-[var(--accent-obsidian-fg)]"
              >
                <span>Open {f.where}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              {f.secondaryWhere && (
                <Link
                  href={f.secondaryWhere}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[var(--border-hairline)] px-4 text-xs font-medium"
                >
                  <span>{f.secondaryWhere}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
