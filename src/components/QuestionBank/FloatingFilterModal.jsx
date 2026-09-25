import React, { useState, useMemo } from "react";
import { X, SlidersHorizontal, Check, RotateCcw } from "lucide-react";
import { SUBJECT_CHAPTER_MAP } from "../../data/questionBankDataset";

const YEARS = ["2024", "2023", "2022", "2021", "2020"];
const EXAM_TYPES = ["Board Exam", "Sample Paper", "Periodic Assessment", "Competitive Prep"];
const SUBJECTS = ["Physics", "Chemistry", "Mathematics", "Computer Science"];
const DIFFICULTIES = ["Easy", "Medium", "Hard"];
const QUESTION_TYPES = ["MCQ", "Short Answer", "Long Answer", "Numerical"];

/**
 * FloatingFilterModal
 * Floating overlay modal for fine-tuning question filters without a permanent side drawer.
 */
export default function FloatingFilterModal({
  isOpen = false,
  onClose,
  currentFilters = {},
  totalMatches = 0,
  onApplyFilters,
  onResetFilters
}) {
  const [tempFilters, setTempFilters] = useState(currentFilters);

  const selectedSubjects = tempFilters.subject || [];
  const availableChapters = useMemo(() => {
    if (selectedSubjects.length > 0) {
      return selectedSubjects.flatMap((s) => SUBJECT_CHAPTER_MAP[s] || []);
    }
    return Object.values(SUBJECT_CHAPTER_MAP).flat();
  }, [selectedSubjects]);

  if (!isOpen) return null;

  const toggleOption = (category, value) => {
    setTempFilters((prev) => {
      const list = prev[category] || [];
      const exists = list.includes(value);
      return {
        ...prev,
        [category]: exists ? list.filter((v) => v !== value) : [...list, value]
      };
    });
  };

  const handleApply = () => {
    onApplyFilters(tempFilters);
    onClose();
  };

  const handleReset = () => {
    const empty = {
      subject: [],
      year: [],
      examType: [],
      chapter: [],
      difficulty: [],
      questionType: []
    };
    setTempFilters(empty);
    onResetFilters();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/45 backdrop-blur-xs transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* Floating Card Container */}
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[85vh] z-10 animate-fade-in">
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <h3 className="font-heading font-semibold text-base text-slate-900 dark:text-white">
              Filter Questions
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body: Filter Categories */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5 text-xs">
          {/* 1. Subject */}
          <div className="space-y-2">
            <span className="font-semibold uppercase tracking-wider text-slate-400 text-[11px]">
              Subject
            </span>
            <div className="flex flex-wrap gap-2">
              {SUBJECTS.map((s) => {
                const isSelected = (tempFilters.subject || []).includes(s);
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => toggleOption("subject", s)}
                    className={`px-3 py-1.5 rounded-lg border font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                      isSelected
                        ? "bg-indigo-50/80 dark:bg-indigo-950/40 border-indigo-500 dark:border-indigo-400 text-indigo-950 dark:text-indigo-100 shadow-xs ring-1 ring-indigo-500/30"
                        : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    {isSelected && (
                      <div className="w-3.5 h-3.5 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
                        <Check className="w-2 h-2 stroke-[3]" />
                      </div>
                    )}
                    <span>{s}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Chapter / Lesson */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold uppercase tracking-wider text-slate-400 text-[11px]">
                Chapter / Lesson
              </span>
              {selectedSubjects.length > 0 && (
                <span className="text-[11px] text-indigo-600 dark:text-indigo-400 font-medium">
                  {selectedSubjects.join(", ")}
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto pr-1">
              {availableChapters.map((ch) => {
                const isSelected = (tempFilters.chapter || []).includes(ch);
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => toggleOption("chapter", ch)}
                    className={`px-3 py-1.5 rounded-lg border font-medium text-xs transition-all flex items-center gap-1.5 cursor-pointer text-left ${
                      isSelected
                        ? "bg-indigo-50/80 dark:bg-indigo-950/40 border-indigo-500 dark:border-indigo-400 text-indigo-950 dark:text-indigo-100 shadow-xs ring-1 ring-indigo-500/30"
                        : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    {isSelected && (
                      <div className="w-3.5 h-3.5 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
                        <Check className="w-2 h-2 stroke-[3]" />
                      </div>
                    )}
                    <span>{ch}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Examination Year */}
          <div className="space-y-2">
            <span className="font-semibold uppercase tracking-wider text-slate-400 text-[11px]">
              Examination Year
            </span>
            <div className="flex flex-wrap gap-2">
              {YEARS.map((y) => {
                const isSelected = (tempFilters.year || []).includes(y);
                return (
                  <button
                    key={y}
                    type="button"
                    onClick={() => toggleOption("year", y)}
                    className={`px-3 py-1.5 rounded-lg border font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                      isSelected
                        ? "bg-indigo-50/80 dark:bg-indigo-950/40 border-indigo-500 dark:border-indigo-400 text-indigo-950 dark:text-indigo-100 shadow-xs ring-1 ring-indigo-500/30"
                        : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    {isSelected && (
                      <div className="w-3.5 h-3.5 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
                        <Check className="w-2 h-2 stroke-[3]" />
                      </div>
                    )}
                    <span>{y}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Exam Type */}
          <div className="space-y-2">
            <span className="font-semibold uppercase tracking-wider text-slate-400 text-[11px]">
              Exam Type
            </span>
            <div className="flex flex-wrap gap-2">
              {EXAM_TYPES.map((et) => {
                const isSelected = (tempFilters.examType || []).includes(et);
                return (
                  <button
                    key={et}
                    type="button"
                    onClick={() => toggleOption("examType", et)}
                    className={`px-3 py-1.5 rounded-lg border font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                      isSelected
                        ? "bg-indigo-50/80 dark:bg-indigo-950/40 border-indigo-500 dark:border-indigo-400 text-indigo-950 dark:text-indigo-100 shadow-xs ring-1 ring-indigo-500/30"
                        : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    {isSelected && (
                      <div className="w-3.5 h-3.5 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
                        <Check className="w-2 h-2 stroke-[3]" />
                      </div>
                    )}
                    <span>{et}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Difficulty */}
          <div className="space-y-2">
            <span className="font-semibold uppercase tracking-wider text-slate-400 text-[11px]">
              Difficulty
            </span>
            <div className="flex flex-wrap gap-2">
              {DIFFICULTIES.map((d) => {
                const isSelected = (tempFilters.difficulty || []).includes(d);
                return (
                  <button
                    key={d}
                    type="button"
                    onClick={() => toggleOption("difficulty", d)}
                    className={`px-3 py-1.5 rounded-lg border font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                      isSelected
                        ? "bg-indigo-50/80 dark:bg-indigo-950/40 border-indigo-500 dark:border-indigo-400 text-indigo-950 dark:text-indigo-100 shadow-xs ring-1 ring-indigo-500/30"
                        : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    {isSelected && (
                      <div className="w-3.5 h-3.5 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
                        <Check className="w-2 h-2 stroke-[3]" />
                      </div>
                    )}
                    <span>{d}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5. Question Format */}
          <div className="space-y-2">
            <span className="font-semibold uppercase tracking-wider text-slate-400 text-[11px]">
              Question Format
            </span>
            <div className="flex flex-wrap gap-2">
              {QUESTION_TYPES.map((qt) => {
                const isSelected = (tempFilters.questionType || []).includes(qt);
                return (
                  <button
                    key={qt}
                    type="button"
                    onClick={() => toggleOption("questionType", qt)}
                    className={`px-3 py-1.5 rounded-lg border font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                      isSelected
                        ? "bg-indigo-50/80 dark:bg-indigo-950/40 border-indigo-500 dark:border-indigo-400 text-indigo-950 dark:text-indigo-100 shadow-xs ring-1 ring-indigo-500/30"
                        : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    {isSelected && (
                      <div className="w-3.5 h-3.5 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
                        <Check className="w-2 h-2 stroke-[3]" />
                      </div>
                    )}
                    <span>{qt}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleApply}
              className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
