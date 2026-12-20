export type Lang = 'en' | 'hi' | 'mr';
export type LocalizedText = Record<Lang, string>;
export type LocalizedList = Record<Lang, string[]>;

export interface UserAccount {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'ADMIN';
  preferredLanguage: Lang;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserProfileData {
  id?: string;
  userId?: string;
  fullName?: string | null;
  dateOfBirth?: string | null;
  age?: number | null;
  gender?: string | null;
  state?: string | null;
  district?: string | null;
  annualIncome?: number | null;
  occupation?: string | null;
  educationLevel?: string | null;
  socialCategory?: string | null;
  disabilityStatus: string;
  disabilityPercentage?: number | null;
  maritalStatus?: string | null;
  updatedAt?: string;
}

export interface SchemeDocument {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  whereToObtain: LocalizedText;
  isMandatory: boolean;
}

export interface SchemeRules {
  minAge?: number | null;
  maxAge?: number | null;
  maxAnnualIncome?: number | null;
  allowedOccupations?: string[];
  preferredGender?: string[];
  requiresDisability?: boolean;
  minDisabilityPercentage?: number | null;
  eligibleStates?: string[];
  requiredSocialCategories?: string[];
  allowedMaritalStatuses?: string[];
  additionalConditions?: LocalizedList;
}

export interface SchemeRecord {
  id: string;
  code: string;
  slug: string;
  category: string;
  level: 'CENTRAL' | 'STATE';
  stateName?: string | null;
  beneficiaryTypes: string[];
  title: LocalizedText;
  shortDescription: LocalizedText;
  detailedDescription: LocalizedText;
  benefitSummary: LocalizedText;
  administeringAuthority: LocalizedText;
  ruleSummary: LocalizedText;
  requiredDocuments: SchemeDocument[];
  applicationProcedure: LocalizedList;
  importantConditions: LocalizedList;
  officialSourceName: string;
  officialSourceUrl: string;
  officialApplyUrl: string;
  contactInfo?: { helpline?: string; email?: string; note?: string };
  lastVerifiedAt: string;
  verificationStatus: 'verified_source' | 'admin_draft' | 'sample_unverified';
  isPublished: boolean;
  rules: SchemeRules;
}

export type EligibilityStatus =
  | 'likely_eligible'
  | 'additional_verification_required'
  | 'likely_not_eligible';

export interface RuleCheckItem {
  key: string;
  criterion: LocalizedText;
  outcome: 'pass' | 'fail' | 'unknown' | 'info';
  reason: LocalizedText;
}

export interface EligibilityResultItem {
  scheme: SchemeRecord;
  status: EligibilityStatus;
  satisfiedCount: number;
  totalEvaluatedCount: number;
  failedCount: number;
  unknownCount: number;
  checks: RuleCheckItem[];
  missingFields: string[];
  requiredDocuments: SchemeDocument[];
}

export interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  language: Lang;
  providerMode?: 'rule_based' | 'openai' | 'gemini';
  suggestedSchemes?: Array<{
    id: string;
    slug: string;
    code: string;
    title: LocalizedText;
    verificationStatus: string;
    officialApplyUrl: string;
  }>;
  createdAt: string;
}

export interface ScamAnalysisResult {
  verdict: 'likely_scam' | 'suspicious' | 'low_risk';
  riskScore: number;
  hasOfficialGovDomain: boolean;
  detectedUrls: string[];
  findings: Array<{ id: string; severity: 'high' | 'medium'; message: string }>;
  summary: string;
  disclaimer: string;
}
