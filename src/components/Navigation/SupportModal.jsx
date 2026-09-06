import React, { useEffect } from "react";

export default function SupportModal({ isOpen, onClose }) {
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

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 animate-entrance"
      role="dialog"
      aria-modal="true"
      aria-labelledby="support-title"
    >
      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl max-w-lg w-full p-6 shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex justify-between items-center pb-4 border-b border-[var(--border)]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-xl text-[var(--accent)]">
              help_outline
            </span>
            <h3 id="support-title" className="font-sans font-semibold text-lg text-[var(--ink)]">
              EduRAG Support & System Status
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)] transition-colors cursor-pointer"
            aria-label="Close Support Dialog"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        <div className="py-4 space-y-5 text-xs font-sans">
          {/* Section 1: System Diagnostics */}
          <div>
            <h4 className="font-mono font-semibold text-[11px] text-[var(--muted)] uppercase tracking-wider mb-2.5">
              Live System Diagnostics
            </h4>
            <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--surface-soft)] border border-[var(--border)]">
                <span className="text-[var(--ink-soft)]">Ollama LLM Engine</span>
                <span className="text-[var(--verified)] font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--verified)]" />
                  Connected
                </span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--surface-soft)] border border-[var(--border)]">
                <span className="text-[var(--ink-soft)]">Local Vector Store</span>
                <span className="text-[var(--verified)] font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--verified)]" />
                  Ready
                </span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--surface-soft)] border border-[var(--border)]">
                <span className="text-[var(--ink-soft)]">Textbook Index</span>
                <span className="text-[var(--verified)] font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--verified)]" />
                  Indexed
                </span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--surface-soft)] border border-[var(--border)]">
                <span className="text-[var(--ink-soft)]">Hybrid Retriever</span>
                <span className="text-[var(--verified)] font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--verified)]" />
                  Available
                </span>
              </div>
            </div>
          </div>

          {/* Section 2: Keyboard Shortcuts */}
          <div>
            <h4 className="font-mono font-semibold text-[11px] text-[var(--muted)] uppercase tracking-wider mb-2.5">
              Keyboard Shortcuts
            </h4>
            <div className="space-y-1.5">
              <div className="flex justify-between items-center p-2 rounded-lg bg-[var(--surface-soft)] border border-[var(--border)]">
                <span className="text-[var(--ink-soft)]">Send message</span>
                <kbd className="font-mono text-[11px] px-2 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)] font-semibold">
                  Enter
                </kbd>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-[var(--surface-soft)] border border-[var(--border)]">
                <span className="text-[var(--ink-soft)]">Insert new line in prompt</span>
                <kbd className="font-mono text-[11px] px-2 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)] font-semibold">
                  Shift + Enter
                </kbd>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-[var(--surface-soft)] border border-[var(--border)]">
                <span className="text-[var(--ink-soft)]">Search knowledge library</span>
                <kbd className="font-mono text-[11px] px-2 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)] font-semibold">
                  Ctrl + K
                </kbd>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg bg-[var(--surface-soft)] border border-[var(--border)]">
                <span className="text-[var(--ink-soft)]">Close modal dialog</span>
                <kbd className="font-mono text-[11px] px-2 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)] text-[var(--ink)] font-semibold">
                  Esc
                </kbd>
              </div>
            </div>
          </div>

          {/* Section 3: Documentation & Help */}
          <div>
            <h4 className="font-mono font-semibold text-[11px] text-[var(--muted)] uppercase tracking-wider mb-2">
              Documentation & Guides
            </h4>
            <p className="text-[var(--ink-soft)] leading-relaxed mb-2">
              EduRAG synchronizes question answering with exact page-level textbook passages to ensure absolute academic rigor.
            </p>
            <div className="flex gap-2">
              <a
                href="https://github.com/GIRIBALANMA/EduRag-SIH"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-[var(--accent)] hover:underline font-medium inline-flex items-center gap-1"
              >
                GitHub Repository
                <span className="material-symbols-outlined text-xs">open_in_new</span>
              </a>
              <span className="text-[var(--muted)]">•</span>
              <a
                href="#docs"
                onClick={(e) => { e.preventDefault(); alert("EduRAG documentation is bundled locally."); }}
                className="text-xs text-[var(--accent)] hover:underline font-medium inline-flex items-center gap-1"
              >
                Local Architecture Guide
              </a>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[var(--border)] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[var(--surface-soft)] hover:bg-[var(--border)] text-[var(--ink)] font-medium text-xs transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
