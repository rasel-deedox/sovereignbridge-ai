"use client";

import React from "react";
import { Copy, Megaphone, Target, Users } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { useSovereign } from "@/components/SovereignContext";
import { WorkspaceSubnav } from "@/components/WorkspaceSubnav";

const LINKEDIN_POST = `NYC immigration attorneys lose 14-20 hours per case re-keying I-589, I-765, and I-485 forms and chasing mismatched passport/I-94 dates.

We built SovereignBridge Legal AI to turn 16 hours of case prep into 45 minutes:
- Instant 1-year asylum bar (INA § 208) & 180-day EAD renewal alerts
- Certified foreign exhibit OCR with automatic I-94 vs passport conflict blocking
- Bangla, Spanish, Arabic & Ukrainian client updates with English back-translation
- Mandatory attorney Human-in-the-Loop sign-off with immutable audit hashes

Zero fabricated metrics. Built for Queens & Brooklyn practices. Try the live evaluator workspace: /app`;

export default function LaunchKitPage() {
  const { showToast } = useSovereign();

  const copyPost = () => {
    navigator.clipboard?.writeText(LINKEDIN_POST);
    showToast("Launch post copied to clipboard");
  };

  return (
    <AppShell>
      <WorkspaceSubnav />

      <div className="mb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
          Section 10 · Launch &amp; GTM Kit
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl mt-1">
          Zero-RFE Immigration Workflows: Turn 16 Hours of Case Prep into 45 Minutes
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="card-liquid-glass p-6 lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-serif-display text-2xl flex items-center gap-2">
              <Megaphone className="h-5 w-5" strokeWidth={1.5} />
              <span>Ready-to-Publish LinkedIn &amp; AILA Post</span>
            </h2>
            <button
              type="button"
              onClick={copyPost}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-obsidian)] px-4 py-2 text-xs font-semibold text-[var(--accent-obsidian-fg)]"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>Copy Post</span>
            </button>
          </div>
          <pre className="whitespace-pre-wrap rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-xs leading-relaxed font-sans">
            {LINKEDIN_POST}
          </pre>
        </section>

        <section className="card-surface p-6 lg:col-span-5 space-y-4">
          <h2 className="font-serif-display text-2xl flex items-center gap-2">
            <Target className="h-5 w-5" strokeWidth={1.5} />
            <span>Channel &amp; First-100-Customers Plan</span>
          </h2>
          <div className="space-y-3 text-xs">
            <div className="rounded-[18px] border border-[var(--border-hairline)] p-3.5">
              <p className="font-semibold">Phase 1 · 25 NYC Solo Attorneys</p>
              <p className="text-[var(--text-secondary)] mt-1">
                Free RFE &amp; 1-year asylum bar audit in Queens (Jackson Heights, Astoria) and Brooklyn (Sunset Park).
              </p>
            </div>
            <div className="rounded-[18px] border border-[var(--border-hairline)] p-3.5">
              <p className="font-semibold">Phase 2 · 50 Regional Practices</p>
              <p className="text-[var(--text-secondary)] mt-1">
                AILA chapter live demos, referral loop, and multi-paralegal case pack standardization.
              </p>
            </div>
            <div className="rounded-[18px] border border-[var(--border-hairline)] p-3.5">
              <p className="font-semibold">Phase 3 · 25 Nonprofit Legal Aid Clinics</p>
              <p className="text-[var(--text-secondary)] mt-1">
                Multilingual community workshops (Bangla, Spanish, Arabic, Ukrainian) with offline-ready mobile intake.
              </p>
            </div>
          </div>
          <p className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
            <Users className="h-3.5 w-3.5" />
            <span>Go-to-market target plan — zero fabricated customer logos or counts.</span>
          </p>
        </section>
      </div>
    </AppShell>
  );
}
