import React from "react";

export default function SupportModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-primary/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-surface-high-contrast border border-line-border rounded-xl shadow-xl max-w-lg w-full p-6 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center pb-4 border-b border-line-border">
          <h3 className="font-fraunces text-xl font-semibold text-primary flex items-center gap-2">
            <span className="material-symbols-outlined text-amber-deep">help</span>
            EduRAG Support & Scholarly Documentation
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 text-slate hover:text-primary hover:bg-surface-container rounded-lg transition-colors"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        <div className="py-5 flex flex-col gap-4 font-inter text-xs text-slate leading-relaxed">
          <div className="bg-ivory-dim/50 border border-line-border p-4 rounded-xl space-y-2">
            <h4 className="font-mono text-xs font-bold text-primary flex items-center gap-1.5">
              <span className="material-symbols-outlined text-amber-deep text-base">auto_awesome</span>
              Architecture Overview
            </h4>
            <p>
              EduRAG combines local TF-IDF / Cosine Similarity vector retrieval with local Ollama LLM synthesis (Qwen 2.5 & DeepSeek R1).
            </p>
          </div>

          <div className="space-y-2">
            <h5 className="font-mono text-xs font-bold text-primary uppercase tracking-wider">Quick User Guide</h5>
            <ul className="list-disc pl-4 space-y-1">
              <li><strong>Active Course Workspace:</strong> Chat with textbook knowledge bases and click citation chips <span className="font-mono text-amber-deep">[1]</span> to highlight original source cards.</li>
              <li><strong>KB Extractor:</strong> Parse state board textbooks, run Ollama enrichment, and dynamically append extracted records directly into active courses.</li>
              <li><strong>RAG Query Tester:</strong> Benchmark vector scoring and top-K similarity matches in real-time.</li>
            </ul>
          </div>
        </div>

        <div className="pt-4 border-t border-line-border flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 font-mono text-xs font-semibold bg-primary text-on-primary hover:bg-primary-container rounded-lg transition-colors"
          >
            Close Support Guide
          </button>
        </div>
      </div>
    </div>
  );
}
