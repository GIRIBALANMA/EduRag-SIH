import React from "react";
import { Flag } from "lucide-react";

export default function QuizDotNavigator({
  totalQuestions,
  currentIndex,
  answers = {},
  flagged = {},
  onSelectIndex
}) {
  return (
    <div className="flex items-center gap-1.5 flex-wrap justify-center max-w-xl px-2 py-1 bg-surface-soft/80 backdrop-blur-sm rounded-full border border-border/70 shadow-sm">
      {Array.from({ length: totalQuestions }, (_, idx) => {
        const isCurrent = idx === currentIndex;
        const ans = answers[idx];
        const isAnswered =
          ans !== undefined &&
          ans !== null &&
          (Array.isArray(ans) ? ans.length > 0 : String(ans).trim() !== "");
        const isFlagged = Boolean(flagged[idx]);

        let stateClasses = "bg-surface text-muted border-border hover:border-ink hover:text-ink";
        if (isCurrent) {
          stateClasses = "bg-accent text-white border-accent shadow-md scale-105 font-bold";
        } else if (isAnswered) {
          stateClasses = "bg-verified/15 text-verified border-verified/40 font-semibold";
        }

        return (
          <button
            key={idx}
            type="button"
            data-testid={`quiz-dot-${idx + 1}`}
            onClick={() => onSelectIndex(idx)}
            className={`relative w-8 h-8 rounded-full border text-xs flex items-center justify-center transition-all duration-150 ${stateClasses}`}
            title={`Question ${idx + 1}${isFlagged ? " (Flagged)" : ""}${isAnswered ? " (Answered)" : ""}`}
            aria-label={`Jump to Question ${idx + 1}`}
          >
            {idx + 1}
            {isFlagged && (
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-500 rounded-full flex items-center justify-center border border-surface shadow-xs">
                <Flag className="w-2 h-2 text-white fill-white" />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
