import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import QuizDotNavigator from "../QuizDotNavigator";

/**
 * RunnerControls
 * Sticky footer: Prev button, dot navigator, Next/Review button.
 */
export default function RunnerControls({
  isFirst = false,
  isLast = false,
  totalQuestions = 1,
  currentIndex = 0,
  answers = {},
  flagged = {},
  onPrev = () => {},
  onNext = () => {},
  onSelectIndex = () => {}
}) {
  return (
    <footer className="sticky bottom-0 z-20 bg-surface/95 backdrop-blur-md py-3 border-t border-border/80 flex items-center justify-between gap-4">
      {/* Previous */}
      <button
        type="button"
        data-testid="btn-prev-question"
        disabled={isFirst}
        onClick={onPrev}
        className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all ${
          isFirst
            ? "border-border/40 text-muted/40 cursor-not-allowed bg-surface-soft/40"
            : "border-border bg-surface text-ink hover:bg-surface-hover shadow-xs"
        }`}
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Previous</span>
      </button>

      {/* Dot Navigator */}
      <QuizDotNavigator
        totalQuestions={totalQuestions}
        currentIndex={currentIndex}
        answers={answers}
        flagged={flagged}
        onSelectIndex={onSelectIndex}
      />

      {/* Next / Review & Submit */}
      <button
        type="button"
        data-testid={isLast ? "btn-review-submit" : "btn-next-question"}
        onClick={onNext}
        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-accent text-white hover:bg-accent/90 shadow-md transition-all active:scale-98"
      >
        <span>{isLast ? "Review & Submit" : "Next"}</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </footer>
  );
}
