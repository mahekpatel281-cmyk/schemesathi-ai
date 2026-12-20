export type LanguageCode = 'en' | 'hi' | 'mr';

export type FontScale = 'normal' | 'large' | 'xlarge';

export type OccupationType =
  | ''
  | 'student'
  | 'farmer'
  | 'daily_wage'
  | 'salaried'
  | 'self_employed'
  | 'unemployed'
  | 'homemaker'
  | 'senior_retired';

export type GenderOption = '' | 'prefer_not_to_say' | 'female' | 'male' | 'other';

export type DisabilityStatus =
  | 'none'
  | 'locomotor'
  | 'visual'
  | 'hearing'
  | 'intellectual'
  | 'multiple';

export interface CitizenProfile {
  id?: string;
  userId?: string;
  fullName?: string;
  age: number | null;
  annualIncome: number | null;
  occupation: OccupationType;
  gender: GenderOption;
  state: string;
  district: string;
  disabilityStatus: DisabilityStatus;
  disabilityPercentage?: number | null;
  preferredLanguage?: LanguageCode;
  updatedAt?: string;
}

export type LocalizedText = Record<LanguageCode, string>;
export type LocalizedList = Record<LanguageCode, string[]>;

export type SchemeCategory =
  | 'education'
  | 'women_empowerment'
  | 'agriculture'
  | 'employment'
  | 'disability_support'
  | 'senior_welfare'
  | 'healthcare'
  | 'financial_assistance'
  | 'housing';

export type VerificationStatus = 'verified_source' | 'admin_draft' | 'demo_only';

export interface EligibilityRuleSet {
  minAge?: number;
  maxAge?: number;
  maxAnnualIncome?: number;
  allowedOccupations?: OccupationType[];
  preferredGender?: GenderOption[];
  requiresDisability?: boolean;
  minDisabilityPercentage?: number;
  eligibleStates?: string[]; // empty or ['ALL'] means Pan-India
  additionalConditions?: LocalizedList;
}

export interface SchemeDocumentRequirement {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  whereToObtain: LocalizedText;
  isMandatory: boolean;
}

export interface Scheme {
  id: string;
  code: string;
  slug: string;
  category: SchemeCategory;
  title: LocalizedText;
  shortDescription: LocalizedText;
  detailedDescription: LocalizedText;
  benefitSummary: LocalizedText;
  administeringAuthority: LocalizedText;
  rules: EligibilityRuleSet;
  ruleSummary: LocalizedText;
  requiredDocuments: SchemeDocumentRequirement[];
  applicationProcedure: LocalizedList;
  importantConditions: LocalizedList;
  officialSourceName: string;
  officialSourceUrl: string;
  officialApplyUrl: string;
  lastVerifiedAt: string;
  verificationStatus: VerificationStatus;
  isPublished: boolean;
}

export type EligibilityMatchStatus =
  | 'potentially_eligible'
  | 'possibly_eligible'
  | 'not_eligible';

export type RuleCheckOutcome = 'pass' | 'fail' | 'unknown' | 'info';

export interface RuleCheckDetail {
  key: 'age' | 'income' | 'occupation' | 'gender' | 'state' | 'disability' | 'conditions';
  criterion: LocalizedText;
  outcome: RuleCheckOutcome;
  reason: LocalizedText;
}

export interface EvaluatedScheme {
  scheme: Scheme;
  status: EligibilityMatchStatus;
  satisfiedCount: number;
  totalEvaluatedCount: number;
  checks: RuleCheckDetail[];
  missingFields: string[];
}

export interface ChecklistItemState {
  documentId: string;
  schemeId: string;
  checked: boolean;
  updatedAt: string;
}

export interface RecentlyViewedEntry {
  schemeId: string;
  viewedAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  timestamp: string;
  extractedHints?: string[];
  suggestedRoute?: string;
}

export type StorageBackendMode = 'supabase' | 'local_demo';
