export type ThemeMode = "porcelain" | "olive" | "obsidian";
export type UserRole = "Attorney" | "Paralegal" | "Client" | "Admin";
export type LanguageCode = "en" | "bn" | "es" | "ar" | "uk";
export type RiskLevel = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
export type CaseStatus =
  | "Intake"
  | "OCR Review"
  | "Conflict Hold"
  | "Draft Ready"
  | "Attorney Approved"
  | "Filed";

export interface ClientProfile {
  id: string;
  full_name: string;
  origin_country: string;
  country_iso: string;
  primary_language: LanguageCode;
  language_label: string;
  dialect_note: string;
  entry_date: string; // YYYY-MM-DD
  visa_category: string;
  a_number_masked: string; // Synthetic e.g. A-***-***-412
  borough: string;
}

export interface ImmigrationCase {
  id: string;
  client_id: string;
  form_type: "I-589" | "I-765" | "I-485" | "N-400" | "H-1B";
  attorney_name: string;
  status: CaseStatus;
  statutory_deadline: string; // YYYY-MM-DD
  days_remaining: number;
  readiness_score: number; // 0-100
  risk_level: RiskLevel;
  cited_rule_id: string;
  ead_expiration_date?: string;
  rfe_received_date?: string;
  has_date_conflict?: boolean;
  conflict_detail?: string;
}

export interface EvidenceExhibit {
  id: string;
  case_id: string;
  title: string;
  document_type: "Passport" | "Form I-94" | "Birth Certificate" | "Police Clearance" | "Marriage Certificate" | "Employment Letter";
  source_language: string;
  translation_status: "Certified" | "Needs Review" | "Pending";
  ocr_confidence: number; // 0-100
  extracted_dates_json: {
    document_date?: string;
    entry_date_detected?: string;
    birth_date?: string;
    passport_stamp_date?: string;
    i94_admission_date?: string;
  };
  raw_excerpt: string;
  certified_translation: string;
  translator_certificate_signed: boolean;
  verified_by_attorney: boolean;
}

export interface DeadlineRecord {
  id: string;
  case_id: string;
  rule_id: string;
  title: string;
  due_date: string;
  days_remaining: number;
  severity: RiskLevel;
  acknowledged: boolean;
}

export interface FormDraft {
  id: string;
  case_id: string;
  form_code: "I-589" | "I-765" | "I-485" | "N-400" | "G-28";
  populated_fields_json: Record<string, { value: string; source: string; confidence: number; flag?: string }>;
  validation_errors_count: number;
  cited_rule_ids: string[];
  locked_by_attorney: boolean;
  updated_at: string;
}

export interface InterviewSession {
  id: string;
  client_id: string;
  officer_persona: "Asylum Officer (Strict)" | "Consular Officer" | "USCIS Adjudicator";
  prompt_question: string;
  user_answer: string;
  consistency_score: number;
  coaching_notes: string;
  cited_rule_id: string;
  timestamp: string;
}

export interface ClientMessage {
  id: string;
  case_id: string;
  language: LanguageCode;
  language_name: string;
  original_text: string;
  translated_text: string;
  sent_by_role: UserRole;
  approved_by_attorney: boolean;
  timestamp: string;
}

export interface KnowledgeRule {
  rule_id: string;
  statute_ref: string;
  title: string;
  rule_text: string;
  deadline_days: number;
  category: "Asylum" | "EAD" | "RFE" | "Translation" | "Eligibility" | "Procedure";
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actor_role: UserRole | "Agent A" | "Agent B" | "Agent C" | "Agent D";
  action: string;
  target_id: string;
  rule_id_cited: string;
  ai_confidence: number;
  hash_digest: string;
  rationale?: string;
}

export interface ApprovalQueueItem {
  id: string;
  case_id: string;
  client_name: string;
  type: "Date Conflict" | "Low OCR Confidence" | "Packet Lock" | "Deadline Waiver";
  summary: string;
  rule_id: string;
  ai_confidence: number;
  status: "Pending" | "Approved" | "Rejected";
  created_at: string;
}

export interface AdminPolicy {
  ai_confidence_threshold: number; // default 85
  pii_redaction_enabled: boolean;
  require_hitl_conflict_override: boolean;
  retention_days: number; // default 30
  rate_limit_rpm: number;
  client_consent_active: boolean;
}

export interface EvalCaseResult {
  id: string;
  test_name: string;
  category: string;
  expected: string;
  actual: string;
  cited_rule: string;
  passed: boolean;
}
