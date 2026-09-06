import React from "react";

export default function ModelSelectorStep({ selectedModel, onSelectModel }) {
  const models = [
    {
      id: "qwen2.5:3b",
      name: "qwen2.5:3b",
      tag: "Recommended",
      size: "1.9 GB",
      speed: "Fast (~48 tok/s)",
      purpose: "Balanced local inference engine for textbook terminology and curriculum extraction.",
      architecture: "Alibaba Qwen 2.5 Architecture"
    },
    {
      id: "deepseek-r1:1.5b",
      name: "deepseek-r1:1.5b",
      tag: "Reasoning",
      size: "1.1 GB",
      speed: "Moderate (~32 tok/s)",
      purpose: "Lightweight chain-of-thought reasoning model for structured Bloom taxonomy decomposition.",
      architecture: "DeepSeek R1 Distill Architecture"
    }
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-4 font-sans">
      <div className="text-center mb-6">
        <h3 className="font-semibold text-base text-[var(--ink)]">
          Select Extraction & Enrichment Engine
        </h3>
        <p className="text-xs text-[var(--muted)] mt-1">
          Runs locally via Ollama. No textbook data leaves your workspace.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {models.map((m) => {
          const isSelected = selectedModel === m.id;
          return (
            <div
              key={m.id}
              onClick={() => onSelectModel(m.id)}
              className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-4 ${
                isSelected
                  ? "border-[var(--verified)] bg-[var(--surface)] shadow-xs ring-2 ring-[var(--verified-soft)]"
                  : "border-[var(--border)] bg-[var(--surface-soft)] hover:border-[var(--muted)]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-[var(--ink)]">
                    {m.name}
                  </span>
                  <span
                    className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isSelected
                        ? "bg-[var(--verified)] text-white"
                        : "bg-[var(--surface-soft)] text-[var(--muted)] border border-[var(--border)]"
                    }`}
                  >
                    {m.tag}
                  </span>
                </div>

                <p className="text-xs text-[var(--ink-soft)] leading-relaxed mb-4">
                  {m.purpose}
                </p>

                <div className="grid grid-cols-2 gap-2 font-mono text-[11px] pt-3 border-t border-[var(--border)] text-[var(--muted)]">
                  <div>
                    <span className="block text-[10px]">Model Size:</span>
                    <span className="font-semibold text-[var(--ink)]">{m.size}</span>
                  </div>
                  <div>
                    <span className="block text-[10px]">Speed:</span>
                    <span className="font-semibold text-[var(--ink)]">{m.speed}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className={`w-full py-2 rounded-lg font-mono text-xs font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[var(--verified)] text-white"
                    : "bg-[var(--surface)] text-[var(--ink)] border border-[var(--border)] hover:bg-[var(--border)]"
                }`}
              >
                {isSelected ? "Selected Engine" : "Select Model"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
