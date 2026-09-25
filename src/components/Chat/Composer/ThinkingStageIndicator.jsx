import React from "react";
import { Loader2, CheckCircle2 } from "lucide-react";

export const DEFAULT_THINKING_STAGES = [
  "Analyzing doubt & identifying syllabus concepts...",
  "Searching NCERT textbook vectors & chapter index...",
  "Extracting citations & cross-referencing formulas...",
  "Synthesizing step-by-step marking response..."
];

/**
 * ThinkingStageIndicator
 * Claude-style progressive thinking & grounding status card.
 */
export default function ThinkingStageIndicator({
  thinkingStage = 0,
  stages = DEFAULT_THINKING_STAGES
}) {
  return (
    <div className="w-full max-w-3xl mr-auto animate-entrance my-2">
      <div className="rounded-3xl p-5 bg-slate-50/70 dark:bg-[#1f1f1f] shadow-xs space-y-3 border-0">
        {/* Thinking Header with integrated loader icon */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-indigo-50 dark:bg-white/10 text-indigo-600 dark:text-[#A5B4FC] flex items-center justify-center shrink-0 border-0">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            </div>
            <span className="font-heading font-bold text-xs text-slate-900 dark:text-white">
              EduRAG is Thinking & Grounding
            </span>
          </div>
          <span className="text-[10px] font-mono text-indigo-600 dark:text-[#A5B4FC] bg-indigo-50 dark:bg-white/10 px-2.5 py-0.5 rounded-full font-bold">
            Stage {Math.min(thinkingStage + 1, stages.length)} of {stages.length}
          </span>
        </div>

        {/* Dynamic Progress Bar */}
        <div className="w-full bg-slate-200/60 dark:bg-white/10 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-indigo-600 dark:bg-[#A5B4FC] h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${((thinkingStage + 1) / stages.length) * 100}%` }}
          />
        </div>

        {/* Detailed Stages List */}
        <div className="space-y-1.5 pt-1">
          {stages.map((stg, idx) => {
            const isCompleted = idx < thinkingStage;
            const isCurrent = idx === thinkingStage;

            return (
              <div
                key={idx}
                className={`flex items-center gap-2.5 text-xs transition-colors ${
                  isCurrent
                    ? "text-indigo-600 dark:text-[#A5B4FC] font-semibold"
                    : isCompleted
                    ? "text-slate-500 dark:text-slate-400"
                    : "text-slate-300 dark:text-slate-600"
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                ) : isCurrent ? (
                  <div className="w-3.5 h-3.5 rounded-full border-2 border-indigo-600 dark:border-[#A5B4FC] border-t-transparent animate-spin shrink-0" />
                ) : (
                  <div className="w-3.5 h-3.5 rounded-full border border-slate-300 dark:border-slate-700 shrink-0" />
                )}
                <span className="truncate tracking-tight">{stg}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
