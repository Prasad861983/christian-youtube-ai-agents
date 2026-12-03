export type AppLanguage = "te" | "en" | "both";

export type ResearchDepth = "overview" | "standard" | "academic";

export type EvidenceKind =
  | "biblical_text"
  | "historical_source"
  | "theological_source"
  | "interpretation"
  | "exegetical_observation"
  | "theological_synthesis"
  | "tradition_specific_position"
  | "open_question"
  | "inference";

export interface ResearchRequest {
  question: string;
  language: AppLanguage;
  depth: ResearchDepth;
  doctrinalScope?: string;
  traditionPerspective?: string;
}

export interface EvidenceReference {
  kind: EvidenceKind;
  label: string;
  reference?: string;
  translationOrEdition?: string;
  note?: string;
  verificationStatus: "verified" | "needs_verification" | "unverified";
}

export interface TheologyResearchSection {
  heading: string;
  content: string;
  evidence: EvidenceReference[];
}

export interface TheologyResearchDraft {
  title: string;
  language: AppLanguage;
  question: string;
  sections: TheologyResearchSection[];
  openQuestions: string[];
  humanReviewRequired: true;
  status: "draft" | "in_review" | "approved";
}

export const PRODUCT_NAME = "Christian YouTube AI Agents";

export const LANGUAGE_LABELS: Record<AppLanguage, string> = {
  te: "తెలుగు",
  en: "English",
  both: "తెలుగు + English"
};

export const THEOLOGY_RESEARCH_SECTIONS = [
  "Definition and scope",
  "Biblical foundations",
  "Exegetical observations",
  "Historical development",
  "Major Christian perspectives",
  "Objections and responses",
  "Contemporary application",
  "Bibliography and further study"
] as const;

export * from "./verification";
