"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlertTriangle,
  CheckCircle2,
  Globe,
  Moon,
  Palette,
  PhoneCall,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { useSovereign } from "./SovereignContext";
import { LanguageCode, ThemeMode, UserRole } from "@/lib/types";

const EVALUATOR_ROUTES = [
  { href: "/app", label: "/app" },
  { href: "/demo-user", label: "/demo-user" },
  { href: "/demo-admin", label: "/demo-admin" },
  { href: "/admin", label: "/admin" },
  { href: "/data", label: "/data" },
  { href: "/security", label: "/security" },
  { href: "/architecture", label: "/architecture" },
  { href: "/presentation", label: "/presentation" },
  { href: "/pitchdeck", label: "/pitchdeck" },
  { href: "/audit", label: "/audit" },
];

const LANG_OPTIONS: { code: LanguageCode; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "bn", label: "বাংলা" },
  { code: "es", label: "ES" },
  { code: "ar", label: "AR" },
  { code: "uk", label: "UK" },
];

const ROLE_OPTIONS: UserRole[] = ["Attorney", "Paralegal", "Client", "Admin"];

export function AppShell({
  children,
  defaultTheme,
}: {
  children: React.ReactNode;
  defaultTheme?: ThemeMode;
}) {
  const pathname = usePathname();
  const { theme, setTheme, role, setRole, language, setLanguage, toastMessage } =
    useSovereign();
  const [sosOpen, setSosOpen] = useState(false);

  const isVaultRoute = pathname === "/security" || pathname === "/audit";
  const effectiveTheme: ThemeMode = defaultTheme
    ? defaultTheme
    : isVaultRoute && theme === "porcelain"
    ? "obsidian"
    : theme;

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", effectiveTheme);
  }, [effectiveTheme]);

  const canvasClass =
    effectiveTheme === "obsidian"
      ? "canvas-obsidian"
      : effectiveTheme === "olive"
      ? "canvas-olive"
      : "canvas-porcelain";

  return (
    <div
      data-theme={effectiveTheme}
      className={`min-h-screen ${canvasClass} text-[var(--text-primary)] transition-colors duration-200`}
    >
      {/* Slim Top Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-hairline)] backdrop-blur-xl bg-[var(--bg-surface)]/80">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/app"
              className="flex items-center gap-2.5 shrink-0 group"
              aria-label="SovereignBridge Legal AI Home"
            >
              {/* Custom globe-and-route SVG mark */}
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent-obsidian)] text-[var(--accent-obsidian-fg)]">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3.6 9h16.8" />
                  <path d="M3.6 15h16.8" />
                  <path d="M12 3a13 13 0 0 0 0 18" />
                  <path d="M12 3a13 13 0 0 1 0 18" />
                </svg>
              </span>
              <div className="leading-tight">
                <span className="font-serif-display text-xl tracking-tight block">
                  SovereignBridge
                </span>
                <span className="text-[11px] text-[var(--text-muted)] block">
                  Legal AI · NYC Immigration
                </span>
              </div>
            </Link>

            <Link
              href="/features"
              className={`hidden md:inline-flex items-center rounded-full px-3 py-1 text-xs font-medium border transition-colors ${
                pathname === "/features"
                  ? "bg-[var(--accent-obsidian)] text-[var(--accent-obsidian-fg)] border-transparent"
                  : "border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
              }`}
            >
              F1–F10 Claims
            </Link>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {/* Role Switcher */}
            <label className="sr-only" htmlFor="role-select">
              Role
            </label>
            <select
              id="role-select"
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="h-9 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 text-xs font-medium text-[var(--text-primary)]"
            >
              {ROLE_OPTIONS.map((r) => (
                <option key={r} value={r}>
                  Role: {r}
                </option>
              ))}
            </select>

            {/* Language Selector */}
            <div className="hidden sm:flex items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-0.5">
              {LANG_OPTIONS.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLanguage(l.code)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    language === l.code
                      ? "bg-[var(--accent-obsidian)] text-[var(--accent-obsidian-fg)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            {/* Theme Switcher */}
            <div className="flex items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-0.5">
              <button
                type="button"
                onClick={() => setTheme("porcelain")}
                title="Porcelain Liquid Glass"
                aria-label="Porcelain Theme"
                className={`rounded-full p-1.5 transition-colors ${
                  effectiveTheme === "porcelain"
                    ? "bg-[#111111] text-white"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                <Sun className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => setTheme("olive")}
                title="Tactile Olive-Terracotta"
                aria-label="Olive Theme"
                className={`rounded-full p-1.5 transition-colors ${
                  effectiveTheme === "olive"
                    ? "bg-[#D9F93D] text-[#111111]"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                <Palette className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => setTheme("obsidian")}
                title="Obsidian Crimson Vault"
                aria-label="Obsidian Theme"
                className={`rounded-full p-1.5 transition-colors ${
                  effectiveTheme === "obsidian"
                    ? "bg-[#F5F4F0] text-[#0A0A0B]"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                <Moon className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>

            {/* SOS Emergency Drawer Trigger */}
            <button
              type="button"
              onClick={() => setSosOpen(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#EF4444]/40 bg-[#EF4444]/10 px-3 text-xs font-semibold text-[#EF4444] hover:bg-[#EF4444]/15 shrink-0"
            >
              <AlertTriangle className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>SOS</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-[1280px] px-4 pt-6 pb-28 sm:px-6 sm:pt-8">
        {children}
      </main>

      {/* Persistent Evaluator Hub Bar */}
      <nav
        aria-label="Evaluator & Workspace Switcher"
        className="fixed bottom-3 left-1/2 z-40 w-[calc(100%-24px)] max-w-[1060px] -translate-x-1/2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 px-2.5 py-2 backdrop-blur-xl shadow-[0_12px_40px_rgba(17,17,17,0.14)]"
      >
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          <Link
            href="/features"
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
              pathname === "/features"
                ? "bg-[var(--accent-lime)] text-[#111111] font-semibold"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            /features
          </Link>
          <span className="h-4 w-px bg-[var(--border-hairline)] shrink-0" />
          {EVALUATOR_ROUTES.map((r) => {
            const active =
              r.href === "/app"
                ? pathname === "/app" || pathname.startsWith("/app/")
                : pathname === r.href;
            return (
              <Link
                key={r.href}
                href={r.href}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-[var(--accent-obsidian)] text-[var(--accent-obsidian-fg)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {r.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed top-16 right-4 z-50 flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--accent-obsidian)] px-4 py-2.5 text-xs font-medium text-[var(--accent-obsidian-fg)] shadow-lg animate-fade-rise"
        >
          <CheckCircle2 className="h-4 w-4 text-[#D9F93D]" strokeWidth={1.5} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* SOS Emergency Legal Defense Drawer */}
      {sosOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-sm p-0 sm:p-4">
          <div className="w-full max-w-lg rounded-t-[28px] sm:rounded-[28px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 text-[var(--text-primary)] shadow-2xl animate-fade-rise">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#EF4444]">
                  Emergency Immigration Triage
                </p>
                <h2 className="font-serif-display text-2xl mt-1">
                  Urgent Filing & Enforcement Protocol
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSosOpen(false)}
                aria-label="Close SOS Drawer"
                className="rounded-full p-2 border border-[var(--border-hairline)] hover:bg-[var(--bg-surface-muted)]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm text-[var(--text-secondary)]">
              <div className="rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] p-4">
                <p className="font-semibold text-[var(--text-primary)]">
                  1. 1-Year Asylum Bar Emergency (INA § 208(a)(2)(B))
                </p>
                <p className="mt-1">
                  If &le; 7 days remain before the 365-day anniversary, file skeletal Form I-589 immediately to preserve the statutory filing date and supplement exhibits later.
                </p>
              </div>
              <div className="rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface-muted)] p-4">
                <p className="font-semibold text-[var(--text-primary)]">
                  2. NYC Legal Aid & EOIR Court Hotline (Synthetic Demo Directory)
                </p>
                <p className="mt-1 flex items-center gap-2">
                  <PhoneCall className="h-4 w-4 text-[#1F9D6B]" strokeWidth={1.5} />
                  <span className="tabular-nums">Queens/Brooklyn Duty Attorney: (718) 555-0194</span>
                </p>
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                Notice: SovereignBridge is a workflow copilot for legal teams, not licensed legal counsel.
              </p>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <Link
                href="/demo-admin"
                onClick={() => setSosOpen(false)}
                className="rounded-full bg-[var(--accent-obsidian)] px-4 py-2 text-xs font-medium text-[var(--accent-obsidian-fg)]"
              >
                Open Attorney Queue
              </Link>
              <button
                type="button"
                onClick={() => setSosOpen(false)}
                className="rounded-full border border-[var(--border-hairline)] px-4 py-2 text-xs font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
