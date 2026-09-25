import React, { useState } from "react";
import { HIGH_SCHOOL_FORMULAS } from "../../data/mockData";

export default function FormulaModal({ isOpen, onClose, currentSubject }) {
  const [selectedSubject, setSelectedSubject] = useState(currentSubject || "All");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState(null);

  if (!isOpen) return null;

  const subjects = ["All", "Physics", "Chemistry", "Mathematics", "Biology"];

  // Helper to convert any raw LaTeX into clean, readable math text
  const cleanMathText = (str) => {
    if (!str) return "";
    return str
      .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "($1 / $2)")
      .replace(/\\mathcal\{E\}/g, "ℰ")
      .replace(/\\Phi_B/g, "Φ_B")
      .replace(/\\varepsilon_0/g, "ε₀")
      .replace(/\\varepsilon/g, "ε")
      .replace(/\\pi/g, "π")
      .replace(/\\theta/g, "θ")
      .replace(/\\mu/g, "μ")
      .replace(/\\lambda/g, "λ")
      .replace(/\\vec\{([^}]+)\}/g, "$1")
      .replace(/\\cdot/g, "·")
      .replace(/\\times/g, "×")
      .replace(/\\implies/g, "⟹")
      .replace(/\\int/g, "∫")
      .replace(/\\left\(/g, "(")
      .replace(/\\right\)/g, ")")
      .replace(/\\left\|/g, "|")
      .replace(/\\right\|/g, "|")
      .replace(/\\text\{([^}]+)\}/g, "$1")
      .replace(/\\circ/g, "°")
      .replace(/\\quad/g, " ")
      .replace(/\\;/g, " ")
      .replace(/\\,/g, " ")
      .replace(/\\/g, "");
  };

  const filteredFormulas = HIGH_SCHOOL_FORMULAS.map((f) => ({
    ...f,
    displayFormula: cleanMathText(f.formula)
  })).filter((item) => {
    const matchSubject = selectedSubject === "All" || item.subject.toLowerCase() === selectedSubject.toLowerCase();
    const matchQuery =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.displayFormula.toLowerCase().includes(searchQuery.toLowerCase()) ||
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
      <div className="bg-[var(--surface)] border border-[var(--border)] w-full max-w-3xl max-h-[85vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[var(--border)] flex items-center justify-between bg-[var(--surface-soft)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 font-bold">
              <span className="material-symbols-outlined text-2xl">functions</span>
            </div>
            <div>
              <h2 className="font-heading font-extrabold text-lg text-[var(--ink)]">
                High School Formula & Law Cheat-Sheet
              </h2>
              <p className="text-xs text-[var(--muted)]">
                Clean text equations for Class 10th–12th Boards, JEE & NEET (NCERT Grounded)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl flex items-center justify-center text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--border)] transition-colors cursor-pointer"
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
                className={`px-3 py-1.5 rounded-xl text-xs font-heading font-bold transition-all cursor-pointer ${
                  selectedSubject === sub
                    ? "bg-indigo-50/80 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-500/70 dark:border-indigo-400 shadow-xs ring-1 ring-indigo-500/20"
                    : "bg-[var(--surface-soft)] text-[var(--ink-soft)] hover:text-[var(--ink)] hover:bg-[var(--border)] border border-transparent"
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
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
              className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] hover:border-indigo-300 dark:hover:border-indigo-800 transition-all shadow-2xs glow-card"
            >
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`text-[10px] font-heading font-extrabold px-2.5 py-0.5 rounded-full border ${
                        f.subject === "Physics"
                          ? "bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800"
                          : f.subject === "Chemistry"
                          ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                          : f.subject === "Mathematics"
                          ? "bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800"
                          : "bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800"
                      }`}
                    >
                      {f.subject} • Class {f.grade}
                    </span>
                    <span className="text-[11px] text-[var(--muted)] font-mono font-medium">
                      {f.ncertPage}
                    </span>
                  </div>
                  <h3 className="font-heading font-extrabold text-base text-[var(--ink)]">
                    {f.title}
                  </h3>
                </div>

                <button
                  onClick={() => handleCopy(f.id, f.displayFormula)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-heading font-bold border border-[var(--border)] bg-[var(--surface-soft)] hover:bg-indigo-600 hover:text-white text-[var(--ink)] transition-all cursor-pointer shrink-0 shadow-2xs"
                  title="Copy Formula Equation"
                >
                  <span className="material-symbols-outlined text-sm">
                    {copiedId === f.id ? "check" : "content_copy"}
                  </span>
                  <span>{copiedId === f.id ? "Copied!" : "Copy"}</span>
                </button>
              </div>

              {/* Clean Readable Text Formula Display Box */}
              <div className="p-4 my-3 rounded-2xl bg-indigo-50/50 dark:bg-slate-900 border-2 border-indigo-100 dark:border-slate-800 text-indigo-700 dark:text-indigo-300 font-sans sm:font-mono text-base sm:text-lg font-bold tracking-wide shadow-xs overflow-x-auto select-text flex items-center gap-2">
                <span className="text-[10px] font-heading font-extrabold px-2 py-0.5 rounded-md bg-indigo-600 text-white uppercase shrink-0">
                  Equation
                </span>
                <span className="leading-relaxed">{f.displayFormula}</span>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-2 font-normal">
                {f.description}
              </p>

              <div className="mt-3 pt-2.5 border-t border-[var(--border)] flex items-center justify-between text-[11px] text-[var(--muted)] font-medium">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs text-indigo-500">auto_stories</span>
                  {f.chapter}
                </span>
                <span className="text-emerald-600 font-bold flex items-center gap-1">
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
