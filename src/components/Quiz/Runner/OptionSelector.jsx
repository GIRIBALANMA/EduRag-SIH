import React from "react";
import { Send } from "lucide-react";

/**
 * OptionSelector
 * Renders the correct input widget based on question type:
 *   - "single"   → radio-style MCQ
 *   - "multiple" → checkbox-style MCQ
 *   - "short"    → text input + save button
 */
export default function OptionSelector({
  question,
  currentAnswer,
  shortInput = "",
  onShortInputChange = () => {},
  onSingleSelect = () => {},
  onMultiSelect = () => {},
  onShortSubmit = () => {}
}) {
  const q = question;

  if (q.type === "single") {
    return (
      <div className="space-y-2.5" role="radiogroup" aria-label="Multiple choice options">
        {q.options.map((opt) => {
          const isSelected = currentAnswer === opt.label;
          return (
            <button
              key={opt.label}
              type="button"
              role="radio"
              aria-checked={isSelected}
              data-testid={`option-${opt.label}`}
              onClick={() => onSingleSelect(opt.label)}
              className={`w-full p-3 sm:p-3.5 rounded-xl border text-left flex items-start gap-3 transition-all duration-150 ${
                isSelected
                  ? "bg-accent/10 border-accent text-ink ring-1 ring-accent font-medium shadow-xs"
                  : "bg-surface hover:bg-surface-hover border-border text-ink"
              }`}
            >
              <span
                className={`w-7 h-7 rounded-lg border text-xs font-bold shrink-0 flex items-center justify-center transition-colors ${
                  isSelected
                    ? "bg-accent text-white border-accent"
                    : "bg-surface-soft text-muted border-border"
                }`}
              >
                {opt.label}
              </span>
              <span className="text-sm pt-0.5 leading-relaxed">{opt.text}</span>
            </button>
          );
        })}
      </div>
    );
  }

  if (q.type === "multiple") {
    const selectedList = Array.isArray(currentAnswer) ? currentAnswer : [];
    return (
      <div className="space-y-2.5" role="group" aria-label="Multi-select checkboxes">
        {q.options.map((opt) => {
          const isSelected = selectedList.includes(opt.label);
          return (
            <button
              key={opt.label}
              type="button"
              role="checkbox"
              aria-checked={isSelected}
              data-testid={`option-multi-${opt.label}`}
              onClick={() => onMultiSelect(opt.label)}
              className={`w-full p-3 sm:p-3.5 rounded-xl border text-left flex items-start gap-3 transition-all duration-150 ${
                isSelected
                  ? "bg-accent/10 border-accent text-ink ring-1 ring-accent font-medium shadow-xs"
                  : "bg-surface hover:bg-surface-hover border-border text-ink"
              }`}
            >
              <span
                className={`w-6 h-6 rounded-md border text-xs font-bold shrink-0 flex items-center justify-center mt-0.5 transition-colors ${
                  isSelected
                    ? "bg-accent text-white border-accent"
                    : "bg-surface-soft text-transparent border-border"
                }`}
              >
                ✓
              </span>
              <div className="flex-1">
                <span className="text-xs font-bold text-muted mr-2">Option {opt.label}:</span>
                <span className="text-sm leading-relaxed">{opt.text}</span>
              </div>
            </button>
          );
        })}
      </div>
    );
  }

  if (q.type === "short" || q.format === "2m" || q.format === "3m" || q.format === "5m") {
    const isMultiLine = q.format === "3m" || q.format === "5m" || (q.marks && q.marks >= 3);
    return (
      <form onSubmit={onShortSubmit} className="space-y-3">
        {isMultiLine ? (
          <textarea
            rows={3}
            data-testid="input-short-answer"
            value={shortInput}
            onChange={(e) => onShortInputChange(e.target.value)}
            onBlur={onShortSubmit}
            placeholder="Write your answer, key steps, or numerical reasoning..."
            className="w-full px-4 py-3 rounded-xl border border-border bg-surface text-ink text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all resize-y"
          />
        ) : (
          <div className="flex items-center gap-3">
            <input
              type="text"
              data-testid="input-short-answer"
              value={shortInput}
              onChange={(e) => onShortInputChange(e.target.value)}
              onBlur={onShortSubmit}
              placeholder="Type your concise answer or numeric value..."
              className="flex-1 px-4 py-3 rounded-xl border border-border bg-surface text-ink text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all"
            />
          </div>
        )}

        <div className="flex items-center justify-between gap-3">
          <p className="text-xs text-muted">
            {isMultiLine
              ? "Draft your steps or final values. Compare with the model solution & marking scheme below."
              : "Tip: Enter the specific numerical value, SI unit, or keyword."}
          </p>
          <button
            type="submit"
            data-testid="btn-save-short-answer"
            className="px-4 py-2 rounded-xl bg-ink text-surface text-xs font-bold hover:bg-ink/90 transition-colors shrink-0 flex items-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Save Answer</span>
          </button>
        </div>
      </form>
    );
  }

  return null;
}
