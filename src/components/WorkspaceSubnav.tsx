"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const SUB_TABS = [
  { href: "/app", label: "Case & Deadlines" },
  { href: "/app/evidence", label: "OCR Evidence" },
  { href: "/app/forms", label: "USCIS Forms" },
  { href: "/app/interview", label: "Interview Prep" },
  { href: "/app/communications", label: "Client Comms" },
  { href: "/app/launch", label: "Launch Kit" },
];

export function WorkspaceSubnav() {
  const pathname = usePathname();
  return (
    <div className="mb-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
      {SUB_TABS.map((tab) => {
        const active = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-colors border ${
              active
                ? "bg-[var(--accent-obsidian)] text-[var(--accent-obsidian-fg)] border-transparent"
                : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-hairline)] hover:border-[var(--border-strong)]"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
