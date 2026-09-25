import React from "react";
import { LogOut, Clock, Flag, Award } from "lucide-react";

/**
 * RunnerHeader
 * Sticky top bar: Exit button, Question counter, Marks badge, Flag button, Progress bar.
 */
export default function RunnerHeader({
  currentIndex = 0,
  totalQuestions = 1,
  difficulty = "",
  currentMarks = null,
  isFlagged = false,
  onToggleFlag = () => {},
  onRequestExit = () => {},
  formattedTime = null,
  timeLeftSeconds = null,
  progressPercent = 0
}) {
  return (
    <header className="sticky top-0 z-20 bg-surface/95 backdrop-blur-md pt-2 pb-3 border-b border-border/80 flex flex-col gap-2.5">
      <div className="flex items-center justify-between">
        {/* Exit Control */}
        <button
          type="button"
          data-testid="btn-exit-quiz"
          onClick={onRequestExit}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs font-semibold text-muted hover:text-missing hover:border-missing/40 hover:bg-missing/5 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Exit Quiz</span>
        </button>

        {/* Progress Indicator */}
        <div className="flex items-center gap-3">
          <span className="text-xs sm:text-sm font-bold text-ink">
            Question {currentIndex + 1}{" "}
            <span className="text-muted font-normal">of {totalQuestions}</span>
          </span>
          <span className="hidden sm:inline-block text-xs px-2 py-0.5 rounded-full bg-surface-soft border border-border text-muted">
            {difficulty}
          </span>
        </div>

        {/* Timer or Practice Badge + Flag */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            data-testid="btn-flag-question"
            onClick={onToggleFlag}
            className={`p-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-all ${
              isFlagged
                ? "bg-amber-500/15 border-amber-500 text-amber-700 dark:text-amber-400 font-bold"
                : "bg-surface hover:bg-surface-hover text-muted border-border"
            }`}
            title={isFlagged ? "Unflag question" : "Flag for review"}
          >
            <Flag className={`w-3.5 h-3.5 ${isFlagged ? "fill-amber-500" : ""}`} />
            <span className="hidden sm:inline">{isFlagged ? "Flagged" : "Flag"}</span>
          </button>

          {formattedTime && (
            <div
              data-testid="quiz-timer"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono font-bold ${
                timeLeftSeconds < 60
                  ? "bg-missing/15 border-missing text-missing animate-pulse"
                  : "bg-surface text-ink border-border"
              }`}
            >
              <Clock className="w-3.5 h-3.5 text-muted" />
              <span>{formattedTime}</span>
            </div>
          )}

          {currentMarks ? (
            <div className="text-xs px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 font-bold flex items-center gap-1">
              <Award className="w-3.5 h-3.5" />
              <span>{currentMarks} {currentMarks === 1 ? "Mark" : "Marks"}</span>
            </div>
          ) : null}
        </div>
      </div>

      {/* Slim Progress Bar */}
      <div className="w-full bg-surface-soft h-1.5 rounded-full overflow-hidden border border-border/40">
        <div
          className="bg-accent h-full transition-all duration-300 rounded-full"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </header>
  );
}
