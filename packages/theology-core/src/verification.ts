import type { EvidenceKind, EvidenceReference } from "./index";

export type TheologySourceType =
  | "bible"
  | "primary_theological"
  | "historical_document"
  | "scholarly_book"
  | "scholarly_article"
  | "official_church"
  | "reference_work"
  | "web_resource";

export type VerificationStatus = "verified" | "needs_verification" | "unverified";

export interface TheologySourceRecord {
  id: string;
  type: TheologySourceType;
  title: string;
  authorOrEditor?: string;
  publisherOrIssuer?: string;
  publicationDate?: string;
  edition?: string;
  bibleVersion?: string;
  language?: "te" | "en" | "other";
  urlOrDoi?: string;
  location?: string;
  accessedAt?: string;
  contentHash?: string;
  verificationStatus: VerificationStatus;
  verificationNotes?: string;
}

export interface ClaimEvidenceLink {
  claimId: string;
  claimText: string;
  evidenceKind: EvidenceKind;
  sourceId: string;
  sourceLocation?: string;
  isDirectQuote: boolean;
  confidence: "high" | "medium" | "low";
  verificationStatus: VerificationStatus;
  counterEvidenceSourceIds?: string[];
}

export interface VerificationCheck {
  code:
    | "missing-source-title"
    | "missing-bible-version"
    | "missing-quote-location"
    | "missing-source-location"
    | "source-not-retrieved"
    | "claim-support-not-checked";
  severity: "warning" | "blocking";
  message: string;
}

export interface VerificationAssessment {
  status: VerificationStatus;
  checks: VerificationCheck[];
  canBePresentedAsVerifiedEvidence: boolean;
}

/**
 * Deterministic metadata checks only. This function does not fetch a source
 * or determine whether its content truly supports a claim.
 */
export function assessEvidenceMetadata(
  evidence: EvidenceReference,
  source?: TheologySourceRecord,
  link?: Pick<ClaimEvidenceLink, "isDirectQuote" | "sourceLocation" | "verificationStatus">
): VerificationAssessment {
  const checks: VerificationCheck[] = [];

  if (!evidence.label.trim()) {
    checks.push({
      code: "missing-source-title",
      severity: "blocking",
      message: "A source label/title is required."
    });
  }

  if (evidence.kind === "biblical_text" && !evidence.translationOrEdition) {
    checks.push({
      code: "missing-bible-version",
      severity: "blocking",
      message: "Identify the Bible translation/version used."
    });
  }

  if (link?.isDirectQuote && !link.sourceLocation && !evidence.reference) {
    checks.push({
      code: "missing-quote-location",
      severity: "blocking",
      message: "A direct quotation needs an exact verse, page, section, or other source location."
    });
  }

  if (source && !source.location && source.type !== "web_resource") {
    checks.push({
      code: "missing-source-location",
      severity: "warning",
      message: "Add the exact page, chapter, section, paragraph, or verse range when available."
    });
  }

  if (!source || source.verificationStatus === "unverified") {
    checks.push({
      code: "source-not-retrieved",
      severity: "blocking",
      message: "The source identity/content has not been sufficiently checked."
    });
  }

  if (link && link.verificationStatus !== "verified") {
    checks.push({
      code: "claim-support-not-checked",
      severity: "blocking",
      message: "The source passage has not been checked against this specific claim."
    });
  }

  const status: VerificationStatus =
    checks.some((check) => check.severity === "blocking")
      ? (source ? "needs_verification" : "unverified")
      : source?.verificationStatus === "verified" && link?.verificationStatus === "verified"
        ? "verified"
        : "needs_verification";

  return {
    status,
    checks,
    canBePresentedAsVerifiedEvidence: status === "verified" && checks.length === 0
  };
}

/** A retrieved URL is not, by itself, proof that a claim is supported. */
export function isClaimEvidenceVerified(
  source: TheologySourceRecord,
  link: ClaimEvidenceLink
): boolean {
  return source.verificationStatus === "verified"
    && link.verificationStatus === "verified"
    && source.id === link.sourceId
    && Boolean(link.sourceLocation || source.location);
}
