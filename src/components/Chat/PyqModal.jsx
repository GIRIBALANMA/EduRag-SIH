import React, { useState } from "react";
import { HIGH_SCHOOL_PYQS } from "../../data/mockData";

export default function PyqModal({ isOpen, onClose, currentSubject }) {
  const [selectedSubject, setSelectedSubject] = useState(currentSubject || "All");
  const [expandedId, setExpandedId] = useState(HIGH_SCHOOL_PYQS[0]?.id || null);

  if (!isOpen) return null;

  const subjects = ["All", "Physics", "Chemistry", "Mathematics"];

  const filteredPyqs = HIGH_SCHOOL_PYQS.filter((q) => {
    return selectedSubject === "All" || q.subject.toLowerCase() === selectedSubject.toLowerCase();
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-entrance">
      <div className="bg-[var(--surface)] border border-[var(--border)] w-full max-w-3xl max-h-[85vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[var(--border)] flex items-center justify-between bg-[var(--surface-soft)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-md">
              <span className="material-symbols-outlined text-2xl">history_edu</span>
            </div>
            <div>
              <h2 className="font-heading font-bold text-lg text-[var(--ink)]">
                10-Year Past Year Questions (PYQs)
              </h2>
              <p className="text-xs text-[var(--muted)]">
                Repeated Board & Competitive Exam Questions with Step-by-Step Marking Scheme
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--border)] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Filter Controls */}
        <div className="p-4 border-b border-[var(--border)] flex items-center gap-2 bg-[var(--surface)]">
          {subjects.map((sub) => (
            <button
              key={sub}
              onClick={() => setSelectedSubject(sub)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                selectedSubject === sub
                  ? "bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-500/70 dark:border-amber-400 shadow-xs ring-1 ring-amber-500/20"
                  : "bg-[var(--surface-soft)] text-[var(--ink-soft)] hover:text-[var(--ink)] border border-transparent"
              }`}
            >
              {sub}
            </button>
          ))}
        </div>

        {/* Question List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {filteredPyqs.map((q) => {
            const isExpanded = expandedId === q.id;
            return (
              <div
                key={q.id}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface-soft)]/50 overflow-hidden transition-all glow-card"
              >
                <div
                  onClick={() => setExpandedId(isExpanded ? null : q.id)}
                  className="p-4 flex items-start justify-between gap-4 cursor-pointer hover:bg-[var(--surface-soft)] transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
                        {q.year}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300">
                        {q.marks}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {q.subject}
                      </span>
                    </div>
                    <h3 className="font-heading font-semibold text-sm text-[var(--ink)]">
                      {q.question}
                    </h3>
                  </div>

                  <span className="material-symbols-outlined text-[var(--muted)] text-xl transition-transform duration-200 mt-1">
                    {isExpanded ? "expand_less" : "expand_more"}
                  </span>
                </div>

                {isExpanded && (
                  <div className="p-4 border-t border-[var(--border)] bg-[var(--surface)] space-y-3">
                    <div className="flex items-center justify-between text-xs text-[var(--muted)] pb-2 border-b border-[var(--border)]">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs">book</span>
                        {q.chapter}
                      </span>
                      <span className="text-emerald-600 font-medium flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs">check_circle</span>
                        CBSE Official Marking Solution
                      </span>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-[var(--ink)] uppercase tracking-wider mb-1.5">
                        Step-by-Step Marking Breakdown:
                      </h4>
                      <p className="text-xs text-[var(--ink-soft)] leading-relaxed font-sans bg-[var(--surface-soft)] p-3 rounded-lg border border-[var(--border)]">
                        {q.solutionSummary}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
