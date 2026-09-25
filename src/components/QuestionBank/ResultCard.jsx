import React from "react";
import { ArrowUpRight, BookOpen, FileQuestion } from "lucide-react";

const SUBJECT_THEME = {
  Physics: "text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/50 border-sky-200/80 dark:border-sky-800/80",
  Chemistry: "text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200/80 dark:border-emerald-800/80",
  Mathematics: "text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/50 border-purple-200/80 dark:border-purple-800/80",
  "Computer Science": "text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 border-amber-200/80 dark:border-amber-800/80"
};

/**
 * ResultCard (Minimalist Edition)
 * Contains ONLY Year, Exam Type, Subject, and a 'Click to view' prompt.
 * No question text or solution glimpses, avoiding cognitive overload.
 */
export default function ResultCard({
  item,
  resultMode = "questions",
  viewMode = "list",
  onClick
}) {
  const isPaper = resultMode === "papers";
  const subjectStyle = SUBJECT_THEME[item.subject] || "text-slate-700 bg-slate-100 border-slate-200";

  // ─── FULL PAPERS CARD ──────────────────────────────────────
  if (isPaper) {
    return (
      <div
        onClick={() => onClick(item)}
        className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-200/90 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 hover:shadow-sm transition-all p-4 cursor-pointer flex items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3 flex-wrap">
          <span className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${subjectStyle}`}>
            {item.subject}
          </span>
          <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
            {item.year}
          </span>
          <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60">
            {item.examType}
          </span>
          {item.totalMarks && (
            <span className="text-xs text-slate-400 font-mono hidden sm:inline">
              • {item.totalMarks} Marks ({item.duration})
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-0.5 transition-transform shrink-0">
          <span>Click to view paper</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </div>
      </div>
    );
  }

  // ─── QUESTION CARD (NO GLIMPSE) ───────────────────────────
  return (
    <div
      onClick={() => onClick(item)}
      className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-200/90 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600 hover:shadow-sm transition-all p-3.5 sm:p-4 cursor-pointer flex items-center justify-between gap-4"
    >
      {/* Essential Metadata Only */}
      <div className="flex items-center gap-2.5 flex-wrap">
        {/* Subject */}
        <span className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${subjectStyle}`}>
          {item.subject}
        </span>

        {/* Year */}
        <span className="px-2 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
          {item.year}
        </span>

        {/* Exam Type */}
        <span className="px-2 py-1 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
          {item.examType}
        </span>

        {/* Format / Marks Tag */}
        {item.marksType && (
          <span className="px-2 py-0.5 rounded text-[11px] font-medium text-slate-500 bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
            {item.marksType} · {item.questionType}
          </span>
        )}
      </div>

      {/* Click to View Prompt */}
      <div className="flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 group-hover:translate-x-0.5 transition-transform shrink-0">
        <span>Click to view</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </div>
    </div>
  );
}
