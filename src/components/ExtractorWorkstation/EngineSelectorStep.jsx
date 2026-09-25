import React, { useState } from "react";
import {
  Cpu,
  ArrowRight,
  ArrowLeft,
  Check,
  Zap,
  Sliders,
  Sparkles,
  ShieldCheck,
  HelpCircle
} from "lucide-react";

export default function EngineSelectorStep({
  models,
  selectedModel,
  onSelectModel,
  onPrevStep,
  onNextStep
}) {
  const [temperature, setTemperature] = useState(0.1);
  const [chunkSize, setChunkSize] = useState(512);
  const [chunkOverlap, setChunkOverlap] = useState(128);
  const [enableBloomsTaxonomy, setEnableBloomsTaxonomy] = useState(true);

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-entrance">
      <div className="space-y-1">
        <h2 className="font-heading font-bold text-xl text-slate-900 dark:text-white">
          Configure Local Inference Engine
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Select the local LLM model for textbook extraction, entity linking, and Q&A pair synthesis.
        </p>
      </div>

      {/* Model Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {models.map((m) => {
          const isSelected = selectedModel === m.id;

          return (
            <div
              key={m.id}
              onClick={() => onSelectModel(m.id)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                isSelected
                  ? "bg-amber-50/40 dark:bg-amber-950/20 border-amber-500 ring-2 ring-amber-500/20 shadow-sm"
                  : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
                        {m.name}
                      </h3>
                      {m.recommended && (
                        <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded-full">
                          Recommended
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-mono text-amber-600 dark:text-amber-400 font-medium">
                      {m.tag}
                    </span>
                  </div>

                  <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      isSelected
                        ? "border-amber-500 bg-amber-500 text-white"
                        : "border-slate-300 dark:border-slate-600"
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {m.strengths}
                </p>
              </div>

              {/* Specs Footer */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                <span>VRAM: {m.size}</span>
                <span>Speed: {m.speed}</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Verified
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Extraction Hyperparameters */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-amber-500" />
          <h3 className="text-xs font-semibold text-slate-900 dark:text-white uppercase tracking-wider">
            Inference & Vectorization Parameters
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Temperature */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600 dark:text-slate-300 font-medium">Temperature</span>
              <span className="font-mono font-bold text-amber-600 dark:text-amber-400">{temperature}</span>
            </div>
            <input
              type="range"
              min="0.0"
              max="0.7"
              step="0.05"
              value={temperature}
              onChange={(e) => setTemperature(parseFloat(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <span className="text-[10px] text-slate-400 block">Low temp = deterministic textbook extraction</span>
          </div>

          {/* Chunk Size */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600 dark:text-slate-300 font-medium">Chunk Size</span>
              <span className="font-mono font-bold text-amber-600 dark:text-amber-400">{chunkSize} tokens</span>
            </div>
            <input
              type="range"
              min="256"
              max="1024"
              step="64"
              value={chunkSize}
              onChange={(e) => setChunkSize(parseInt(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <span className="text-[10px] text-slate-400 block">Optimal size for pedagogical concepts</span>
          </div>

          {/* Chunk Overlap */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600 dark:text-slate-300 font-medium">Chunk Overlap</span>
              <span className="font-mono font-bold text-amber-600 dark:text-amber-400">{chunkOverlap} tokens</span>
            </div>
            <input
              type="range"
              min="32"
              max="256"
              step="32"
              value={chunkOverlap}
              onChange={(e) => setChunkOverlap(parseInt(e.target.value))}
              className="w-full accent-amber-500 cursor-pointer"
            />
            <span className="text-[10px] text-slate-400 block">Prevents definition boundary splitting</span>
          </div>
        </div>

        {/* Bloom's Classification Toggle */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 block">
              Auto-Classify Bloom's Taxonomy
            </span>
            <span className="text-[11px] text-slate-400">
              Categorizes extracted concepts into Remember, Understand, Apply, or Analyze
            </span>
          </div>
          <button
            onClick={() => setEnableBloomsTaxonomy(!enableBloomsTaxonomy)}
            className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${
              enableBloomsTaxonomy ? "bg-amber-500" : "bg-slate-300 dark:bg-slate-600"
            }`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                enableBloomsTaxonomy ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={onPrevStep}
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Textbook</span>
        </button>

        <button
          onClick={onNextStep}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold transition-colors shadow-sm cursor-pointer"
        >
          <span>Review & Confirm Pipeline</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
