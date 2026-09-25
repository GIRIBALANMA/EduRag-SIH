import React from "react";
import { FilterX, RotateCcw, ArrowRight, Sparkles } from "lucide-react";

const CATEGORY_LABELS = {
  subject: "Subject",
  year: "Year",
  examType: "Exam Type",
  chapter: "Chapter",
  difficulty: "Difficulty",
  questionType: "Format"
};

/**
 * EmptyResultsState
 * Never a dead end: displays active filter summary,
 * auto-ranked suggestions to relax filters and unlock results,
 * and a clear-all fallback button.
 */
export default function EmptyResultsState({
  filters = {},
  searchQuery = "",
  relaxationSuggestions = [],
  onRemoveFilter,
  onClearSearch,
  onClearAll
}) {
  const filterEntries = Object.entries(filters).flatMap(([k, v]) => (v || []).map((val) => ({ k, val })));

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center max-w-xl mx-auto space-y-6">
      <div className="w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 flex items-center justify-center text-amber-600 dark:text-amber-400 shadow-xs">
        <FilterX className="w-7 h-7" />
      </div>

      <div className="space-y-2">
        <h3 className="font-heading font-semibold text-lg text-slate-900 dark:text-white">
          No questions match your filter combination
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
          {filterEntries.length > 0 ? (
            <span>
              We couldn't find any questions matching all selected criteria:{" "}
              <strong className="text-slate-700 dark:text-slate-300">
                {filterEntries.map((e) => `${CATEGORY_LABELS[e.k] || e.k}: "${e.val}"`).join(", ")}
              </strong>
              {searchQuery && <span> and search "{searchQuery}"</span>}.
            </span>
          ) : (
            <span>No questions matched your search query "{searchQuery}".</span>
          )}
        </p>
      </div>

      {/* Suggested Filter Relaxations (Ranked by result gain) */}
      {relaxationSuggestions.length > 0 && (
        <div className="w-full bg-slate-50 dark:bg-slate-800/60 rounded-xl p-4 border border-slate-200/80 dark:border-slate-700/80 space-y-3">
          <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            <span>Suggested relaxations to find questions:</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {relaxationSuggestions.slice(0, 4).map((sug, idx) => (
              <button
                key={`${sug.facetKey}-${sug.value}-${idx}`}
                type="button"
                onClick={() => {
                  if (sug.isSearch) {
                    onClearSearch();
                  } else {
                    onRemoveFilter(sug.facetKey, sug.value);
                  }
                }}
                className="group flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 text-xs text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-indigo-500 dark:hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-300 shadow-2xs transition-all cursor-pointer"
              >
                <span>
                  Remove {sug.isSearch ? "search" : `${CATEGORY_LABELS[sug.facetKey] || sug.facetKey}: `}
                  <strong>{sug.value}</strong>
                </span>
                <span className="font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.2 rounded">
                  +{sug.gain}
                </span>
                <ArrowRight className="w-3 h-3 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Fallback Clear All */}
      <div>
        <button
          type="button"
          onClick={onClearAll}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium shadow-xs transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset All Filters</span>
        </button>
      </div>
    </div>
  );
}
