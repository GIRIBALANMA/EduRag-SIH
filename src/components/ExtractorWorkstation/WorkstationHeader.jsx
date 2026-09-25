import React from "react";
import {
  BookOpen,
  Cpu,
  CheckCircle2,
  Terminal,
  Sparkles,
  Sun,
  Moon,
  RotateCcw,
  DownloadCloud,
  Layers
} from "lucide-react";

export default function WorkstationHeader({
  step,
  setStep,
  isRunning,
  isDarkMode,
  onToggleDarkMode,
  onReset,
  onLoadSampleData
}) {
  const steps = [
    { num: 1, label: "Textbook & Range", icon: BookOpen },
    { num: 2, label: "Model Engine", icon: Cpu },
    { num: 3, label: "Review Config", icon: CheckCircle2 },
    { num: 4, label: "Pipeline & Results", icon: Terminal }
  ];

  return (
    <header className="shrink-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 select-none">
      {/* Brand & Subtitle */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-md shadow-amber-500/20">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-heading font-bold text-lg text-slate-900 dark:text-white tracking-tight leading-snug">
              KB Extractor Workstation
            </h1>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60">
              Frontend Standalone
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Structure, synthesize & vectorize textbooks via local AI pipelines
          </p>
        </div>
      </div>

      {/* Wizard Step Indicator */}
      <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
        {steps.map((s) => {
          const Icon = s.icon;
          const isActive = step === s.num;
          const isDone = step > s.num;

          return (
            <button
              key={s.num}
              disabled={isRunning}
              onClick={() => setStep(s.num)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                isActive
                  ? "bg-amber-500 text-white font-semibold shadow-sm"
                  : isDone
                  ? "text-slate-800 dark:text-slate-200 hover:bg-white/60 dark:hover:bg-slate-700"
                  : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">{s.label}</span>
            </button>
          );
        })}
      </div>

      {/* Top Action Toolbar */}
      <div className="flex items-center gap-2">
        <button
          onClick={onReset}
          disabled={isRunning}
          title="Reset to initial state"
          className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <button
          onClick={onToggleDarkMode}
          title="Toggle Dark Mode"
          className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium transition-colors"
        >
          {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );
}
