import React, { useState } from "react";

export default function PdfPageViewer({
  currentSubject,
  previewPage,
  setPreviewPage,
  previewMode,
  setPreviewMode,
  pageTextSnippet,
  isLoadingPageText
}) {
  const [imageError, setImageError] = useState(false);
  const pdfPath = currentSubject?.pdf || currentSubject?.pdfPath || "edurag-dataset/raw/computer_science/Class_12_Computer_Science.pdf";

  const handleJumpToPage = (newPage) => {
    const clamped = Math.max(1, Math.min(parseInt(newPage) || 1, currentSubject?.totalPages || 1));
    setPreviewPage(clamped);
    setImageError(false);
  };

  return (
    <div className="bg-surface-high-contrast dark:bg-tertiary-container border border-line-border dark:border-outline-variant rounded-2xl p-5 shadow-xs flex flex-col h-full min-h-[550px]">
      <div className="flex items-center justify-between pb-3 border-b border-line-border dark:border-outline-variant mb-4 flex-wrap gap-2">
        <div className="flex items-center gap-2 font-mono text-xs text-primary dark:text-on-primary font-bold">
          <span className="material-symbols-outlined text-amber-deep text-base">picture_in_picture</span>
          <span>{currentSubject?.name || "Textbook Document Viewer"}</span>
        </div>

        {/* Mode Toggle Controls */}
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-surface-container-high dark:bg-tertiary p-1 rounded-xl font-mono text-[11px]">
            <button
              onClick={() => setPreviewMode("rendered")}
              className={`px-3 py-1 rounded-lg transition-all ${
                previewMode === "rendered"
                  ? "bg-amber-deep text-white font-bold"
                  : "text-slate hover:text-primary dark:hover:text-white"
              }`}
            >
              Page Canvas
            </button>
            <button
              onClick={() => setPreviewMode("embed")}
              className={`px-3 py-1 rounded-lg transition-all ${
                previewMode === "embed"
                  ? "bg-amber-deep text-white font-bold"
                  : "text-slate hover:text-primary dark:hover:text-white"
              }`}
            >
              Native PDF
            </button>
            <button
              onClick={() => setPreviewMode("text")}
              className={`px-3 py-1 rounded-lg transition-all ${
                previewMode === "text"
                  ? "bg-amber-deep text-white font-bold"
                  : "text-slate hover:text-primary dark:hover:text-white"
              }`}
            >
              OCR Text
            </button>
          </div>
        </div>
      </div>

      {/* Page Navigation Counter Bar */}
      <div className="flex items-center justify-between bg-surface-container-low/60 dark:bg-tertiary/60 px-4 py-2 rounded-xl mb-4 font-mono text-xs text-slate dark:text-slate-light border border-line-border/40">
        <div className="flex items-center gap-2">
          <span>Page:</span>
          <button
            onClick={() => handleJumpToPage(previewPage - 1)}
            disabled={previewPage <= 1}
            className="p-1 hover:bg-surface-container rounded disabled:opacity-40"
          >
            <span className="material-symbols-outlined text-base">chevron_left</span>
          </button>
          <input
            type="number"
            value={previewPage}
            onChange={(e) => handleJumpToPage(e.target.value)}
            className="w-14 bg-surface-high-contrast dark:bg-tertiary border border-line-border dark:border-outline-variant text-center font-bold rounded py-0.5 text-xs text-primary dark:text-on-primary focus:outline-none"
          />
          <span>/ {currentSubject?.totalPages || 1}</span>
          <button
            onClick={() => handleJumpToPage(previewPage + 1)}
            disabled={previewPage >= (currentSubject?.totalPages || 1)}
            className="p-1 hover:bg-surface-container rounded disabled:opacity-40"
          >
            <span className="material-symbols-outlined text-base">chevron_right</span>
          </button>
        </div>

        <span className="text-[10px] text-amber-deep font-semibold">
          PDF Page Synced
        </span>
      </div>

      {/* Main View Area */}
      <div className="flex-grow rounded-xl overflow-hidden border border-line-border dark:border-outline-variant bg-slate-900/5 min-h-[450px] relative flex items-center justify-center p-2">
        {previewMode === "rendered" ? (
          imageError ? (
            <iframe
              src={`/api/pdf/raw?path=${encodeURIComponent(pdfPath)}#page=${previewPage}`}
              title="PDF View"
              className="w-full h-full border-none min-h-[450px]"
            />
          ) : (
            <img
              key={`${pdfPath}-${previewPage}`}
              src={`/api/pdf/render?path=${encodeURIComponent(pdfPath)}&page=${previewPage}`}
              alt={`Textbook Page ${previewPage}`}
              onError={() => setImageError(true)}
              className="max-h-[500px] w-auto object-contain rounded shadow-lg border border-line-border/40 mx-auto"
            />
          )
        ) : previewMode === "embed" ? (
          <iframe
            src={`/api/pdf/raw?path=${encodeURIComponent(pdfPath)}#page=${previewPage}`}
            title="Native PDF Viewer"
            className="w-full h-full border-none min-h-[450px]"
          />
        ) : (
          <div className="w-full h-full p-6 overflow-y-auto font-mono text-xs text-slate dark:text-slate-light leading-relaxed bg-surface-high-contrast dark:bg-tertiary">
            {isLoadingPageText ? (
              <div className="flex items-center justify-center h-full gap-2 text-amber-deep py-12">
                <span className="material-symbols-outlined animate-spin text-2xl">sync</span>
                <span>Reading page text...</span>
              </div>
            ) : pageTextSnippet ? (
              <pre className="whitespace-pre-wrap font-mono">{pageTextSnippet}</pre>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-400 py-12">
                <span className="material-symbols-outlined text-3xl mb-2">article</span>
                <p>Select a page range to inspect raw OCR / PDF text extraction.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
