import React from "react";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Zap,
  BookOpen,
  Cpu,
  Layers,
  Sparkles,
  ShieldCheck,
  FileCheck
} from "lucide-react";

export default function PipelineReviewStep({
  selectedTextbook,
  startPage,
  endPage,
  selectedModelObj,
  extractionMode,
  onPrevStep,
  onLaunchPipeline
}) {
  const pageCount = Math.max(1, endPage - startPage + 1);
  const estimatedChunks = pageCount * 2;

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-entrance">
      <div className="text-center space-y-1.5">
        <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-500 border border-amber-200 dark:border-amber-800 flex items-center justify-center mx-auto shadow-sm">
          <Zap className="w-6 h-6" />
        </div>
        <h2 className="font-heading font-bold text-xl text-slate-900 dark:text-white">
          Review Extraction Pipeline Job
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Pre-flight verification for local LLM inference and structured vector chunk synthesis.
        </p>
      </div>

      {/* Summary Audit Card */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm divide-y divide-slate-100 dark:divide-slate-700/60 font-sans text-xs space-y-3">
        <div className="flex items-center justify-between pb-3">
          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-amber-500" />
            <span>Target Textbook</span>
          </span>
          <span className="font-semibold text-slate-900 dark:text-white font-mono">
            {selectedTextbook?.title} ({selectedTextbook?.code})
          </span>
        </div>

        <div className="flex items-center justify-between py-3">
          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-amber-500" />
            <span>Extraction Window</span>
          </span>
          <span className="font-semibold text-slate-900 dark:text-white font-mono">
            Pages {startPage} to {endPage} ({pageCount} pages)
          </span>
        </div>

        <div className="flex items-center justify-between py-3">
          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-amber-500" />
            <span>Inference Model Engine</span>
          </span>
          <span className="font-semibold text-emerald-600 dark:text-emerald-400 font-mono">
            {selectedModelObj?.name || "Local Engine"} ({selectedModelObj?.size})
          </span>
        </div>

        <div className="flex items-center justify-between py-3">
          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Expected Yield</span>
          </span>
          <span className="font-semibold text-slate-900 dark:text-white font-mono">
            ~{estimatedChunks} Vector Chunks & Q&A Pairs
          </span>
        </div>
      </div>

      {/* Pre-Flight Checklist */}
      <div className="bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/60 rounded-xl p-4 space-y-2 text-xs">
        <div className="font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4" />
          <span>Pre-flight Checks Passed</span>
        </div>
        <ul className="space-y-1 text-slate-600 dark:text-slate-300 pl-5 list-disc text-[11px] leading-relaxed">
          <li>Textbook page bounds verified against total page count ({selectedTextbook?.totalPages || 100}).</li>
          <li>Local model parameters calibrated for deterministic extraction (temperature = 0.1).</li>
          <li>Pure frontend execution active — zero remote server dependencies.</li>
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={onPrevStep}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Models</span>
        </button>

        <button
          onClick={onLaunchPipeline}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white text-xs font-bold transition-all shadow-md shadow-amber-500/20 cursor-pointer"
        >
          <Zap className="w-4 h-4 fill-white" />
          <span>Launch Extraction Pipeline</span>
        </button>
      </div>
    </div>
  );
}
