import { startTransition, useState } from "react";
import PreviewDocument from "./components/PreviewDocument";
import { SAMPLE_DOCUMENT } from "./data/sampleDocument";
import { useSectionedPreview } from "./hooks/useSectionedPreview";
import { TEMPLATE_LABELS } from "./preview/sectionRegistry";
import type { PreviewModel, PreviewTemplateId, ReviewStatus } from "./types/preview";

const TEMPLATE_OPTIONS: PreviewTemplateId[] = ["loan_screening", "business_support"];
const STATUS_OPTIONS: ReviewStatus[] = ["draft", "submitted", "approved", "rejected"];

const STATUS_LABELS: Record<ReviewStatus, string> = {
  draft: "초안",
  submitted: "제출됨",
  approved: "승인",
  rejected: "반려",
};

function App() {
  const [templateId, setTemplateId] = useState<PreviewTemplateId>("loan_screening");
  const [model, setModel] = useState<PreviewModel>(SAMPLE_DOCUMENT);
  const { previewDocument } = useSectionedPreview(templateId, model);

  const updateField = <Field extends keyof PreviewModel>(
    field: Field,
    value: PreviewModel[Field],
  ) => {
    startTransition(() => {
      setModel((previous) => ({
        ...previous,
        [field]: value,
      }));
    });
  };

  const handleTemplateChange = (nextTemplateId: PreviewTemplateId) => {
    startTransition(() => {
      setTemplateId(nextTemplateId);
    });
  };

  return (
    <main className="page">
      <header className="page-header">
        <p className="eyebrow">Sectioned Document Preview Demo</p>
        <h1>Section / Row 기반 문서 프리뷰 데모</h1>
        <p className="lead">
          템플릿별 section registry와 row resolver를 분리해, 조건부 행/섹션 표시가 가능한 출력형
          프론트엔드 구조를 재현했습니다.
        </p>
      </header>

      <section className="workspace">
        <aside className="controls panel">
          <h2>프리뷰 입력 제어</h2>

          <label className="field">
            <span>템플릿</span>
            <select
              value={templateId}
              onChange={(event) =>
                handleTemplateChange(event.target.value as PreviewTemplateId)
              }
            >
              {TEMPLATE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {TEMPLATE_LABELS[option]}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>신청자명</span>
            <input
              value={model.applicantName}
              onChange={(event) => updateField("applicantName", event.target.value)}
            />
          </label>

          <label className="field">
            <span>요청 목적</span>
            <input value={model.purpose} onChange={(event) => updateField("purpose", event.target.value)} />
          </label>

          <label className="field">
            <span>요청일</span>
            <input
              type="date"
              value={model.requestedAt}
              onChange={(event) => updateField("requestedAt", event.target.value)}
            />
          </label>

          <label className="field">
            <span>요청 금액</span>
            <input
              type="number"
              value={model.requestedAmount}
              onChange={(event) =>
                updateField("requestedAmount", Number(event.target.value || 0))
              }
            />
          </label>

          <label className="field">
            <span>월 소득/매출</span>
            <input
              type="number"
              value={model.monthlyIncome}
              onChange={(event) =>
                updateField("monthlyIncome", Number(event.target.value || 0))
              }
            />
          </label>

          <label className="field">
            <span>심사 상태</span>
            <select
              value={model.reviewStatus}
              onChange={(event) => updateField("reviewStatus", event.target.value as ReviewStatus)}
            >
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {STATUS_LABELS[status]}
                </option>
              ))}
            </select>
          </label>

          <label className="field">
            <span>검토자</span>
            <input
              value={model.reviewerName}
              onChange={(event) => updateField("reviewerName", event.target.value)}
            />
          </label>

          <label className="field">
            <span>검토 완료일</span>
            <input
              type="date"
              value={model.reviewCompletedAt}
              onChange={(event) => updateField("reviewCompletedAt", event.target.value)}
            />
          </label>

          {model.reviewStatus === "rejected" && (
            <label className="field">
              <span>반려 사유</span>
              <textarea
                rows={3}
                value={model.rejectionReason}
                onChange={(event) => updateField("rejectionReason", event.target.value)}
              />
            </label>
          )}

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={model.hasCoApplicant}
              onChange={(event) => updateField("hasCoApplicant", event.target.checked)}
            />
            <span>공동 신청인 포함</span>
          </label>

          {model.hasCoApplicant && (
            <>
              <label className="field">
                <span>공동 신청인 이름</span>
                <input
                  value={model.coApplicantName}
                  onChange={(event) => updateField("coApplicantName", event.target.value)}
                />
              </label>
              <label className="field">
                <span>공동 신청인 관계</span>
                <input
                  value={model.coApplicantRelation}
                  onChange={(event) => updateField("coApplicantRelation", event.target.value)}
                />
              </label>
            </>
          )}

          <label className="field">
            <span>사업자 구분</span>
            <input
              value={model.businessType}
              onChange={(event) => updateField("businessType", event.target.value)}
            />
          </label>

          <label className="field">
            <span>사업자 등록번호</span>
            <input
              value={model.businessLicenseNumber}
              onChange={(event) => updateField("businessLicenseNumber", event.target.value)}
            />
          </label>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={model.includeAuditTrail}
              onChange={(event) => updateField("includeAuditTrail", event.target.checked)}
            />
            <span>추적 메타 정보 섹션 출력</span>
          </label>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={model.includesSensitiveData}
              onChange={(event) => updateField("includesSensitiveData", event.target.checked)}
            />
            <span>민감정보 포함 표시</span>
          </label>

          <div className="button-row no-print">
            <button type="button" className="button secondary" onClick={() => setModel(SAMPLE_DOCUMENT)}>
              샘플값 복원
            </button>
            <button type="button" className="button primary" onClick={() => window.print()}>
              인쇄 미리보기
            </button>
          </div>
        </aside>

        <section className="preview-area">
          <PreviewDocument previewDocument={previewDocument} />
        </section>
      </section>
    </main>
  );
}

export default App;
