import type { ResolvedPreviewDocument } from "../types/preview";

interface PreviewDocumentProps {
  previewDocument: ResolvedPreviewDocument;
}

function formatDateTime(timestamp: number): string {
  return new Date(timestamp).toLocaleString("ko-KR", {
    hour12: false,
  });
}

function PreviewDocument({ previewDocument }: PreviewDocumentProps) {
  return (
    <article className="document-sheet">
      <header className="sheet-head">
        <p className="sheet-title">{previewDocument.title}</p>
        <p className="sheet-subtitle">{previewDocument.subtitle}</p>
        <p className="sheet-meta">생성 시각: {formatDateTime(previewDocument.generatedAt)}</p>
      </header>

      {previewDocument.sections.map((section) => (
        <section key={section.id} className="sheet-section">
          <h3>{section.title}</h3>
          {section.note && <p className="section-note">{section.note}</p>}
          <table>
            <tbody>
              {section.rows.map((row) => (
                <tr key={row.id}>
                  <th>{row.label}</th>
                  <td>{row.displayValue}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </article>
  );
}

export default PreviewDocument;
