import type { PreviewModel } from "../types/preview";

export const SAMPLE_DOCUMENT: PreviewModel = {
  documentId: "DOC-2026-0408-7781",
  applicantName: "홍지우",
  applicantBirthDate: "1991-06-22",
  phoneNumber: "010-4321-8765",
  address: "서울특별시 강남구 테헤란로 123",
  purpose: "대출 심사 제출용",
  requestedAt: "2026-04-08",
  requestedAmount: 18400000,
  monthlyIncome: 4700000,
  reviewStatus: "submitted",
  reviewerName: "운영팀 이민아",
  reviewCompletedAt: "",
  rejectionReason: "",
  hasCoApplicant: false,
  coApplicantName: "",
  coApplicantRelation: "",
  includeAuditTrail: true,
  includesSensitiveData: false,
  businessType: "개인사업자",
  businessLicenseNumber: "123-45-67890",
};
