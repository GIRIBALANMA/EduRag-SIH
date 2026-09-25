import React from "react";
import { Filter, RotateCcw, X } from "lucide-react";
import FacetGroup from "./FacetGroup";
import { SUBJECT_CHAPTER_MAP } from "../../data/questionBankDataset";

const SUBJECTS = ["Physics", "Chemistry", "Mathematics", "Computer Science"];
const YEARS = ["2024", "2023", "2022", "2021", "2020"];
const EXAM_TYPES = ["Board Exam", "Sample Paper", "Periodic Assessment", "Competitive Prep"];
const DIFFICULTIES = ["Easy", "Medium", "Hard"];
const QUESTION_TYPES = ["MCQ", "Short Answer", "Long Answer", "Numerical"];

/**
 * FacetRail
 * Left-side navigation rail hosting progressive faceted filtering.
 */
export default function FacetRail({
  filters = {},
  facetCounts = {},
  resultMode = "questions",
  onToggleFilter,
  onClearGroup,
  onClearAll,
  isMobileOpen = false,
  onCloseMobile
}) {
  const hasActiveFilters = Object.values(filters).some((v) => v && v.length > 0);

  // Cascading Chapter calculation
  const selectedSubjects = filters.subject || [];
  const isChapterDisabled = selectedSubjects.length === 0;
  const availableChapters = isChapterDisabled
    ? []
    : selectedSubjects.flatMap((s) => SUBJECT_CHAPTER_MAP[s] || []);

  const content = (
    <div className="flex flex-col h-full">
      {/* Rail Header */}
      <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <span className="font-heading font-semibold text-sm text-slate-900 dark:text-white">
            Filter Bank
          </span>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearAll}
            className="flex items-center gap-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Accordion Facet Groups */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-1 divide-y divide-slate-100 dark:divide-slate-800/60">
        {/* 1. Subject */}
        <FacetGroup
          facetKey="subject"
          label="Subject"
          options={SUBJECTS}
          counts={facetCounts.subject || {}}
          selectedValues={filters.subject || []}
          defaultOpen={true}
          onToggle={onToggleFilter}
          onClearGroup={onClearGroup}
        />

        {/* 2. Chapter / Lesson (Cascading: depends on Subject) */}
        {resultMode === "questions" && (
          <FacetGroup
            facetKey="chapter"
            label="Chapter / Lesson"
            options={availableChapters}
            counts={facetCounts.chapter || {}}
            selectedValues={filters.chapter || []}
            defaultOpen={!isChapterDisabled}
            isCascading={true}
            isDisabled={isChapterDisabled}
            disabledHint="Select a subject to filter by chapter"
            onToggle={onToggleFilter}
            onClearGroup={onClearGroup}
          />
        )}

        {/* 3. Year */}
        <FacetGroup
          facetKey="year"
          label="Examination Year"
          options={YEARS}
          counts={facetCounts.year || {}}
          selectedValues={filters.year || []}
          defaultOpen={false}
          onToggle={onToggleFilter}
          onClearGroup={onClearGroup}
        />

        {/* 4. Exam Type */}
        <FacetGroup
          facetKey="examType"
          label="Exam Type"
          options={EXAM_TYPES}
          counts={facetCounts.examType || {}}
          selectedValues={filters.examType || []}
          defaultOpen={false}
          onToggle={onToggleFilter}
          onClearGroup={onClearGroup}
        />

        {/* 5. Difficulty (Only applies to individual questions) */}
        {resultMode === "questions" && (
          <FacetGroup
            facetKey="difficulty"
            label="Difficulty"
            options={DIFFICULTIES}
            counts={facetCounts.difficulty || {}}
            selectedValues={filters.difficulty || []}
            defaultOpen={false}
            onToggle={onToggleFilter}
            onClearGroup={onClearGroup}
          />
        )}

        {/* 6. Question Type (Only applies to individual questions) */}
        {resultMode === "questions" && (
          <FacetGroup
            facetKey="questionType"
            label="Question Format"
            options={QUESTION_TYPES}
            counts={facetCounts.questionType || {}}
            selectedValues={filters.questionType || []}
            defaultOpen={false}
            onToggle={onToggleFilter}
            onClearGroup={onClearGroup}
          />
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Rail */}
      <aside className="hidden lg:block w-64 shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200/80 dark:border-slate-800 p-4 h-full overflow-hidden">
        {content}
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative ml-auto w-full max-w-xs bg-white dark:bg-slate-900 p-5 shadow-2xl flex flex-col h-full z-10">
            <div className="flex justify-end pb-2">
              <button
                type="button"
                onClick={onCloseMobile}
                className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {content}
          </div>
        </div>
      )}
    </>
  );
}
