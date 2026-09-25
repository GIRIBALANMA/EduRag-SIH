import React, { useState } from "react";
import { X, Eye, EyeOff, Bookmark, BookmarkCheck, Sparkles, MessageSquare, BookOpen, CheckCircle2 } from "lucide-react";

const DIFFICULTY_THEME = {
  Easy: "text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800",
  Medium: "text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800",
  Hard: "text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800"
};

/**
 * QuestionDetailDrawer
 * Slide-over drawer (right desktop / bottom sheet mobile).
 * Shows question, "Show Answer" toggle, marking scheme breakdown, and actions.
 */
export default function QuestionDetailDrawer({
  question,
  isOpen,
  onClose,
  onSaveToArchive,
  onPracticeSimilar,
  onAskInChat
}) {
  const [showAnswer, setShowAnswer] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  if (!isOpen || !question) return null;

  const diffStyle = DIFFICULTY_THEME[question.difficulty] || "text-slate-700 bg-slate-100 border-slate-200";

  const handleArchiveClick = () => {
    setIsSaved(!isSaved);
    if (onSaveToArchive) {
      onSaveToArchive({
        id: `arch-${question.id}`,
        question: question.question,
        answer: question.solutionSummary,
        subject: question.subject,
        unit: question.unit,
        lesson: question.chapter,
        savedAt: new Date().toISOString(),
        isStarred: true
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/45 backdrop-blur-xs transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* Slide-over Drawer */}
      <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 shadow-2xl flex flex-col h-full z-10 animate-slide-in border-l border-slate-200 dark:border-slate-800">
        {/* Drawer Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4 shrink-0">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/80">
                {question.subject}
              </span>
              <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                {question.year}
              </span>
              <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                {question.marksType}
              </span>
              <span className={`px-2 py-0.5 rounded-md text-xs font-medium border ${diffStyle}`}>
                {question.difficulty}
              </span>
            </div>

            <div className="text-xs text-slate-400 font-medium">
              {question.chapter}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Close drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Question Text */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Examination Question
            </h4>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 font-heading text-sm sm:text-base text-slate-900 dark:text-slate-100 leading-relaxed select-text whitespace-pre-line">
              {question.question}
            </div>
          </div>

          {/* Show Answer Toggle */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/50">
            <div className="text-xs text-slate-600 dark:text-slate-300">
              <strong>Self-assessment mode:</strong> Reveal model solution and grading scheme.
            </div>
            <button
              type="button"
              onClick={() => setShowAnswer(!showAnswer)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 text-xs font-semibold shadow-xs hover:bg-indigo-50 dark:hover:bg-indigo-950/60 transition-colors cursor-pointer shrink-0"
            >
              {showAnswer ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>Hide Answer</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>Show Answer</span>
                </>
              )}
            </button>
          </div>

          {/* Answer & Step-by-Step Marking Scheme (Revealed on toggle) */}
          {showAnswer ? (
            <div className="space-y-5 animate-fade-in">
              {/* Solution Summary */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Model Answer Summary
                </h4>
                <div className="p-4 rounded-xl bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-900/60 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line select-text">
                  {question.solutionSummary}
                </div>
              </div>

              {/* Step-by-Step Official Marking Scheme */}
              {question.markingScheme && question.markingScheme.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Official Step-by-Step Marking Scheme
                  </h4>
                  <div className="space-y-2">
                    {question.markingScheme.map((item, idx) => (
                      <div
                        key={`step-${idx}`}
                        className="flex items-start justify-between gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 text-xs"
                      >
                        <span className="text-slate-700 dark:text-slate-300 flex-1 leading-relaxed">
                          <strong className="text-slate-900 dark:text-white mr-1.5">Step {idx + 1}:</strong>
                          {item.step}
                        </span>
                        <span className="shrink-0 font-mono font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-200/60 dark:border-indigo-800">
                          {item.marks} {item.marks === 1 ? "Mark" : "Marks"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* NCERT Reference */}
              {question.ncertReference && (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-slate-100 dark:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-400 border border-slate-200/80 dark:border-slate-700">
                  <BookOpen className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span>
                    <strong>Curriculum Citation:</strong> {question.ncertReference}
                  </span>
                </div>
              )}
            </div>
          ) : (
            <div className="py-8 text-center text-slate-400 text-xs italic border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
              Answer is hidden. Test your recall first, then click "Show Answer" to inspect the grading breakdown.
            </div>
          )}
        </div>

        {/* Drawer Footer Actions */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex items-center justify-between flex-wrap gap-2 shrink-0">
          <button
            type="button"
            onClick={handleArchiveClick}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              isSaved
                ? "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800"
                : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-slate-300"
            }`}
          >
            {isSaved ? (
              <>
                <BookmarkCheck className="w-4 h-4 text-emerald-600" />
                <span>Saved to Archive</span>
              </>
            ) : (
              <>
                <Bookmark className="w-4 h-4 text-slate-400" />
                <span>Add to Archive</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-2">
            {onAskInChat && (
              <button
                type="button"
                onClick={() => onAskInChat(question.question, question.subject)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 text-xs font-semibold transition-all cursor-pointer shadow-2xs"
              >
                <MessageSquare className="w-3.5 h-3.5 text-indigo-500" />
                <span>Ask in Chat</span>
              </button>
            )}

            {onPracticeSimilar && (
              <button
                type="button"
                onClick={() => onPracticeSimilar(question)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Practice Similar</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
