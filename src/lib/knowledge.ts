import { KnowledgeRule } from "./types";

export const KNOWLEDGE_RULES: KnowledgeRule[] = [
  {
    rule_id: "INA-208-1YR",
    statute_ref: "INA § 208(a)(2)(B)",
    title: "1-Year Asylum Filing Bar",
    rule_text:
      "An asylum applicant must file Form I-589 within 1 year (365 days) of their last arrival in the United States, calculated from the Form I-94 admission date. Cases with <= 60 days remaining auto-escalate to CRITICAL priority.",
    deadline_days: 365,
    category: "Asylum",
  },
  {
    rule_id: "CFR-274A-180D",
    statute_ref: "8 CFR § 274a.13",
    title: "EAD Renewal Window",
    rule_text:
      "Form I-765 Employment Authorization Document renewal eligibility opens 180 days prior to the current EAD expiration date. Early filing prevents work-authorization gaps.",
    deadline_days: 180,
    category: "EAD",
  },
  {
    rule_id: "USCIS-RFE-84D",
    statute_ref: "8 CFR § 103.2(b)(8)",
    title: "Standard USCIS RFE Response Clock",
    rule_text:
      "USCIS Request for Evidence (RFE) responses must be received within 84 calendar days (plus 3 days for mail where applicable). Escalate alerts at 30, 14, and 7 days remaining.",
    deadline_days: 84,
    category: "RFE",
  },
  {
    rule_id: "USCIS-RFE-33D",
    statute_ref: "8 CFR § 103.2(b)(8)(iv)",
    title: "Expedited / NOID 33-Day Response Window",
    rule_text:
      "Notice of Intent to Deny (NOID) or short-window RFEs allow 30 days plus 3 mail days (33 days total) for complete evidentiary rebuttal.",
    deadline_days: 33,
    category: "RFE",
  },
  {
    rule_id: "CFR-103-TRANS",
    statute_ref: "8 CFR § 103.2(b)(3)",
    title: "Certified English Translation Mandate",
    rule_text:
      "Any document containing foreign language submitted to USCIS must be accompanied by a full English language translation which the translator has certified as complete and accurate, and by the translator's certification of competence.",
    deadline_days: 0,
    category: "Translation",
  },
  {
    rule_id: "INA-208-EXCEP",
    statute_ref: "INA § 208(a)(2)(D)",
    title: "Changed or Extraordinary Circumstances Exception",
    rule_text:
      "Exceptions to the 1-year asylum filing bar require documented changed circumstances materially affecting eligibility or extraordinary circumstances directly related to failure to file within 1 year.",
    deadline_days: 180,
    category: "Asylum",
  },
  {
    rule_id: "CFR-208-CLOCK",
    statute_ref: "8 CFR § 208.7(a)(1)",
    title: "Asylum EAD 150/180-Day Clock",
    rule_text:
      "An asylum applicant may apply for an Employment Authorization Document on Form I-765 150 days after filing a complete Form I-589, and USCIS may grant EAD after 180 days excluding applicant-caused delays.",
    deadline_days: 150,
    category: "EAD",
  },
  {
    rule_id: "INA-245-AOS",
    statute_ref: "INA § 245(a)",
    title: "Adjustment of Status Inspection & Parole",
    rule_text:
      "Form I-485 adjustment of status requires verified inspection and admission or parole (Form I-94) and an immediately available immigrant visa.",
    deadline_days: 0,
    category: "Eligibility",
  },
  {
    rule_id: "INA-316-NATZ",
    statute_ref: "INA § 316(a)",
    title: "Naturalization Continuous Residence",
    rule_text:
      "Form N-400 applicants must demonstrate 5 years (or 3 years if married to a US citizen) of continuous residence and physical presence for at least half that period.",
    deadline_days: 90,
    category: "Eligibility",
  },
  {
    rule_id: "CFR-292-G28",
    statute_ref: "8 CFR § 292.4",
    title: "Attorney Representation Form G-28",
    rule_text:
      "Every attorney-represented USCIS filing requires a signed Form G-28 Notice of Entry of Appearance before packet lock.",
    deadline_days: 0,
    category: "Procedure",
  },
  {
    rule_id: "OCR-CONF-85",
    statute_ref: "SovereignBridge Policy § 4.2",
    title: "Minimum AI Extraction Confidence Gate",
    rule_text:
      "Any OCR extraction or translation with confidence below the configured threshold (default 85%) must halt auto-fill and route to side-by-side attorney verification.",
    deadline_days: 0,
    category: "Procedure",
  },
  {
    rule_id: "DOC-DATE-MATCH",
    statute_ref: "SovereignBridge Policy § 2.1",
    title: "I-94 & Passport Stamp Reconciliation",
    rule_text:
      "If OCR detects a discrepancy between the Form I-94 admission date and passport entry stamp, flag Critical Evidentiary Variance and block form finalization until attorney resolution.",
    deadline_days: 0,
    category: "Procedure",
  },
];

export function retrieveRuleById(ruleId: string): KnowledgeRule | undefined {
  return KNOWLEDGE_RULES.find((r) => r.rule_id === ruleId);
}

export function retrieveRulesForQuery(query: string): KnowledgeRule[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const matches = KNOWLEDGE_RULES.filter(
    (r) =>
      r.rule_id.toLowerCase().includes(q) ||
      r.statute_ref.toLowerCase().includes(q) ||
      r.title.toLowerCase().includes(q) ||
      r.rule_text.toLowerCase().includes(q) ||
      r.category.toLowerCase().includes(q)
  );
  return matches;
}
