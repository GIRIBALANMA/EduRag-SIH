import React, { useState, useEffect } from "react";

export default function SettingsModal({ isOpen, onClose }) {
  const [ollamaUrl, setOllamaUrl] = useState("http://localhost:11434");
  const [defaultModel, setDefaultModel] = useState("qwen2.5:3b");
  const [temperature, setTemperature] = useState(0.2);
  const [topK, setTopK] = useState(5);
  const [retrieverEngine, setRetrieverEngine] = useState("hybrid");

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleReset = () => {
    setOllamaUrl("http://localhost:11434");
    setDefaultModel("qwen2.5:3b");
    setTemperature(0.2);
    setTopK(5);
    setRetrieverEngine("hybrid");
  };

  const handleSave = (e) => {
    e.preventDefault();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 animate-entrance"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
    >
      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl max-w-lg w-full p-6 shadow-2xl overflow-hidden font-sans">
        <div className="flex justify-between items-center pb-4 border-b border-[var(--border)]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-xl text-[var(--accent)]">
              settings
            </span>
            <h3 id="settings-title" className="font-semibold text-base text-[var(--ink)]">
              EduRAG Settings
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)] transition-colors cursor-pointer"
            aria-label="Close settings"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        <form onSubmit={handleSave} className="py-5 space-y-5 text-xs">
          {/* Section 1: Local LLM Configuration */}
          <div className="space-y-3">
            <h4 className="font-mono font-semibold text-[11px] text-[var(--muted)] uppercase tracking-wider">
              Local LLM Configuration
            </h4>

            <div>
              <label className="block text-[var(--ink-soft)] font-medium mb-1">
                Ollama Server URL
              </label>
              <input
                type="text"
                value={ollamaUrl}
                onChange={(e) => setOllamaUrl(e.target.value)}
                className="w-full bg-[var(--surface-soft)] border border-[var(--border)] rounded-lg p-2.5 font-mono text-xs text-[var(--ink)] focus:outline-none focus:ring-1 focus:ring-[var(--verified)]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[var(--ink-soft)] font-medium mb-1">
                  Default Model
                </label>
                <select
                  value={defaultModel}
                  onChange={(e) => setDefaultModel(e.target.value)}
                  className="w-full bg-[var(--surface-soft)] border border-[var(--border)] rounded-lg p-2 text-xs font-mono text-[var(--ink)] focus:outline-none"
                >
                  <option value="qwen2.5:3b">qwen2.5:3b (Fast)</option>
                  <option value="deepseek-r1:1.5b">deepseek-r1:1.5b (Reasoning)</option>
                </select>
              </div>

              <div>
                <div className="flex justify-between text-[var(--ink-soft)] font-medium mb-1">
                  <span>Temperature</span>
                  <span className="font-mono text-[var(--ink)]">{temperature}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={temperature}
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  className="w-full accent-[var(--verified)] cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Retrieval Settings */}
          <div className="space-y-3 pt-3 border-t border-[var(--border)]">
            <h4 className="font-mono font-semibold text-[11px] text-[var(--muted)] uppercase tracking-wider">
              Retrieval & Grounding
            </h4>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[var(--ink-soft)] font-medium mb-1">
                  Top-K Passages
                </label>
                <select
                  value={topK}
                  onChange={(e) => setTopK(Number(e.target.value))}
                  className="w-full bg-[var(--surface-soft)] border border-[var(--border)] rounded-lg p-2 text-xs font-mono text-[var(--ink)] focus:outline-none"
                >
                  <option value="3">3 passages</option>
                  <option value="5">5 passages (Default)</option>
                  <option value="8">8 passages</option>
                </select>
              </div>

              <div>
                <label className="block text-[var(--ink-soft)] font-medium mb-1">
                  Retriever Engine
                </label>
                <select
                  value={retrieverEngine}
                  onChange={(e) => setRetrieverEngine(e.target.value)}
                  className="w-full bg-[var(--surface-soft)] border border-[var(--border)] rounded-lg p-2 text-xs font-mono text-[var(--ink)] focus:outline-none"
                >
                  <option value="hybrid">BM25 + Vector (Hybrid)</option>
                  <option value="vector">Dense Vector Only</option>
                  <option value="bm25">Lexical BM25 Only</option>
                </select>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between">
            <button
              type="button"
              onClick={handleReset}
              className="text-xs text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
            >
              Reset Defaults
            </button>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--surface-soft)] text-xs font-semibold text-[var(--ink)] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent)]/90 text-white text-xs font-semibold transition-colors cursor-pointer shadow-xs"
              >
                Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
