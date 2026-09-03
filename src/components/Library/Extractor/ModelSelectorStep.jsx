import React from "react";

export default function ModelSelectorStep({ models, selectedModel, setSelectedModel }) {
  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div>
        <h3 className="font-fraunces text-xl font-bold text-primary dark:text-on-primary">
          Select Local Ollama Model Engine
        </h3>
        <p className="font-mono text-xs text-slate dark:text-slate-light mt-1">
          Choose the specialized LLM for chunk summarization, entity linking, and Q&A pair synthesis.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {models.map((m) => {
          const modelName = typeof m === "string" ? m : (m.name || m.id || "Ollama Model");
          const modelSize = (typeof m === "object" && m.size) || (modelName.includes("3b") ? "1.9 GB" : modelName.includes("1.5b") ? "1.1 GB" : "Local Model");
          const modelDesc = (typeof m === "object" && m.description) || (modelName.includes("qwen") ? "Balanced local inference engine for state board educational texts." : "Deep reasoning model for detailed conceptual breakdown.");
          const isSelected = selectedModel === modelName;

          return (
            <div
              key={modelName}
              onClick={() => setSelectedModel(modelName)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                isSelected
                  ? "bg-amber-deep/10 border-amber-deep ring-2 ring-amber-deep/50 shadow-md"
                  : "bg-surface-high-contrast dark:bg-tertiary-container border-line-border dark:border-outline-variant hover:border-amber-deep/50"
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-fraunces text-lg font-bold text-amber-deep dark:text-amber-400">
                      {modelName}
                    </span>
                    <span className="bg-primary/10 dark:bg-primary-container text-primary dark:text-on-primary font-mono text-[10px] px-2 py-0.5 rounded-full font-bold">
                      {modelSize}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-slate dark:text-slate-light">
                    {modelDesc}
                  </p>
                </div>
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    isSelected ? "border-amber-deep bg-amber-deep text-white" : "border-slate-300"
                  }`}
                >
                  {isSelected && <span className="material-symbols-outlined text-xs">check</span>}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-line-border/40 font-mono text-[11px] text-slate dark:text-slate-light">
                <span>Memory Footprint: {modelSize}</span>
                <span className="text-emerald-500 font-bold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Ollama Verified
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
