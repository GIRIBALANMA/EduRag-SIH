import React, { useState } from "react";
import {
  BookOpen,
  ArrowRight,
  FileText,
  Layers,
  ChevronLeft,
  ChevronRight,
  Hash,
  Eye,
  Sliders,
  Sparkles,
  Check
} from "lucide-react";

export default function TextbookRangeStep({
  textbooks,
  selectedTextbook,
  onSelectTextbook,
  startPage,
  setStartPage,
  endPage,
  setEndPage,
  extractionMode,
  setExtractionMode,
  onNextStep
}) {
  const [previewPage, setPreviewPage] = useState(startPage || 31);
  const [viewMode, setViewMode] = useState("canvas"); // "canvas" | "ocr" | "native"

  const handleSelectChapter = (ch) => {
    setStartPage(ch.startPage);
    setEndPage(ch.endPage);
    setPreviewPage(ch.startPage);
  };

  const handlePageStep = (delta) => {
    const total = selectedTextbook?.totalPages || 100;
    const next = Math.max(1, Math.min(total, previewPage + delta));
    setPreviewPage(next);
  };

  const modes = [
    {
      id: "concepts_definitions_questions",
      title: "Core Concepts & Synthesized Q&As",
      desc: "Extracts primary terminology, Bloom's level definitions, and CBSE exam Q&A pairs."
    },
    {
      id: "formulas_derivations",
      title: "Formulas, Laws & Equations",
      desc: "Specialized parser for mathematical equations, variable bounds, and SI units."
    },
    {
      id: "marking_scheme_benchmarks",
      title: "Marking Schemes & PYQ Analysis",
      desc: "Step-by-step marking rubrics and model answers for board exam preparation."
    }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-entrance">
      {/* ── Left Column: Controls (5 Cols) ── */}
      <div className="lg:col-span-5 space-y-6">
        {/* Textbook Selector Card */}
        <div className="bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-amber-500" />
              <span>1. Select Textbook Source</span>
            </label>
            <span className="text-[11px] text-slate-400 font-mono">
              {selectedTextbook?.totalPages || 0} Pages
            </span>
          </div>

          <div className="space-y-2">
            {textbooks.map((tb) => {
              const isSelected = selectedTextbook?.id === tb.id;
              return (
                <div
                  key={tb.id}
                  onClick={() => {
                    onSelectTextbook(tb);
                    if (tb.chapters && tb.chapters.length > 0) {
                      handleSelectChapter(tb.chapters[0]);
                    }
                  }}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? "bg-amber-50/50 dark:bg-amber-950/20 border-amber-500/80 ring-1 ring-amber-500/30 shadow-xs"
                      : "bg-slate-50/70 dark:bg-slate-900/60 border-slate-200/80 dark:border-slate-700/80 hover:border-slate-300 dark:hover:border-slate-600"
                  }`}
                >
                  <div className="space-y-0.5 min-w-0 pr-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                        {tb.title}
                      </span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {tb.code}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {tb.textbook}
                    </p>
                  </div>
                  {isSelected && (
                    <div className="w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Chapter Quick Presets */}
          {selectedTextbook?.chapters && selectedTextbook.chapters.length > 0 && (
            <div className="pt-2 border-t border-slate-100 dark:border-slate-700/60 space-y-2">
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block">
                Chapter Quick Presets
              </span>
              <div className="flex flex-col gap-1.5">
                {selectedTextbook.chapters.map((ch) => {
                  const isCur = startPage === ch.startPage && endPage === ch.endPage;
                  return (
                    <button
                      key={ch.id}
                      onClick={() => handleSelectChapter(ch)}
                      className={`text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between ${
                        isCur
                          ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-medium"
                          : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                      }`}
                    >
                      <span className="truncate pr-2">{ch.title}</span>
                      <span className="text-[10px] font-mono text-slate-400 shrink-0">
                        pp. {ch.startPage}–{ch.endPage}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Extraction Page Range & Mode Card */}
        <div className="bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-xs space-y-4">
          <label className="text-xs font-semibold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
            <Hash className="w-4 h-4 text-amber-500" />
            <span>2. Target Extraction Window</span>
          </label>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block mb-1">
                Start Page
              </label>
              <input
                type="number"
                min={1}
                max={selectedTextbook?.totalPages || 100}
                value={startPage}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setStartPage(val);
                  setPreviewPage(val);
                }}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-xs font-mono font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="text-[11px] font-medium text-slate-500 dark:text-slate-400 block mb-1">
                End Page
              </label>
              <input
                type="number"
                min={startPage}
                max={selectedTextbook?.totalPages || 100}
                value={endPage}
                onChange={(e) => setEndPage(Number(e.target.value))}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-xs font-mono font-semibold text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div className="text-[11px] text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/50 p-2.5 rounded-lg border border-slate-100 dark:border-slate-800 flex items-center justify-between font-mono">
            <span>Window Size: {Math.max(1, endPage - startPage + 1)} pages</span>
            <span className="text-amber-600 dark:text-amber-400">~{Math.max(1, (endPage - startPage + 1) * 2)} Chunks</span>
          </div>

          {/* Extraction Target Mode */}
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-700/60">
            <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block">
              Extraction Strategy
            </span>
            <div className="space-y-1.5">
              {modes.map((m) => {
                const isSelected = extractionMode === m.id;
                return (
                  <div
                    key={m.id}
                    onClick={() => setExtractionMode(m.id)}
                    className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-amber-50/40 dark:bg-amber-950/30 border-amber-400/80"
                        : "bg-transparent border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/40"
                    }`}
                  >
                    <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                      {m.title}
                    </div>
                    <div className="text-[11px] text-slate-400 mt-0.5 leading-normal">
                      {m.desc}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            onClick={onNextStep}
            className="w-full mt-2 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer"
          >
            <span>Continue to Model Configuration</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── Right Column: Interactive Document Viewer (7 Cols) ── */}
      <div className="lg:col-span-7 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-xs flex flex-col min-h-[580px]">
        {/* Viewer Top Bar */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-700 mb-4 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-amber-500" />
            <span className="text-xs font-semibold text-slate-900 dark:text-white">
              {selectedTextbook?.title || "Document Viewer"}
            </span>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-lg">
            <button
              onClick={() => setViewMode("canvas")}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                viewMode === "canvas"
                  ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs"
                  : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              Page Canvas
            </button>
            <button
              onClick={() => setViewMode("ocr")}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                viewMode === "ocr"
                  ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs"
                  : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              Raw OCR
            </button>
          </div>
        </div>

        {/* Page Traversal Bar */}
        <div className="flex items-center justify-between bg-slate-50 dark:bg-slate-900/60 px-4 py-2 rounded-xl mb-4 text-xs text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80">
          <div className="flex items-center gap-2">
            <span>Viewing:</span>
            <button
              onClick={() => handlePageStep(-1)}
              disabled={previewPage <= 1}
              className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-30"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <input
              type="number"
              value={previewPage}
              onChange={(e) => setPreviewPage(Number(e.target.value))}
              className="w-14 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-1.5 py-0.5 text-center font-mono font-bold text-xs focus:outline-none"
            />
            <span className="text-slate-400 font-mono">/ {selectedTextbook?.totalPages || 100}</span>
            <button
              onClick={() => handlePageStep(1)}
              disabled={previewPage >= (selectedTextbook?.totalPages || 100)}
              className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-30"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {previewPage >= startPage && previewPage <= endPage ? (
              <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full">
                Inside Target Window
              </span>
            ) : (
              <span className="text-[10px] font-semibold text-slate-400">
                Outside Window
              </span>
            )}
          </div>
        </div>

        {/* Main Canvas View Area */}
        <div className="flex-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100/50 dark:bg-slate-900/50 p-4 flex flex-col justify-center items-center overflow-y-auto min-h-[420px]">
          {viewMode === "canvas" ? (
            /* Rendered Page Mock Canvas */
            <div className="max-w-md w-full bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md border border-slate-200 dark:border-slate-700 space-y-4 font-sans text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-700 text-slate-400 text-[10px] font-mono">
                <span>{selectedTextbook?.code || "NCERT"} • Page {previewPage}</span>
                <span>Section 4.{((previewPage % 5) + 1)}</span>
              </div>

              <div className="space-y-2">
                <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                  {previewPage === 42 || previewPage === 47
                    ? "4.4 Binary Search & Divide and Conquer"
                    : previewPage === 38
                    ? "4.2 Asymptotic Analysis & Big-O Notation"
                    : "4.1 Algorithmic Paradigms & Problem Decomposition"}
                </h4>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  In computer science and discrete mathematics, systematic decomposition requires isolating subproblems of identical invariant characteristics. As problem instances expand asymptotically, computational efficiency depends on logarithmic partition intervals.
                </p>
              </div>

              {/* Highlighted extraction boundary box */}
              <div className="bg-amber-50 dark:bg-amber-950/30 border-2 border-dashed border-amber-400 p-3 rounded-lg space-y-1">
                <div className="flex items-center justify-between text-[10px] text-amber-700 dark:text-amber-300 font-semibold font-mono">
                  <span>[OCR BOUNDARY #1 — High Yield Concept]</span>
                  <span>Conf: 98%</span>
                </div>
                <p className="text-slate-800 dark:text-slate-200 font-mono text-[11px] leading-relaxed">
                  "Binary search algorithm bisects monotonic sequences in O(log n) worst-case time by testing median partition index against search keys."
                </p>
              </div>

              <div className="text-[10px] text-slate-400 font-mono text-center pt-2">
                — End of Page {previewPage} Canvas Snapshot —
              </div>
            </div>
          ) : (
            /* OCR Raw Text Mode */
            <div className="w-full h-full p-4 bg-slate-950 rounded-lg text-slate-200 font-mono text-xs overflow-y-auto leading-relaxed max-h-[460px]">
              <div className="text-slate-500 mb-3 pb-2 border-b border-slate-800 flex justify-between text-[11px]">
                <span>STREAM: RAW OCR BUFFER (Page {previewPage})</span>
                <span>ENC: UTF-8</span>
              </div>
              <pre className="whitespace-pre-wrap font-mono text-[11px] text-emerald-400/90 leading-relaxed">
                {selectedTextbook?.sampleOcrSnippet || "Raw OCR tokens loaded..."}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
