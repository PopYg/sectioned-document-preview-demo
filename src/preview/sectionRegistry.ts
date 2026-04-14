import type {
  PreviewSectionDefinition,
  PreviewTemplateId,
} from "../types/preview";

export const TEMPLATE_LABELS: Record<PreviewTemplateId, string> = {
  loan_screening: "대출 심사 문서",
  business_support: "사업자 지원 문서",
};

const identitySection: PreviewSectionDefinition = {
  id: "identity",
  title: "신청자 기본 정보",
  rows: [
    { id: "documentId", label: "문서 ID", value: (model) => model.documentId },
    { id: "applicantName", label: "신청자명", value: (model) => model.applicantName },
    {
      id: "applicantBirthDate",
      label: "생년월일",
      formatter: "date",
      value: (model) => model.applicantBirthDate,
    },
    { id: "phoneNumber", label: "연락처", value: (model) => model.phoneNumber },
    { id: "address", label: "주소", value: (model) => model.address },
  ],
};

const requestSection: PreviewSectionDefinition = {
  id: "request",
  title: "요청 정보",
  rows: [
    { id: "purpose", label: "요청 목적", value: (model) => model.purpose },
    {
      id: "requestedAt",
      label: "요청일",
      formatter: "date",
      value: (model) => model.requestedAt,
    },
    {
      id: "requestedAmount",
      label: "요청 금액",
      formatter: "currency",
      value: (model) => model.requestedAmount,
    },
    {
      id: "reviewStatus",
      label: "심사 상태",
      formatter: "status",
      value: (model) => model.reviewStatus,
    },
  ],
};

const reviewerSection: PreviewSectionDefinition = {
  id: "review",
  title: "검토 결과",
  note: "심사 상태가 초안(draft)일 때는 검토 결과가 출력되지 않습니다.",
  visible: (model) => model.reviewStatus !== "draft",
  rows: [
    {
      id: "reviewerName",
      label: "검토자",
      value: (model) => model.reviewerName,
      emptyText: "미지정",
    },
    {
      id: "reviewCompletedAt",
      label: "검토 완료일",
      formatter: "date",
      value: (model) => model.reviewCompletedAt,
      emptyText: "진행 중",
    },
    {
      id: "rejectionReason",
      label: "반려 사유",
      value: (model) => model.rejectionReason,
      visible: (model) => model.reviewStatus === "rejected",
      emptyText: "사유 미입력",
    },
  ],
};

const coApplicantSection: PreviewSectionDefinition = {
  id: "coApplicant",
  title: "공동 신청인 정보",
  note: "공동 신청인 사용 여부에 따라 섹션이 동적으로 표시됩니다.",
  visible: (model) => model.hasCoApplicant,
  rows: [
    { id: "coApplicantName", label: "공동 신청인", value: (model) => model.coApplicantName },
    {
      id: "coApplicantRelation",
      label: "관계",
      value: (model) => model.coApplicantRelation,
    },
  ],
};

const loanFinanceSection: PreviewSectionDefinition = {
  id: "loanFinance",
  title: "금융 심사 항목",
  rows: [
    {
      id: "monthlyIncome",
      label: "월 소득",
      formatter: "currency",
      value: (model) => model.monthlyIncome,
    },
    {
      id: "includesSensitiveData",
      label: "민감정보 포함",
      formatter: "boolean",
      value: (model) => model.includesSensitiveData,
    },
  ],
};

const businessSection: PreviewSectionDefinition = {
  id: "business",
  title: "사업자 정보",
  rows: [
    {
      id: "businessType",
      label: "사업자 구분",
      value: (model) => model.businessType,
      emptyText: "미지정",
    },
    {
      id: "businessLicenseNumber",
      label: "사업자 등록번호",
      value: (model) => model.businessLicenseNumber,
      emptyText: "미입력",
    },
    {
      id: "monthlyIncome",
      label: "월 매출/소득",
      formatter: "currency",
      value: (model) => model.monthlyIncome,
    },
  ],
};

const auditTrailSection: PreviewSectionDefinition = {
  id: "auditTrail",
  title: "추적 메타 정보",
  note: "운영 검수용 출력에서는 포함하고, 대외 공유용 출력에서는 제외할 수 있습니다.",
  visible: (model) => model.includeAuditTrail,
  rows: [
    {
      id: "printedAt",
      label: "프리뷰 생성시각",
      formatter: "date",
      value: () => new Date().toISOString(),
    },
    {
      id: "templateType",
      label: "문서 템플릿",
      value: (model) => model.purpose,
    },
  ],
};

export const SECTION_REGISTRY: Record<PreviewTemplateId, PreviewSectionDefinition[]> = {
  loan_screening: [
    identitySection,
    requestSection,
    loanFinanceSection,
    coApplicantSection,
    reviewerSection,
    auditTrailSection,
  ],
  business_support: [
    identitySection,
    requestSection,
    businessSection,
    reviewerSection,
    auditTrailSection,
  ],
};
