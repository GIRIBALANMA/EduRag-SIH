import React from "react";
import {
  History,
  Plus,
  Clock,
  Award,
  ChevronRight,
  BookOpen,
  Trash2,
  Calendar
} from "lucide-react";

export default function QuizHistory({
  attempts = [],
  onSelectAttempt,
  onNewQuiz,
  onClearHistory
}) {
  return (
    <div className="w-full max-w-5xl mx-auto py-6 px-4 sm:px-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border/80">
        <div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-accent/10 text-accent uppercase tracking-wider">
            Screen 6 • Performance Archive
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight mt-2">
            Assessment History
          </h1>
          <p className="text-sm text-muted mt-1">
            Browse past attempts and review questions in read-only diagnostic mode.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {attempts.length > 0 && (
            <button
              type="button"
              data-testid="btn-clear-history"
              onClick={onClearHistory}
              className="p-2 text-xs font-semibold text-muted hover:text-missing border border-border rounded-xl hover:bg-missing/5 transition-colors"
              title="Clear all stored attempts"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}

          {/* Top-Right: "New Quiz" -> Screen 1 (Setup) */}
          <button
            type="button"
            data-testid="btn-history-new-quiz"
            onClick={onNewQuiz}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-white text-xs sm:text-sm font-bold hover:bg-accent/90 shadow-md active:scale-98 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>New Quiz</span>
          </button>
        </div>
      </div>

      {/* Attempts List */}
      <div className="mt-6 space-y-3">
        {attempts.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-surface border border-border/80 text-muted space-y-3">
            <History className="w-10 h-10 mx-auto text-muted/50" />
            <h3 className="text-base font-bold text-ink">No Quiz History Yet</h3>
            <p className="text-xs text-muted max-w-sm mx-auto">
              Complete your first quiz to track your mastery trends, score progression, and question-by-question diagnostic review.
            </p>
            <button
              type="button"
              onClick={onNewQuiz}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold hover:bg-accent/90 transition-all mt-2"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Launch a Quiz Now</span>
            </button>
          </div>
        ) : (
          attempts.map((attempt) => {
            const formattedDate = new Date(attempt.timestamp).toLocaleDateString(undefined, {
              month: "short",
              day: "numeric",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit"
            });

            return (
              <div
                key={attempt.id}
                data-testid={`history-item-${attempt.id}`}
                onClick={() => onSelectAttempt(attempt)}
                className="p-5 rounded-2xl border border-border/80 bg-surface hover:bg-surface-hover transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 group shadow-xs hover:shadow-sm"
              >
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-accent uppercase tracking-wide">
                      {attempt.config?.subject || "Subject"}
                    </span>
                    <span className="text-xs text-muted">•</span>
                    <span className="text-xs text-muted font-medium">
                      {Array.isArray(attempt.config?.lessons)
                        ? attempt.config.lessons.length === 1
                          ? attempt.config.lessons[0]
                          : `${attempt.config.lessons.length} Lessons`
                        : attempt.config?.lesson || "All Lessons"}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 font-semibold">
                      {attempt.config?.calculatedTotalMarks || attempt.config?.targetMarks || `${attempt.total} Qs`} {attempt.config?.calculatedTotalMarks ? "Marks" : ""}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-muted">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{formattedDate}</span>
                    </span>
                    {attempt.timeSpentSeconds && (
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{Math.round(attempt.timeSpentSeconds / 60)}m {attempt.timeSpentSeconds % 60}s</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Score & Arrow */}
                <div className="flex items-center gap-4 shrink-0">
                  <div className="text-right">
                    <div className="text-lg font-bold text-ink font-mono">
                      {attempt.totalMarksScored !== undefined
                        ? `${attempt.totalMarksScored} / ${attempt.totalMarksPossible} M`
                        : `${attempt.rawScore} / ${attempt.total}`}
                    </div>
                    <div className="text-xs font-semibold text-accent">
                      {attempt.percentage}% Score
                    </div>
                  </div>

                  <ChevronRight className="w-5 h-5 text-muted/50 group-hover:text-accent group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
