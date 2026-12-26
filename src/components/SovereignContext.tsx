"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { computeHashDigest } from "@/lib/agents";
import {
  SEED_APPROVAL_QUEUE,
  SEED_AUDIT_LOGS,
  SEED_CASES,
  SEED_CLIENTS,
  SEED_EXHIBITS,
  SEED_INTERVIEWS,
  SEED_MESSAGES,
  SEED_POLICY,
} from "@/lib/seed-data";
import {
  AdminPolicy,
  ApprovalQueueItem,
  AuditLog,
  ClientMessage,
  ClientProfile,
  EvidenceExhibit,
  ImmigrationCase,
  InterviewSession,
  LanguageCode,
  ThemeMode,
  UserRole,
} from "@/lib/types";

interface SovereignContextValue {
  theme: ThemeMode;
  setTheme: (t: ThemeMode) => void;
  role: UserRole;
  setRole: (r: UserRole) => void;
  language: LanguageCode;
  setLanguage: (l: LanguageCode) => void;
  selectedCaseId: string;
  setSelectedCaseId: (id: string) => void;
  clients: ClientProfile[];
  cases: ImmigrationCase[];
  exhibits: EvidenceExhibit[];
  interviews: InterviewSession[];
  messages: ClientMessage[];
  auditLogs: AuditLog[];
  approvalQueue: ApprovalQueueItem[];
  policy: AdminPolicy;
  scratchpadNote: string;
  setScratchpadNote: (note: string) => void;
  clientMemoryActive: boolean;
  forgetClientMemory: () => void;
  appendAuditLog: (entry: Omit<AuditLog, "id" | "timestamp" | "hash_digest">) => void;
  updateCase: (caseId: string, patch: Partial<ImmigrationCase>) => void;
  updateExhibit: (exhibitId: string, patch: Partial<EvidenceExhibit>) => void;
  addMessage: (msg: ClientMessage) => void;
  addInterview: (session: InterviewSession) => void;
  approveQueueItem: (itemId: string, rationale: string) => void;
  updatePolicy: (patch: Partial<AdminPolicy>) => void;
  deleteSyntheticData: () => void;
  resetSyntheticData: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const SovereignContext = createContext<SovereignContextValue | null>(null);

const STORAGE_KEY = "sovereignbridge_state_v1";

export function SovereignProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>("porcelain");
  const [role, setRole] = useState<UserRole>("Attorney");
  const [language, setLanguage] = useState<LanguageCode>("en");
  const [selectedCaseId, setSelectedCaseId] = useState<string>("CASE-2026-101");
  const [clients, setClients] = useState<ClientProfile[]>(SEED_CLIENTS);
  const [cases, setCases] = useState<ImmigrationCase[]>(SEED_CASES);
  const [exhibits, setExhibits] = useState<EvidenceExhibit[]>(SEED_EXHIBITS);
  const [interviews, setInterviews] = useState<InterviewSession[]>(SEED_INTERVIEWS);
  const [messages, setMessages] = useState<ClientMessage[]>(SEED_MESSAGES);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(SEED_AUDIT_LOGS);
  const [approvalQueue, setApprovalQueue] = useState<ApprovalQueueItem[]>(SEED_APPROVAL_QUEUE);
  const [policy, setPolicy] = useState<AdminPolicy>(SEED_POLICY);
  const [scratchpadNote, setScratchpadNote] = useState<string>(
    "Session scratchpad: Verify Amira Al-Mansoor (I-589) JFK I-94 vs passport stamp variance before filing."
  );
  const [clientMemoryActive, setClientMemoryActive] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.theme) setTheme(parsed.theme);
        if (parsed.role) setRole(parsed.role);
        if (parsed.language) setLanguage(parsed.language);
        if (parsed.policy) setPolicy(parsed.policy);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ theme, role, language, policy }));
    } catch {
      // ignore
    }
  }, [theme, role, language, policy]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((cur) => (cur === msg ? null : cur));
    }, 3600);
  };

  const appendAuditLog = (entry: Omit<AuditLog, "id" | "timestamp" | "hash_digest">) => {
    const timestamp = new Date().toISOString();
    const id = `AUD-${Math.floor(1040 + Math.random() * 8900)}`;
    const hash_digest = computeHashDigest(`${id}|${timestamp}|${entry.actor_role}|${entry.action}|${entry.target_id}`);
    setAuditLogs((prev) => [{ id, timestamp, hash_digest, ...entry }, ...prev]);
  };

  const updateCase = (caseId: string, patch: Partial<ImmigrationCase>) => {
    setCases((prev) => prev.map((c) => (c.id === caseId ? { ...c, ...patch } : c)));
  };

  const updateExhibit = (exhibitId: string, patch: Partial<EvidenceExhibit>) => {
    setExhibits((prev) => prev.map((e) => (e.id === exhibitId ? { ...e, ...patch } : e)));
  };

  const addMessage = (msg: ClientMessage) => {
    setMessages((prev) => [msg, ...prev]);
  };

  const addInterview = (session: InterviewSession) => {
    setInterviews((prev) => [session, ...prev]);
  };

  const approveQueueItem = (itemId: string, rationale: string) => {
    const target = approvalQueue.find((q) => q.id === itemId);
    if (!target) return;
    setApprovalQueue((prev) =>
      prev.map((q) => (q.id === itemId ? { ...q, status: "Approved" } : q))
    );
    updateCase(target.case_id, {
      status: "Attorney Approved",
      has_date_conflict: false,
      readiness_score: 95,
    });
    appendAuditLog({
      actor_role: "Attorney",
      action: `HITL Approved (${target.type}): ${rationale}`,
      target_id: target.case_id,
      rule_id_cited: target.rule_id,
      ai_confidence: 100,
      rationale,
    });
    showToast(`Approved ${target.case_id} and logged cryptographic entry to /audit`);
  };

  const updatePolicy = (patch: Partial<AdminPolicy>) => {
    setPolicy((prev) => ({ ...prev, ...patch }));
    appendAuditLog({
      actor_role: "Admin",
      action: `Updated Policy Controls (${Object.keys(patch).join(", ")})`,
      target_id: "POLICY-GLOBAL",
      rule_id_cited: "OCR-CONF-85",
      ai_confidence: 100,
    });
    showToast("Policy saved & logged to /audit");
  };

  const forgetClientMemory = () => {
    setScratchpadNote("");
    setClientMemoryActive(false);
    appendAuditLog({
      actor_role: role,
      action: "Cleared Long-Term Client Memory & Session Scratchpad",
      target_id: selectedCaseId,
      rule_id_cited: "OCR-CONF-85",
      ai_confidence: 100,
    });
    showToast("Client memory & scratchpad cleared");
  };

  const deleteSyntheticData = () => {
    setClients([]);
    setCases([]);
    setExhibits([]);
    setInterviews([]);
    setMessages([]);
    setApprovalQueue([]);
    appendAuditLog({
      actor_role: "Admin",
      action: "Executed Synthetic Case Data Deletion (30-Day Retention Purge)",
      target_id: "WORKSPACE-ALL",
      rule_id_cited: "OCR-CONF-85",
      ai_confidence: 100,
    });
    showToast("Synthetic case data purged. Click Restore Seed Data to reload.");
  };

  const resetSyntheticData = () => {
    setClients(SEED_CLIENTS);
    setCases(SEED_CASES);
    setExhibits(SEED_EXHIBITS);
    setInterviews(SEED_INTERVIEWS);
    setMessages(SEED_MESSAGES);
    setApprovalQueue(SEED_APPROVAL_QUEUE);
    setPolicy(SEED_POLICY);
    setClientMemoryActive(true);
    setSelectedCaseId("CASE-2026-101");
    showToast("Synthetic dataset restored (12 clients, 12 cases, 18 exhibits)");
  };

  return (
    <SovereignContext.Provider
      value={{
        theme,
        setTheme,
        role,
        setRole,
        language,
        setLanguage,
        selectedCaseId,
        setSelectedCaseId,
        clients,
        cases,
        exhibits,
        interviews,
        messages,
        auditLogs,
        approvalQueue,
        policy,
        scratchpadNote,
        setScratchpadNote,
        clientMemoryActive,
        forgetClientMemory,
        appendAuditLog,
        updateCase,
        updateExhibit,
        addMessage,
        addInterview,
        approveQueueItem,
        updatePolicy,
        deleteSyntheticData,
        resetSyntheticData,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </SovereignContext.Provider>
  );
}

export function useSovereign() {
  const ctx = useContext(SovereignContext);
  if (!ctx) throw new Error("useSovereign must be used within SovereignProvider");
  return ctx;
}
