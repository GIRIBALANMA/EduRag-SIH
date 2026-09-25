import React, { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  BookOpen,
  Award,
  ChevronDown,
  ChevronUp,
  FileCheck2,
  Sparkles
} from "lucide-react";

/**
 * QuestionCard (Runner variant)
 * Displays question metadata, marks badge, question text, input widgets,
 * and optional step-by-step solution / marking scheme reveal.
 */
export default function QuestionCard({
  question,
  inlineFeedback = null,
  onSelfEvaluate = null,
  currentScore = null,
  children
}) {
  const q = question;
  const [showSolutionScheme, setShowSolutionScheme] = useState(false);

  const getFormatBadge = () => {
    if (q.format === "mcq" || q.marks === 1) {
      return {
        label: "MCQ • 1 Mark",
        bg: "bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800"
      };
    }
    if (q.format === "2m" || q.marks === 2) {
      return {
        label: "Short Answer • 2 Marks",
        bg: "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
      };
    }
    if (q.format === "3m" || q.marks === 3) {
      return {
        label: "Conceptual • 3 Marks",
        bg: "bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800"
      };
    }
    if (q.format === "5m" || q.marks === 5) {
      return {
        label: "Long / Numerical • 5 Marks",
        bg: "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
      };
    }
    return {
      label: `${q.marks || 1} Mark${q.marks === 1 ? "" : "s"}`,
      bg: "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800"
    };
  };

  const formatBadge = getFormatBadge();

  return (
    <div className="bg-surface rounded-2xl border border-border/80 p-5 sm:p-7 shadow-xs space-y-5">
      {/* Metadata & marks badge */}
      <div className="flex items-center justify-between gap-2 flex-wrap pb-2 border-b border-border/40">
        <span className="text-xs font-bold text-accent uppercase tracking-wider">
          {q.subject} • {q.lesson || q.topic}
        </span>

        <div className="flex items-center gap-2">
          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${formatBadge.bg}`}>
            {formatBadge.label}
          </span>
          {q.type === "multiple" && (
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              Multi-Select
            </span>
          )}
        </div>
      </div>

      {/* Question Text */}
      <h2 className="text-base sm:text-lg font-bold text-ink leading-snug sm:leading-relaxed">
        {q.question}
      </h2>

      {/* Input slot (OptionSelector or ShortAnswer / Text Input) */}
      {children}

      {/* Subjective Solution & Step Marking Scheme Reveal (for 2M, 3M, 5M questions) */}
      {(q.markingScheme || q.solutionSummary) && (
        <div className="pt-2">
          <button
            type="button"
            onClick={() => setShowSolutionScheme((p) => !p)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-indigo-200 dark:border-indigo-800/80 bg-indigo-50/50 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-300 text-xs font-bold hover:bg-indigo-100/70 transition-colors"
          >
            <FileCheck2 className="w-3.5 h-3.5" />
            <span>{showSolutionScheme ? "Hide Solution & Marking Scheme" : "Reveal Model Solution & Step Marking Scheme"}</span>
            {showSolutionScheme ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          {showSolutionScheme && (
            <div className="mt-4 p-4 sm:p-5 rounded-xl border border-indigo-200/80 dark:border-indigo-800/80 bg-surface-soft/60 space-y-4 animate-in fade-in duration-200">
              {/* Solution Summary */}
              {q.solutionSummary && (
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3" />
                    Model Answer / Key Solution
                  </span>
                  <p className="text-xs sm:text-sm text-ink leading-relaxed font-mono bg-surface p-3 rounded-lg border border-border/80">
                    {q.solutionSummary}
                  </p>
                </div>
              )}

              {/* Step-by-Step Marking Breakdown */}
              {q.markingScheme && q.markingScheme.length > 0 && (
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                    Official Step Marking Breakdown ({q.marks} Marks Total)
                  </span>
                  <div className="space-y-2">
                    {q.markingScheme.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-surface border border-border/80 text-xs"
                      >
                        <div className="flex items-center gap-2 text-ink">
                          <span className="w-4 h-4 rounded-full bg-slate-100 dark:bg-slate-800 text-[10px] font-bold flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <span>{item.step}</span>
                        </div>
                        <span className="font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
                          +{item.marks} M
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Self-Evaluation for Subjective Questions */}
              {onSelfEvaluate && (
                <div className="pt-3 border-t border-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-slate-500">
                    Evaluate your answer against the marking scheme:
                  </span>
                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={() => onSelfEvaluate(q.marks)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                        currentScore === q.marks
                          ? "bg-verified/20 border-verified text-verified"
                          : "bg-surface hover:bg-surface-hover border-border text-ink"
                      }`}
                    >
                      Full Marks ({q.marks}M)
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelfEvaluate(q.marks / 2)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                        currentScore === q.marks / 2
                          ? "bg-partial/20 border-partial text-partial"
                          : "bg-surface hover:bg-surface-hover border-border text-ink"
                      }`}
                    >
                      Partial ({q.marks / 2}M)
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelfEvaluate(0)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                        currentScore === 0
                          ? "bg-missing/20 border-missing text-missing"
                          : "bg-surface hover:bg-surface-hover border-border text-ink"
                      }`}
                    >
                      Needs Work (0M)
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* MCQs Feedback */}
      {inlineFeedback && (
        <div className="mt-4 pt-4 border-t border-border/80 animate-in fade-in duration-200">
          <div
            className={`p-4 rounded-xl border flex flex-col gap-2 ${
              inlineFeedback.status === "correct"
                ? "bg-verified/10 border-verified/30 text-verified"
                : inlineFeedback.status === "partial"
                ? "bg-partial/10 border-partial/30 text-partial"
                : "bg-missing/10 border-missing/30 text-missing"
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-sm">
              {inlineFeedback.status === "correct" ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : inlineFeedback.status === "partial" ? (
                <AlertTriangle className="w-4 h-4" />
              ) : (
                <XCircle className="w-4 h-4" />
              )}
              <span>{inlineFeedback.label}</span>
            </div>

            <p className="text-xs text-ink/90 leading-relaxed mt-1">
              {q.explanation}
            </p>

            {q.ncertReference && (
              <div className="text-[11px] font-semibold text-muted flex items-center gap-1.5 mt-1 pt-2 border-t border-border/40">
                <BookOpen className="w-3 h-3 text-accent" />
                <span>Reference: {q.ncertReference}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
