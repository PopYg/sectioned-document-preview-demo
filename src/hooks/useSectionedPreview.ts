import { useDeferredValue, useEffect, useState } from "react";
import { resolvePreviewDocument } from "../preview/resolvePreview";
import type {
  PreviewModel,
  PreviewTemplateId,
  ResolvedPreviewDocument,
} from "../types/preview";

interface UseSectionedPreviewResult {
  previewDocument: ResolvedPreviewDocument;
}

export function useSectionedPreview(
  templateId: PreviewTemplateId,
  model: PreviewModel,
): UseSectionedPreviewResult {
  const deferredModel = useDeferredValue(model);
  const [previewDocument, setPreviewDocument] = useState<ResolvedPreviewDocument>(
    () => resolvePreviewDocument(templateId, model),
  );

  useEffect(() => {
    // deferred model 기반으로 preview를 계산해 입력 중 렌더 지연 체감을 줄인다.
    setPreviewDocument(resolvePreviewDocument(templateId, deferredModel));
  }, [templateId, deferredModel]);

  return {
    previewDocument,
  };
}
