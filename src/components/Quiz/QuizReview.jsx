import React, { useState, useMemo } from "react";
import {
  CheckCircle2,
  AlertCircle,
  Flag,
  ChevronLeft,
  Send,
  HelpCircle,
  Clock,
  ArrowRight
} from "lucide-react";

export default function QuizReview({
  questions = [],
  answers = {},
  flagged = {},
  lastViewedIndex = 0,
  config = {},
  onJumpToQuestion,
  onBackToRunner,
  onSubmitQuiz
}) {
  const [showUnansweredConfirm, setShowUnansweredConfirm] = useState(false);

  // Compute status counts
  const summary = useMemo(() => {
    let answeredCount = 0;
    let unansweredCount = 0;
    let flaggedCount = 0;

    questions.forEach((_, idx) => {
      const ans = answers[idx];
      const isAns =
        ans !== undefined &&
        ans !== null &&
        (Array.isArray(ans) ? ans.length > 0 : String(ans).trim() !== "");

      if (isAns) answeredCount++;
      else unansweredCount++;

      if (flagged[idx]) flaggedCount++;
    });

    return { answeredCount, unansweredCount, flaggedCount };
  }, [questions, answers, flagged]);

  const handleSubmitClick = () => {
    if (summary.unansweredCount > 0) {
      setShowUnansweredConfirm(true);
    } else {
      onSubmitQuiz();
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto py-6 px-4 sm:px-8 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border/80">
        <div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-accent/10 text-accent uppercase tracking-wider">
            Screen 3 • Final Verification
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight mt-2">
            Review Questions Before Submitting
          </h1>
          <p className="text-sm text-muted mt-1">
            Tap any question row to jump back and adjust your response before finalizing your grade.
          </p>
        </div>

        {/* Summary Stat Pills */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="px-3 py-1.5 rounded-xl bg-verified/10 border border-verified/30 text-verified text-xs font-bold flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{summary.answeredCount} Answered</span>
          </div>
          {summary.unansweredCount > 0 && (
            <div className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-xs font-bold flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{summary.unansweredCount} Unanswered</span>
            </div>
          )}
          {summary.flaggedCount > 0 && (
            <div className="px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-700 dark:text-purple-300 text-xs font-bold flex items-center gap-1.5">
              <Flag className="w-3.5 h-3.5 fill-purple-500" />
              <span>{summary.flaggedCount} Flagged</span>
            </div>
          )}
        </div>
      </div>

      {/* Scrollable Questions List */}
      <div className="mt-6 space-y-3">
        {questions.map((q, idx) => {
          const ans = answers[idx];
          const isAns =
            ans !== undefined &&
            ans !== null &&
            (Array.isArray(ans) ? ans.length > 0 : String(ans).trim() !== "");
          const isFlg = Boolean(flagged[idx]);

          return (
            <div
              key={q.id || idx}
              data-testid={`review-row-${idx + 1}`}
              onClick={() => onJumpToQuestion(idx)}
              className="p-4 rounded-xl border border-border/80 bg-surface hover:bg-surface-hover transition-all cursor-pointer flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5 min-w-0 flex-1">
                <span className="w-8 h-8 rounded-lg bg-surface-soft border border-border text-xs font-bold text-ink shrink-0 flex items-center justify-center group-hover:border-accent group-hover:text-accent transition-colors">
                  {idx + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-ink truncate group-hover:text-accent transition-colors">
                    {q.question}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-muted mt-0.5">
                    <span>{q.subject}</span>
                    <span>•</span>
                    <span>{q.difficulty}</span>
                    <span className="capitalize">{q.type === "multiple" ? "Multi-select" : q.type === "short" ? "Short Answer" : "MCQ"}</span>
                    <span>•</span>
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">{q.marks || 1}M</span>
                  </div>
                </div>
              </div>

              {/* Status Badges */}
              <div className="flex items-center gap-2 shrink-0">
                {isFlg && (
                  <span className="px-2.5 py-1 rounded-md bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 text-xs font-semibold border border-purple-200 dark:border-purple-800 flex items-center gap-1">
                    <Flag className="w-3 h-3 fill-purple-500 text-purple-500" />
                    <span className="hidden sm:inline">Flagged</span>
                  </span>
                )}

                {isAns ? (
                  <span className="px-2.5 py-1 rounded-md bg-verified/10 text-verified text-xs font-bold border border-verified/30 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Answered</span>
                  </span>
                ) : (
                  <span className="px-2.5 py-1 rounded-md bg-muted/10 text-muted text-xs font-medium border border-border flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>Unanswered</span>
                  </span>
                )}

                <ArrowRight className="w-4 h-4 text-muted/50 group-hover:text-accent group-hover:translate-x-0.5 transition-all" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Actions Bar (Fixed/Sticky) */}
      <div className="mt-8 pt-6 border-t border-border/80 flex items-center justify-between gap-4">
        <button
          type="button"
          data-testid="btn-back-to-questions"
          onClick={() => onBackToRunner(lastViewedIndex)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-surface text-sm font-semibold text-ink hover:bg-surface-hover transition-colors shadow-xs"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Questions</span>
        </button>

        <button
          type="button"
          data-testid="btn-submit-quiz-final"
          onClick={handleSubmitClick}
          className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-accent text-white text-sm font-bold hover:bg-accent/90 shadow-md hover:shadow-lg active:scale-98 transition-all"
        >
          <span>Submit Quiz</span>
          <Send className="w-4 h-4" />
        </button>
      </div>

      {/* Unanswered Questions Confirm Dialog */}
      {showUnansweredConfirm && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-surface rounded-2xl border border-border max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-500/15 flex items-center justify-center text-amber-600">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-ink">Incomplete Submission</h3>
                <p className="text-xs text-muted">
                  {summary.unansweredCount} question{summary.unansweredCount > 1 ? "s are" : " is"} currently unanswered.
                </p>
              </div>
            </div>

            <p className="text-sm text-muted leading-relaxed">
              Unanswered questions will be recorded with zero marks. Are you ready to submit anyway, or would you like to review them first?
            </p>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-border/60">
              <button
                type="button"
                data-testid="btn-dialog-go-back"
                onClick={() => setShowUnansweredConfirm(false)}
                className="px-4 py-2 text-xs font-semibold rounded-xl border border-border text-ink hover:bg-surface-hover"
              >
                Go Back
              </button>
              <button
                type="button"
                data-testid="btn-dialog-submit-anyway"
                onClick={() => {
                  setShowUnansweredConfirm(false);
                  onSubmitQuiz();
                }}
                className="px-4 py-2 text-xs font-bold rounded-xl bg-accent text-white hover:bg-accent/90 shadow-xs"
              >
                Submit Anyway
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
