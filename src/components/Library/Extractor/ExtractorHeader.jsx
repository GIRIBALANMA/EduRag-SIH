import React from "react";

export default function ExtractorHeader({ currentStep, onStepChange, isRunning }) {
  const steps = [
    { num: 1, label: "01 Select Pages", title: "Choose textbook page range" },
    { num: 2, label: "02 Configure Models", title: "Select local LLM engine" },
    { num: 3, label: "03 Extract & Enrich", title: "Run extraction and schema enrichment" },
    { num: 4, label: "04 Review & Import", title: "Review extracted concepts and import to course" },
  ];

  return (
    <div className="w-full bg-[var(--surface-soft)]/50 border-b border-[var(--border)] px-8 py-3.5">
      <div className="flex items-center justify-between max-w-4xl mx-auto">
        {steps.map((step, idx) => {
          const isActive = currentStep === step.num;
          const isDone = currentStep > step.num;

          return (
            <React.Fragment key={step.num}>
              <button
                onClick={() => !isRunning && onStepChange(step.num)}
                disabled={isRunning}
                className={`flex items-center gap-2 text-xs font-mono font-semibold py-1 px-3 rounded-lg transition-all cursor-pointer disabled:cursor-not-allowed ${
                  isActive
                    ? "bg-[var(--surface)] text-[var(--verified)] border border-[var(--verified)] shadow-xs"
                    : isDone
                    ? "text-[var(--ink)] hover:bg-[var(--surface)]"
                    : "text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
                title={step.title}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                    isActive
                      ? "bg-[var(--verified)] text-white dark:text-neutral-950 font-bold"
                      : isDone
                      ? "bg-[var(--verified-soft)] text-[var(--verified)]"
                      : "bg-[var(--border)] text-[var(--muted)]"
                  }`}
                >
                  {isDone ? "✓" : step.num}
                </span>
                <span>{step.label}</span>
              </button>

              {idx < steps.length - 1 && (
                <div
                  className={`flex-1 h-[1px] mx-2 transition-colors ${
                    isDone ? "bg-[var(--verified)]" : "bg-[var(--border)]"
                  }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
