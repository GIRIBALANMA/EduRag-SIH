import React from "react";
import { X, RotateCcw } from "lucide-react";

const CATEGORY_LABELS = {
  subject: "Subject",
  year: "Year",
  examType: "Exam",
  chapter: "Chapter",
  difficulty: "Difficulty",
  questionType: "Format"
};

/**
 * ActiveFiltersBar
 * Displays chips for all active filters and searchQuery, each individually removable,
 * plus a "Clear all" button.
 */
export default function ActiveFiltersBar({
  filters = {},
  searchQuery = "",
  onRemoveFilter,
  onClearSearch,
  onClearAll
}) {
  const filterEntries = Object.entries(filters).flatMap(([category, values]) => {
    if (!values || values.length === 0) return [];
    return values.map((val) => ({ category, val }));
  });

  const hasSearch = Boolean(searchQuery.trim());
  const hasFilters = filterEntries.length > 0;

  if (!hasSearch && !hasFilters) return null;

  return (
    <div className="flex items-center flex-wrap gap-2 py-2 px-1 text-xs">
      <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider shrink-0 mr-1">
        Active Filters:
      </span>

      {/* Search Query Chip */}
      {hasSearch && (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-medium">
          <span className="text-slate-400">Search:</span>
          <span className="max-w-[140px] truncate">"{searchQuery}"</span>
          <button
            type="button"
            onClick={onClearSearch}
            className="hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
            title="Remove search filter"
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      )}

      {/* Facet Chips */}
      {filterEntries.map(({ category, val }) => (
        <span
          key={`${category}-${val}`}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/80 text-xs font-medium"
        >
          <span className="text-indigo-400 dark:text-indigo-400/80 font-normal">
            {CATEGORY_LABELS[category] || category}:
          </span>
          <span className="max-w-[160px] truncate">{val}</span>
          <button
            type="button"
            onClick={() => onRemoveFilter(category, val)}
            className="hover:bg-indigo-100 dark:hover:bg-indigo-900/60 rounded-full p-0.5 text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-200 transition-colors"
            title={`Remove ${CATEGORY_LABELS[category] || category}: ${val}`}
          >
            <X className="w-3 h-3" />
          </button>
        </span>
      ))}

      {/* Clear All Button */}
      <button
        type="button"
        onClick={onClearAll}
        className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 ml-1 py-1 px-2 rounded-md hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
      >
        <RotateCcw className="w-3 h-3" />
        Clear all
      </button>
    </div>
  );
}
