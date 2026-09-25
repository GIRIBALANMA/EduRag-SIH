import React from "react";
import { FileQuestion, BookOpen, LayoutList, LayoutGrid, SlidersHorizontal, ArrowUpDown } from "lucide-react";

/**
 * ResultsHeader
 * Displays count, result mode toggle (questions vs papers), view toggle (list vs grid),
 * sort dropdown, and mobile filter trigger.
 */
export default function ResultsHeader({
  totalCount = 0,
  resultMode = "questions",
  onResultModeChange,
  viewMode = "list",
  onViewModeChange,
  sort = "relevance",
  onSortChange,
  onOpenMobileFilters,
  activeFilterCount = 0
}) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-slate-200/80 dark:border-slate-800">
      {/* Left: Mode Toggle & Count */}
      <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
        {/* Result Mode Switcher (Questions vs Papers) */}
        <div className="inline-flex p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 text-xs font-medium">
          <button
            type="button"
            onClick={() => onResultModeChange("questions")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all ${
              resultMode === "questions"
                ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs font-semibold"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <FileQuestion className="w-3.5 h-3.5" />
            <span>Questions</span>
          </button>
          <button
            type="button"
            onClick={() => onResultModeChange("papers")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all ${
              resultMode === "papers"
                ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs font-semibold"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Full Papers</span>
          </button>
        </div>

        {/* Total Count */}
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
          <strong className="text-slate-900 dark:text-white font-semibold">{totalCount}</strong>{" "}
          {resultMode === "questions"
            ? totalCount === 1 ? "question matched" : "questions matched"
            : totalCount === 1 ? "paper matched" : "papers matched"}
        </span>
      </div>

      {/* Right: Controls (Mobile Filter, Sort, View Toggle) */}
      <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
        {/* Mobile Filter Button */}
        <button
          type="button"
          onClick={onOpenMobileFilters}
          className="lg:hidden flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
          <span>Filters</span>
          {activeFilterCount > 0 && (
            <span className="w-4 h-4 rounded-full bg-indigo-600 text-white text-[10px] flex items-center justify-center font-bold">
              {activeFilterCount}
            </span>
          )}
        </button>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/60 px-2.5 py-1.5 rounded-lg border border-slate-200/80 dark:border-slate-700/80">
          <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="hidden md:inline">Sort:</span>
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            className="bg-transparent text-slate-800 dark:text-slate-200 font-medium text-xs focus:outline-hidden cursor-pointer"
          >
            <option value="relevance" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">
              Relevance
            </option>
            <option value="newest" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">
              Newest Exam Year
            </option>
            <option value="most_attempted" className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">
              Most Attempted
            </option>
          </select>
        </div>

        {/* View Mode Switcher (List vs Grid) */}
        <div className="flex items-center rounded-lg bg-slate-100 dark:bg-slate-800/80 p-0.5 border border-slate-200/60 dark:border-slate-700/60">
          <button
            type="button"
            onClick={() => onViewModeChange("list")}
            title="List view"
            className={`p-1.5 rounded-md transition-colors ${
              viewMode === "list"
                ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs"
                : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            <LayoutList className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange("grid")}
            title="Grid view"
            className={`p-1.5 rounded-md transition-colors ${
              viewMode === "grid"
                ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs"
                : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
