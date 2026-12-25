import type { SupportedLocale } from './locale';

/**
 * Bilingual text record. Tamil is optional when an owner-approved Tamil
 * translation is not yet available (falls back to English without fabricating copy).
 */
export interface LocalizedText {
  readonly en: string;
  readonly ta?: string;
}

export function resolveLocalizedText(text: LocalizedText, locale: SupportedLocale): string {
  if (locale === 'ta' && text.ta && text.ta.trim().length > 0) {
    return text.ta;
  }
  return text.en;
}

export interface ApprovedMediaAsset {
  readonly src: string;
  readonly alt: LocalizedText;
  readonly caption?: LocalizedText;
}

export type ProjectCategory = 'website-ui-ux' | 'frontend-websites' | 'mobile-app-ui-ux';

export interface CaseStudyLink {
  readonly label: LocalizedText;
  readonly url: string;
}

/**
 * Supports all 16 optional case-study sections. Only fields backed by actual
 * owner-approved information are rendered.
 */
export interface CaseStudyRecord {
  readonly overview?: LocalizedText;
  readonly problemStatement?: LocalizedText;
  readonly objectives?: readonly LocalizedText[];
  readonly targetAudience?: LocalizedText;
  readonly roleAndResponsibilities?: LocalizedText;
  readonly individualContribution?: LocalizedText;
  readonly researchAndDiscovery?: LocalizedText;
  readonly designProcess?: LocalizedText;
  readonly wireframes?: readonly ApprovedMediaAsset[];
  readonly finalUi?: readonly ApprovedMediaAsset[];
  readonly developmentProcess?: LocalizedText;
  readonly technologyStack?: readonly string[];
  readonly challenges?: readonly LocalizedText[];
  readonly solutions?: readonly LocalizedText[];
  readonly results?: readonly LocalizedText[];
  readonly learnings?: readonly LocalizedText[];
  readonly links?: readonly CaseStudyLink[];
}

export interface ProjectRecord {
  readonly id: string;
  readonly title: LocalizedText;
  readonly description: LocalizedText;
  readonly category: ProjectCategory;
  readonly status: 'published' | 'pending';
  readonly publicationApproved: boolean;
  readonly coverImage?: ApprovedMediaAsset;
  readonly galleryImages?: readonly ApprovedMediaAsset[];
  readonly verifiedTechnologies?: readonly string[];
  readonly verifiedRole?: LocalizedText;
  readonly projectDates?: string;
  readonly liveUrl?: string;
  readonly repositoryUrl?: string;
  readonly caseStudy?: CaseStudyRecord;
}

export interface CertificationRecord {
  readonly id: string;
  readonly title: LocalizedText;
  readonly issuer: string;
  readonly issueDate?: string;
  readonly expiryDate?: string;
  readonly credentialId?: string;
  readonly publishCredentialId?: boolean;
  readonly verificationUrl?: string;
  readonly approvedImage?: ApprovedMediaAsset;
  readonly description?: LocalizedText;
  readonly publicationApproved: boolean;
}

export type AchievementRecognitionType = 'award' | 'recognition' | 'participation';

export interface AchievementRecord {
  readonly id: string;
  readonly title: LocalizedText;
  readonly eventOrOrganization: string;
  readonly date?: string;
  readonly recognitionType: AchievementRecognitionType;
  readonly awardOrPosition?: LocalizedText;
  readonly description?: LocalizedText;
  readonly approvedImage?: ApprovedMediaAsset;
  readonly verificationUrl?: string;
  readonly publicationApproved: boolean;
}

export type FreelanceProjectType =
  | 'ui-ux-design'
  | 'website-ui-design'
  | 'responsive-website-development'
  | 'frontend-development'
  | 'mobile-app-ui-design'
  | 'wireframing-and-prototyping'
  | 'landing-page'
  | 'website-redesign';

export type FreelanceClientKind = 'individual' | 'organization';

export interface FreelanceRecord {
  readonly id: string;
  readonly title: LocalizedText;
  readonly projectType: FreelanceProjectType;
  readonly clientKind: FreelanceClientKind;
  readonly clientName?: string;
  readonly clientPublicationApproved?: boolean;
  readonly scope: LocalizedText;
  readonly responsibilities: LocalizedText;
  readonly deliverables?: readonly LocalizedText[];
  readonly verifiedTechnologies?: readonly string[];
  readonly timeline?: string;
  readonly approvedImage?: ApprovedMediaAsset;
  readonly publicUrl?: string;
  readonly publicationApproved: boolean;
}
