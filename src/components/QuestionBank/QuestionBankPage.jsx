import React, { useState, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { SlidersHorizontal, ArrowLeft, RotateCcw, Sparkles } from "lucide-react";
import GuidedIntake from "./GuidedIntake";
import FloatingFilterModal from "./FloatingFilterModal";
import ResultsHeader from "./ResultsHeader";
import ResultsList from "./ResultsList";
import EmptyResultsState from "./EmptyResultsState";
import QuestionDetailDrawer from "./QuestionDetailDrawer";

import {
  QUESTION_BANK_DATA,
  PAPERS_DATA
} from "../../data/questionBankDataset";

import {
  filterItems,
  generateRelaxationSuggestions,
  sortItems
} from "./facetEngine";

/**
 * QuestionBankPage
 * 3-step guided flow (Year -> Exam Type -> Subject) -> Matching Results View.
 * No menu drawer, clean minimalist cards (no glimpses), and a top-right floating filter overlay.
 */
export default function QuestionBankPage({
  courses = [],
  currentCourse,
  onNavigateToCourse,
  onAskQuestionInChat,
  onNavigateToQuiz,
  onSaveToArchive
}) {
  // Whether user has finished the 3-step intake
  const [isConfigured, setIsConfigured] = useState(false);

  // Filter state
  const [filters, setFilters] = useState({
    subject: [],
    year: [],
    examType: [],
    chapter: [],
    difficulty: [],
    questionType: []
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [sort, setSort] = useState("relevance");
  const [viewMode, setViewMode] = useState("list");
  const [resultMode, setResultMode] = useState("questions"); // "questions" | "papers"

  // Modals & Drawer State
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [activeQuestionDetail, setActiveQuestionDetail] = useState(null);

  // ─── 1. COMPLETE GUIDED INTAKE ─────────────────────────────
  const handleIntakeComplete = ({ year, examType, subject }) => {
    setFilters({
      year: year || [],
      examType: examType || [],
      subject: subject || [],
      chapter: [],
      difficulty: [],
      questionType: []
    });
    setSearchQuery("");
    setIsConfigured(true);
  };

  const handleRestartIntake = () => {
    setIsConfigured(false);
  };

  // ─── 2. MATCHED RESULTS COMPUTATION ────────────────────────
  const currentDataset = resultMode === "questions" ? QUESTION_BANK_DATA : PAPERS_DATA;
  const isPaperMode = resultMode === "papers";

  const filteredItems = useMemo(() => {
    return filterItems(currentDataset, filters, searchQuery, isPaperMode);
  }, [currentDataset, filters, searchQuery, isPaperMode]);

  const sortedResults = useMemo(() => {
    return sortItems(filteredItems, sort, searchQuery);
  }, [filteredItems, sort, searchQuery]);

  const totalCount = sortedResults.length;

  const activeFilterCount = useMemo(() => {
    return Object.values(filters).reduce((acc, v) => acc + (v ? v.length : 0), 0) + (searchQuery ? 1 : 0);
  }, [filters, searchQuery]);

  // Relaxation suggestions for empty state
  const relaxationSuggestions = useMemo(() => {
    if (totalCount > 0) return [];
    return generateRelaxationSuggestions(currentDataset, filters, searchQuery, isPaperMode);
  }, [totalCount, currentDataset, filters, searchQuery, isPaperMode]);

  const navigate = useNavigate();

  // ─── 3. HANDLERS ───────────────────────────────────────────
  const handleItemClick = useCallback((item) => {
    if (resultMode === "papers") {
      navigate(`/question-bank/paper/${item.id}`);
    } else {
      setActiveQuestionDetail(item);
    }
  }, [resultMode, navigate]);

  const handleApplyOverlayFilters = (newFilters) => {
    setFilters(newFilters);
  };

  const handleResetFilters = () => {
    setFilters({
      subject: [],
      year: [],
      examType: [],
      chapter: [],
      difficulty: [],
      questionType: []
    });
    setSearchQuery("");
  };

  const handleRemoveSingleFilter = (cat, val) => {
    setFilters((prev) => ({
      ...prev,
      [cat]: (prev[cat] || []).filter((v) => v !== val)
    }));
  };

  // ─── 4. SCREEN 1: 3-STEP GUIDED INTAKE ─────────────────────
  if (!isConfigured) {
    return (
      <div className="flex-1 flex flex-col h-full bg-slate-50/50 dark:bg-slate-950 overflow-y-auto font-sans select-none">
        <div className="max-w-4xl w-full mx-auto px-4 py-8">
          <div className="flex items-center justify-between pb-6 border-b border-slate-200/80 dark:border-slate-800">
            <div>
              <h1 className="font-heading font-bold text-xl sm:text-2xl text-slate-900 dark:text-white">
                Question Bank
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Official CBSE 10-year examination questions and marking schemes.
              </p>
            </div>

            {onNavigateToCourse && (
              <button
                type="button"
                onClick={onNavigateToCourse}
                className="btn-secondary px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
              >
                Study Room
              </button>
            )}
          </div>

          {/* Sequential 3-question flow */}
          <GuidedIntake onComplete={handleIntakeComplete} />
        </div>
      </div>
    );
  }

  // ─── 6. SCREEN 2: MATCHING RESULTS VIEW ────────────────────
  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50/50 dark:bg-slate-950 overflow-y-auto font-sans select-none">
      <div className="max-w-4xl w-full mx-auto px-4 sm:px-8 py-6 space-y-5">
        
        {/* Top Header Bar */}
        <div className="flex items-start sm:items-center justify-between flex-wrap gap-4 pb-3 border-b border-slate-200/80 dark:border-slate-800">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-heading font-bold text-xl sm:text-2xl text-slate-900 dark:text-white">
                Question Bank
              </h1>

              {/* Active Criteria Chips */}
              <div className="flex items-center gap-1.5 flex-wrap ml-1">
                {filters.year?.map((y) => (
                  <span key={y} className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                    {y}
                  </span>
                ))}
                {filters.examType?.map((et) => (
                  <span key={et} className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300">
                    {et}
                  </span>
                ))}
                {filters.subject?.map((s) => (
                  <span key={s} className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={handleRestartIntake}
              className="inline-flex items-center gap-1 text-xs text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Change selection (Start over)</span>
            </button>
          </div>

          {/* Top-Right Action Controls */}
          <div className="flex items-center gap-2">
            {/* FLOATING FILTER BUTTON */}
            <button
              type="button"
              onClick={() => setIsFilterModalOpen(true)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 text-xs font-semibold shadow-xs hover:border-indigo-400 transition-all cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-indigo-600 text-white text-[10px] flex items-center justify-center font-bold">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {onNavigateToCourse && (
              <button
                type="button"
                onClick={onNavigateToCourse}
                className="btn-secondary px-3 py-2 rounded-xl text-xs font-medium cursor-pointer"
              >
                Study Room
              </button>
            )}
          </div>
        </div>

        {/* Results Controls: Mode Toggle, Count & Sort */}
        <ResultsHeader
          totalCount={totalCount}
          resultMode={resultMode}
          onResultModeChange={setResultMode}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          sort={sort}
          onSortChange={setSort}
          onOpenMobileFilters={() => setIsFilterModalOpen(true)}
          activeFilterCount={activeFilterCount}
        />

        {/* Results List or Empty State */}
        {totalCount === 0 ? (
          <EmptyResultsState
            filters={filters}
            searchQuery={searchQuery}
            relaxationSuggestions={relaxationSuggestions}
            onRemoveFilter={handleRemoveSingleFilter}
            onClearSearch={() => setSearchQuery("")}
            onClearAll={handleResetFilters}
          />
        ) : (
          <ResultsList
            items={sortedResults}
            resultMode={resultMode}
            viewMode={viewMode}
            onItemClick={handleItemClick}
          />
        )}
      </div>

      {/* Floating Filter Overlay Modal */}
      <FloatingFilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        currentFilters={filters}
        totalMatches={totalCount}
        onApplyFilters={handleApplyOverlayFilters}
        onResetFilters={handleResetFilters}
      />

      {/* Slide-over Question Detail Drawer */}
      <QuestionDetailDrawer
        question={activeQuestionDetail}
        isOpen={Boolean(activeQuestionDetail)}
        onClose={() => setActiveQuestionDetail(null)}
        onSaveToArchive={onSaveToArchive}
        onPracticeSimilar={onNavigateToQuiz ? () => onNavigateToQuiz(activeQuestionDetail) : null}
        onAskInChat={onAskQuestionInChat}
      />
    </div>
  );
}
