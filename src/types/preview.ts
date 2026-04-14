export type PreviewTemplateId = "loan_screening" | "business_support";

export type ReviewStatus = "draft" | "submitted" | "approved" | "rejected";

export interface PreviewModel {
  documentId: string;
  applicantName: string;
  applicantBirthDate: string;
  phoneNumber: string;
  address: string;
  purpose: string;
  requestedAt: string;
  requestedAmount: number;
  monthlyIncome: number;
  reviewStatus: ReviewStatus;
  reviewerName: string;
  reviewCompletedAt: string;
  rejectionReason: string;
  hasCoApplicant: boolean;
  coApplicantName: string;
  coApplicantRelation: string;
  includeAuditTrail: boolean;
  includesSensitiveData: boolean;
  businessType: string;
  businessLicenseNumber: string;
}

export type RowFormatter = "text" | "date" | "currency" | "status" | "boolean";

export interface PreviewRowDefinition {
  id: string;
  label: string;
  formatter?: RowFormatter;
  value: (model: PreviewModel) => unknown;
  visible?: (model: PreviewModel) => boolean;
  emptyText?: string;
}

export interface PreviewSectionDefinition {
  id: string;
  title: string;
  note?: string;
  rows: PreviewRowDefinition[];
  visible?: (model: PreviewModel) => boolean;
}

export interface ResolvedPreviewRow {
  id: string;
  label: string;
  displayValue: string;
}

export interface ResolvedPreviewSection {
  id: string;
  title: string;
  note?: string;
  rows: ResolvedPreviewRow[];
}

export interface ResolvedPreviewDocument {
  templateId: PreviewTemplateId;
  title: string;
  subtitle: string;
  generatedAt: number;
  sections: ResolvedPreviewSection[];
}
