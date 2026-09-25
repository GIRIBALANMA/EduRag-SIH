import React from "react";
import { BookOpen, FileText, Lightbulb } from "lucide-react";

/**
 * CitationWhiteBoxArea
 * Focused Citation, Explanation & Formula Breakdown Panel.
 * Placed in the right column of the assistant response bubble.
 */
export default function CitationWhiteBoxArea({ msg, activePreview, onSelectCitation }) {
  if (!activePreview) return null;

  const isCitation = activePreview.type === "citation";
  const isFormula = activePreview.type === "formula";
  const data = activePreview.data;

  // Resolve Citated Material Path (e.g., NCERT Physics Part 1 > Chapter 6 > Section 6.4)
  const materialPath = data?.contextHeader || (
    data?.book && data?.chapter
      ? `${data.book} › ${data.chapter}`
      : data?.chapter || data?.book || "Curriculum Material"
  );

  // Resolve Page Number
  const pageDisplay = data?.page
    ? (String(data.page).startsWith("Page") || String(data.page).startsWith("pg") ? data.page : `Page ${data.page}`)
    : (activePreview.citeNum && msg?.citations?.find((c) => c.id === activePreview.citeNum)?.page
        ? `Page ${msg.citations.find((c) => c.id === activePreview.citeNum).page}`
        : null);

  return (
    <div className="w-full min-[860px]:w-[285px] lg:w-[320px] xl:w-[360px] 2xl:w-[400px] shrink-0 sticky top-2 self-start animate-entrance">
      {/* Evidence Inspector Card with Thin Blue Border (Zero Glow Effects) */}
      <div className="bg-white dark:bg-[#1C1D1F] rounded-2xl p-4 sm:p-4.5 border border-blue-500 dark:border-blue-400 shadow-none space-y-3 transition-all text-left">
        
        {/* ─── 1. Citated Material Path & Page Number Header ─── */}
        <div className="space-y-1.5 pb-0.5 border-b border-slate-100 dark:border-white/5">
          <div className="flex items-center justify-between gap-2">
            {/* Citated Material Path */}
            <div className="flex items-center gap-1.5 min-w-0 text-slate-500 dark:text-slate-400 text-[11px] font-mono leading-tight">
              <BookOpen className="w-3.5 h-3.5 text-blue-500 shrink-0" />
              <span className="truncate font-medium" title={materialPath}>
                {materialPath}
              </span>
            </div>

            {/* Page Number Badge */}
            {pageDisplay && (
              <span className="shrink-0 px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-mono text-[11px] font-bold border border-blue-200/60 dark:border-blue-800/50">
                {pageDisplay}
              </span>
            )}
          </div>
        </div>

        {/* ─── 2. Compact Page Numbers Switcher (No 'Evidence:' label) ─── */}
        {msg?.citations && msg.citations.length > 0 && (
          <div className="flex items-center gap-1.5 p-1 rounded-lg bg-slate-100/80 dark:bg-white/[0.05] overflow-x-auto">
            {msg.citations.map((c) => {
              const isSelected = isCitation && activePreview.citeNum === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectCitation(c.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-mono text-[10.5px] font-bold transition-all cursor-pointer shrink-0 ${
                    isSelected
                      ? "bg-blue-600 text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-200/80 dark:hover:bg-white/10"
                  }`}
                  title={`Jump to Page ${c.page || "N/A"}`}
                >
                  <FileText className="w-3 h-3" />
                  <span>Pg. {c.page}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* ─── 3. Content Area: Explanations & Formula Breakdowns ─── */}
        {isCitation ? (
          <div className="space-y-2.5">
            {/* Textbook Explanation */}
            <div className="space-y-1">
              <span className="text-[10.5px] font-heading font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">
                Textbook Explanation
              </span>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#252525] border border-slate-200/70 dark:border-white/10 text-[12.5px] text-slate-800 dark:text-slate-200 leading-[1.65] font-sans">
                {data?.fullText || data?.excerpt || "Textbook explanation passage grounded in curriculum standard."}
              </div>
            </div>

            {/* Associated Formula (if applicable) */}
            {data?.formula && (
              <div className="p-2.5 rounded-xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200/60 dark:border-blue-800/40 text-center font-mono text-xs font-semibold text-blue-700 dark:text-blue-300">
                {data.formula}
              </div>
            )}
          </div>
        ) : isFormula ? (
          <div className="space-y-3">
            {/* Formula Title */}
            <div>
              <span className="text-xs font-heading font-bold text-slate-900 dark:text-white block">
                {data?.title || data?.name || "Formula Breakdown"}
              </span>
              {data?.chapter && (
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  {data.chapter}
                </span>
              )}
            </div>

            {/* Clean Math Equation Display */}
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#252525] border border-slate-200/80 dark:border-white/10 font-mono text-center text-sm font-semibold text-blue-700 dark:text-blue-300 tracking-wide">
              {data?.formula || activePreview.formula}
            </div>

            {/* Formula Explanation / Description */}
            {data?.description && (
              <div className="text-[12px] text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
                {data.description}
              </div>
            )}

            {/* Governing Variables Breakdown */}
            {data?.variables && data.variables.length > 0 && (
              <div className="space-y-1.5">
                <span className="text-[10.5px] font-heading font-semibold text-slate-500 dark:text-slate-400 block uppercase tracking-wider">
                  Variables Breakdown
                </span>
                <div className="space-y-1">
                  {data.variables.map((v, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-1.5 rounded-lg bg-slate-100/80 dark:bg-white/[0.04] text-[11px] font-mono"
                    >
                      <span className="font-bold text-blue-600 dark:text-blue-400">{v.symbol}</span>
                      <span className="text-slate-700 dark:text-slate-300 font-sans text-[11px]">{v.name}</span>
                      <span className="text-slate-500 dark:text-slate-400 text-[10px]">{v.unit}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Application Note */}
            {data?.examTip && (
              <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/40 text-[11.5px] text-amber-900 dark:text-amber-200 leading-relaxed font-sans">
                <div className="flex items-center gap-1 font-heading font-bold text-[10px] uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-0.5">
                  <Lightbulb className="w-3 h-3 text-amber-600 shrink-0" />
                  Application Note
                </div>
                {data.examTip}
              </div>
            )}
          </div>
        ) : (
          /* Keyword / Concept View */
          <div className="space-y-2.5">
            <div>
              <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                {data?.term || activePreview.term}
              </h4>
              {data?.chapter && (
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block mt-0.5">
                  {data.chapter}
                </span>
              )}
            </div>

            {/* Concept Explanation */}
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#252525] border border-slate-200/70 dark:border-white/10 text-[12.5px] text-slate-800 dark:text-slate-200 leading-[1.65] font-sans">
              {data?.explanation || data?.definition}
            </div>

            {/* Associated Formula if any */}
            {data?.formula && (
              <div className="p-2.5 rounded-xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200/60 dark:border-blue-800/40 text-center font-mono text-xs font-semibold text-blue-700 dark:text-blue-300">
                {data.formula}
              </div>
            )}

            {/* Key Concept Note */}
            {data?.cbseKey && (
              <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/40 text-[11px] text-amber-900 dark:text-amber-200 leading-relaxed font-sans">
                <div className="flex items-center gap-1 font-heading font-bold text-[10px] uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-0.5">
                  <Lightbulb className="w-3 h-3 text-amber-600 shrink-0" />
                  Key Concept
                </div>
                {data.cbseKey}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
