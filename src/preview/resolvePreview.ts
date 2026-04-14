import { SECTION_REGISTRY, TEMPLATE_LABELS } from "./sectionRegistry";
import type {
  PreviewModel,
  PreviewRowDefinition,
  PreviewTemplateId,
  ResolvedPreviewDocument,
  ResolvedPreviewRow,
} from "../types/preview";

function toDateLabel(value: string): string {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return value;
  }

  return parsed.toLocaleDateString("ko-KR");
}

function toCurrencyLabel(value: number): string {
  return `${new Intl.NumberFormat("ko-KR").format(value)}원`;
}

function toStatusLabel(value: string): string {
  if (value === "draft") {
    return "초안";
  }
  if (value === "submitted") {
    return "제출됨";
  }
  if (value === "approved") {
    return "승인";
  }
  if (value === "rejected") {
    return "반려";
  }

  return value;
}

function toBooleanLabel(value: boolean): string {
  return value ? "예" : "아니오";
}

function formatRowValue(definition: PreviewRowDefinition, value: unknown): string {
  if (value === null || value === undefined || value === "") {
    return definition.emptyText ?? "-";
  }

  if (definition.formatter === "date") {
    return toDateLabel(String(value));
  }
  if (definition.formatter === "currency") {
    return toCurrencyLabel(Number(value));
  }
  if (definition.formatter === "status") {
    return toStatusLabel(String(value));
  }
  if (definition.formatter === "boolean") {
    return toBooleanLabel(Boolean(value));
  }

  return String(value);
}

function resolveRows(
  rows: PreviewRowDefinition[],
  model: PreviewModel,
): ResolvedPreviewRow[] {
  return rows
    .filter((row) => (row.visible ? row.visible(model) : true))
    .map((row) => {
      const rawValue = row.value(model);
      return {
        id: row.id,
        label: row.label,
        displayValue: formatRowValue(row, rawValue),
      };
    });
}

export function resolvePreviewDocument(
  templateId: PreviewTemplateId,
  model: PreviewModel,
): ResolvedPreviewDocument {
  const sections = SECTION_REGISTRY[templateId]
    // 섹션 visibility는 섹션 단위 조건 분기를 담당한다.
    .filter((section) => (section.visible ? section.visible(model) : true))
    .map((section) => ({
      id: section.id,
      title: section.title,
      note: section.note,
      rows: resolveRows(section.rows, model),
    }))
    // row visibility 결과로 빈 섹션이 될 수 있어 최종적으로 제거한다.
    .filter((section) => section.rows.length > 0);

  return {
    templateId,
    title: TEMPLATE_LABELS[templateId],
    subtitle: `${model.applicantName} / ${model.documentId}`,
    generatedAt: Date.now(),
    sections,
  };
}
