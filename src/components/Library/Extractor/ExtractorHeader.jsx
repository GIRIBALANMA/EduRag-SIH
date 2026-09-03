import React from "react";

export default function ExtractorHeader({ step, setStep, isRunning, onNavigateToCourse }) {
  const steps = [
    { num: 1, label: "Textbook & Range", icon: "menu_book" },
    { num: 2, label: "LLM Model", icon: "psychology" },
    { num: 3, label: "Review & Ingest", icon: "checklist" },
    { num: 4, label: "Pipeline & Results", icon: "analytics" }
  ];

  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between px-8 py-5 border-b border-line-border dark:border-outline-variant bg-surface-container-low/50 dark:bg-tertiary-container/30 shrink-0 gap-4">
      <div>
        <h1 className="font-fraunces text-2xl font-bold tracking-tight text-primary dark:text-on-primary flex items-center gap-2.5">
          <span className="material-symbols-outlined text-amber-deep text-2xl">auto_awesome</span>
          Knowledge Base Extractor Workstation
        </h1>
        <p className="font-mono text-xs text-slate dark:text-slate-light mt-0.5">
          Extract, Structure & Vectorize State Board Textbooks via Local Ollama LLM Pipelines
        </p>
      </div>

      {/* Pipeline Wizard Steps Indicator */}
      <div className="flex items-center gap-2 bg-surface-high-contrast dark:bg-tertiary p-1.5 rounded-2xl border border-line-border dark:border-outline-variant shadow-2xs">
        {steps.map((s) => {
          const isActive = step === s.num;
          const isDone = step > s.num;

          return (
            <button
              key={s.num}
              disabled={isRunning}
              onClick={() => setStep(s.num)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs transition-all cursor-pointer ${
                isActive
                  ? "bg-amber-deep text-white font-bold shadow-sm"
                  : isDone
                  ? "text-primary dark:text-on-primary hover:bg-surface-container"
                  : "text-slate/60 dark:text-slate-light/60 hover:bg-surface-container"
              }`}
            >
              <span className="material-symbols-outlined text-sm">{s.icon}</span>
              <span className="hidden lg:inline">{s.label}</span>
            </button>
          );
        })}
      </div>

      {onNavigateToCourse && (
        <button
          onClick={onNavigateToCourse}
          className="px-4 py-2 bg-primary text-on-primary hover:bg-primary-container rounded-xl font-mono text-xs font-bold transition-all flex items-center gap-2 shadow-xs"
        >
          <span className="material-symbols-outlined text-base">school</span>
          Active Workspace
        </button>
      )}
    </div>
  );
}
