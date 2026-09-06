import React, { useState } from "react";

export default function PdfPageViewer({
  startPage = 42,
  endPage = 48,
  onStartPageChange,
  onEndPageChange,
  extractionMode = "concepts_definitions_questions",
  onModeChange
}) {
  const [currentPage, setCurrentPage] = useState(47);
  const [zoomLevel, setZoomLevel] = useState(100);

  const samplePageText = {
    42: "Unit 2: Algorithmic Problem Solving. Algorithms are step-by-step procedures to accomplish specific computing tasks...",
    47: "Chapter 3: Searching Algorithms — Binary Search.\nBinary search is a search algorithm that finds the position of a target value within a sorted array. Binary search compares the target value to the middle element of the array. If they are not equal, the half in which the target cannot lie is eliminated and the search continues on the remaining half...",
    48: "Complexity Analysis of Binary Search:\nLet n be the number of elements. At each step, the search interval size is halved: n, n/2, n/4, ..., 1. The maximum number of comparisons required is ⌊log₂ n⌋ + 1. Therefore, the worst-case and average-case time complexity is O(log n)..."
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans">
      {/* Left Column: PDF Page Viewer (2 cols on lg) */}
      <div className="lg:col-span-2 bg-[var(--surface)] border border-[var(--border)] rounded-2xl overflow-hidden flex flex-col shadow-2xs">
        {/* PDF Controls Toolbar */}
        <div className="p-3 border-b border-[var(--border)] bg-[var(--surface-soft)] flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(startPage, p - 1))}
              disabled={currentPage <= startPage}
              className="p-1 rounded bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)] disabled:opacity-30 hover:bg-[var(--surface-soft)] cursor-pointer"
              title="Previous Page"
            >
              <span className="material-symbols-outlined text-sm">navigate_before</span>
            </button>

            <span className="font-semibold text-[var(--ink)]">
              Page {currentPage} of 360
            </span>

            <button
              onClick={() => setCurrentPage((p) => Math.min(endPage, p + 1))}
              disabled={currentPage >= endPage}
              className="p-1 rounded bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)] disabled:opacity-30 hover:bg-[var(--surface-soft)] cursor-pointer"
              title="Next Page"
            >
              <span className="material-symbols-outlined text-sm">navigate_next</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setZoomLevel((z) => Math.max(75, z - 10))}
              className="p-1 rounded bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)] hover:bg-[var(--surface-soft)] cursor-pointer"
              title="Zoom Out"
            >
              <span className="material-symbols-outlined text-sm">zoom_out</span>
            </button>
            <span className="text-[var(--muted)]">{zoomLevel}%</span>
            <button
              onClick={() => setZoomLevel((z) => Math.min(150, z + 10))}
              className="p-1 rounded bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)] hover:bg-[var(--surface-soft)] cursor-pointer"
              title="Zoom In"
            >
              <span className="material-symbols-outlined text-sm">zoom_in</span>
            </button>
            <button
              onClick={() => setZoomLevel(100)}
              className="p-1 px-2 rounded bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)] hover:bg-[var(--surface-soft)] cursor-pointer font-sans text-[11px]"
              title="Fit to Page"
            >
              Fit
            </button>
          </div>
        </div>

        {/* PDF Page Rendering Canvas */}
        <div className="p-8 bg-[#525659]/10 dark:bg-black/40 min-h-[360px] flex items-center justify-center overflow-auto">
          <div
            className="bg-white text-black p-8 rounded-lg shadow-md max-w-xl w-full border border-gray-200 transition-all font-serif"
            style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: "top center" }}
          >
            <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest border-b pb-1 mb-4 flex justify-between">
              <span>Class 12 Computer Science — Unit 2</span>
              <span>Page {currentPage}</span>
            </div>

            <h3 className="font-bold text-lg text-gray-900 mb-3 font-sans">
              {currentPage === 47 ? "3.2 Binary Search Technique" : currentPage === 48 ? "3.3 Complexity Analysis" : "Algorithmic Problem Solving"}
            </h3>

            <p className="text-sm leading-relaxed text-gray-800 whitespace-pre-line font-sans">
              {samplePageText[currentPage] || samplePageText[47]}
            </p>

            <div className="mt-6 pt-3 border-t text-[11px] font-sans text-gray-500 flex items-center justify-between">
              <span>Govt. of Tamil Nadu State Board</span>
              <span className="font-mono text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                Indexed in Vector Store
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Extraction Context & Page Controls */}
      <div className="space-y-4">
        {/* Selected Pages Card */}
        <div className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] space-y-3">
          <div className="flex items-center gap-2 font-semibold text-xs text-[var(--ink)]">
            <span className="material-symbols-outlined text-base text-[var(--accent)]">
              date_range
            </span>
            <span>Target Page Range</span>
          </div>

          <div className="grid grid-cols-2 gap-3 font-mono text-xs">
            <div>
              <label className="block text-[11px] text-[var(--muted)] mb-1">Start Page</label>
              <input
                type="number"
                value={startPage}
                onChange={(e) => onStartPageChange && onStartPageChange(Number(e.target.value))}
                className="w-full bg-[var(--surface-soft)] border border-[var(--border)] rounded-lg p-2 text-[var(--ink)] font-bold focus:ring-1 focus:ring-[var(--verified)] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[var(--muted)] mb-1">End Page</label>
              <input
                type="number"
                value={endPage}
                onChange={(e) => onEndPageChange && onEndPageChange(Number(e.target.value))}
                className="w-full bg-[var(--surface-soft)] border border-[var(--border)] rounded-lg p-2 text-[var(--ink)] font-bold focus:ring-1 focus:ring-[var(--verified)] focus:outline-none"
              />
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-[var(--surface-soft)] text-xs text-[var(--ink-soft)] font-mono flex justify-between">
            <span>Pages selected:</span>
            <span className="font-bold text-[var(--accent)]">
              Pages {startPage}–{endPage} ({endPage - startPage + 1} pages)
            </span>
          </div>
        </div>

        {/* Extraction Mode Card */}
        <div className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] space-y-3">
          <div className="flex items-center gap-2 font-semibold text-xs text-[var(--ink)]">
            <span className="material-symbols-outlined text-base text-[var(--accent)]">
              tune
            </span>
            <span>Extraction Mode</span>
          </div>

          <div className="space-y-2 text-xs">
            <label className="flex items-start gap-2.5 p-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface-soft)] cursor-pointer hover:border-[var(--verified)] transition-colors">
              <input
                type="radio"
                name="extractionMode"
                checked={extractionMode === "concepts_definitions_questions"}
                onChange={() => onModeChange && onModeChange("concepts_definitions_questions")}
                className="mt-0.5 text-[var(--verified)] focus:ring-[var(--verified)]"
              />
              <div>
                <span className="font-semibold text-[var(--ink)] block">
                  Concepts + Definitions + Questions
                </span>
                <span className="text-[11px] text-[var(--muted)]">
                  Extracts core terms, Bloom's level ratings, definitions, and practice Q&As.
                </span>
              </div>
            </label>

            <label className="flex items-start gap-2.5 p-2.5 rounded-lg border border-[var(--border)] bg-[var(--surface-soft)] cursor-pointer hover:border-[var(--verified)] transition-colors">
              <input
                type="radio"
                name="extractionMode"
                checked={extractionMode === "chunks_only"}
                onChange={() => onModeChange && onModeChange("chunks_only")}
                className="mt-0.5 text-[var(--verified)] focus:ring-[var(--verified)]"
              />
              <div>
                <span className="font-semibold text-[var(--ink)] block">
                  Raw Vector Chunks Only
                </span>
                <span className="text-[11px] text-[var(--muted)]">
                  Direct structural paragraph chunking without LLM schema enrichment.
                </span>
              </div>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
