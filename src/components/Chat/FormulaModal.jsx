import React, { useState } from "react";
import { HIGH_SCHOOL_FORMULAS } from "../../data/mockData";

export default function FormulaModal({ isOpen, onClose, currentSubject }) {
  const [selectedSubject, setSelectedSubject] = useState(currentSubject || "All");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState(null);

  if (!isOpen) return null;

  const subjects = ["All", "Physics", "Chemistry", "Mathematics", "Biology"];

  const filteredFormulas = HIGH_SCHOOL_FORMULAS.filter((item) => {
    const matchSubject = selectedSubject === "All" || item.subject.toLowerCase() === selectedSubject.toLowerCase();
    const matchQuery =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.chapter.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSubject && matchQuery;
  });

  const handleCopy = (id, formula) => {
    navigator.clipboard.writeText(formula);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-entrance">
      <div className="bg-[var(--surface)] border border-[var(--border)] w-full max-w-3xl max-h-[85vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[var(--border)] flex items-center justify-between bg-[var(--surface-soft)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-md">
              <span className="material-symbols-outlined text-2xl">functions</span>
            </div>
            <div>
              <h2 className="font-heading font-bold text-lg text-[var(--ink)]">
                High School Formula & Law Cheat-Sheet
              </h2>
              <p className="text-xs text-[var(--muted)]">
                Quick revision for Class 10th-12th Boards, JEE & NEET (NCERT Grounded)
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

        {/* Filter Controls & Search */}
        <div className="p-4 border-b border-[var(--border)] flex flex-wrap items-center justify-between gap-3 bg-[var(--surface)]">
          <div className="flex items-center gap-1.5 flex-wrap">
            {subjects.map((sub) => (
              <button
                key={sub}
                onClick={() => setSelectedSubject(sub)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedSubject === sub
                    ? "bg-[var(--accent)] text-white shadow-sm"
                    : "bg-[var(--surface-soft)] text-[var(--ink-soft)] hover:text-[var(--ink)]"
                }`}
              >
                {sub}
              </button>
            ))}
          </div>

          <div className="relative flex-1 max-w-xs min-w-[200px]">
            <input
              type="text"
              placeholder="Search formula, law, theorem..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-[var(--border)] bg-[var(--surface-soft)] text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            />
            <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-sm text-[var(--muted)]">
              search
            </span>
          </div>
        </div>

        {/* Formula Cards List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {filteredFormulas.map((f) => (
            <div
              key={f.id}
              className="p-4 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)]/50 hover:bg-[var(--surface-soft)] transition-all glow-card"
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        f.subject === "Physics"
                          ? "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300"
                          : f.subject === "Chemistry"
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
                          : f.subject === "Mathematics"
                          ? "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300"
                          : "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300"
                      }`}
                    >
                      {f.subject} • Class {f.grade}
                    </span>
                    <span className="text-[11px] text-[var(--muted)] font-mono">
                      {f.ncertPage}
                    </span>
                  </div>
                  <h3 className="font-heading font-semibold text-base text-[var(--ink)]">
                    {f.title}
                  </h3>
                </div>

                <button
                  onClick={() => handleCopy(f.id, f.formula)}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-medium border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-soft)] hover:text-[var(--accent)] transition-colors cursor-pointer shrink-0"
                  title="Copy Formula LaTeX"
                >
                  <span className="material-symbols-outlined text-sm">
                    {copiedId === f.id ? "check" : "content_copy"}
                  </span>
                  <span>{copiedId === f.id ? "Copied!" : "Copy"}</span>
                </button>
              </div>

              {/* Formula Display Box */}
              <div className="p-3 my-2 rounded-lg bg-[var(--surface)] border border-[var(--border)] font-mono text-sm text-[var(--accent)] font-bold tracking-wide shadow-inner overflow-x-auto">
                {f.formula}
              </div>

              <p className="text-xs text-[var(--ink-soft)] leading-relaxed mt-2">
                {f.description}
              </p>

              <div className="mt-2.5 pt-2 border-t border-[var(--border)]/60 flex items-center justify-between text-[11px] text-[var(--muted)]">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">auto_stories</span>
                  {f.chapter}
                </span>
                <span className="text-[var(--verified)] font-medium flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">verified</span>
                  NCERT Verified
                </span>
              </div>
            </div>
          ))}

          {filteredFormulas.length === 0 && (
            <div className="text-center py-12 text-[var(--muted)] text-xs">
              No formulas found matching your search.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
