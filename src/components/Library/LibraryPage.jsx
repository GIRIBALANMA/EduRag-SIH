import React from "react";

export default function LibraryPage({ courses, onNavigateToExtractor }) {
  return (
    <div className="w-full h-full bg-surface-high-contrast flex flex-col overflow-hidden text-slate-800 dark:text-slate-100">
      
      {/* Page Header */}
      <div className="flex items-center justify-between px-8 py-5 border-b border-line-border/40 bg-surface-container-low/50 shrink-0">
        <div>
          <h1 className="font-fraunces text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2.5">
            <span className="material-symbols-outlined text-amber-deep text-2xl">library_books</span>
            EduRAG Academic Repository & Library
          </h1>
          <p className="font-mono text-xs text-slate-500 dark:text-slate-400 mt-1">
            Vector-Indexed Textbooks, Course Materials & Pedagogical Knowledge Bases
          </p>
        </div>

        <button
          onClick={onNavigateToExtractor}
          className="px-4 py-2 bg-amber-deep hover:bg-amber-600 text-white rounded-xl font-sans text-xs font-bold shadow-md transition-all flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-base">auto_awesome</span>
          Open KB Extractor Workstation
        </button>
      </div>

      {/* Library Grid Content */}
      <div className="flex-grow overflow-y-auto p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map((c) => (
            <div
              key={c.id}
              className="bg-surface-container-lowest/40 border border-line-border/60 hover:border-amber-deep/40 rounded-2xl p-6 flex flex-col justify-between gap-5 transition-all shadow-sm"
            >
              <div className="flex items-start gap-4">
                <div className="p-3.5 bg-amber-deep/15 text-amber-deep rounded-xl shrink-0">
                  <span className="material-symbols-outlined text-3xl">{c.icon}</span>
                </div>
                <div>
                  <h2 className="font-fraunces text-xl font-bold text-slate-900 dark:text-white">
                    {c.title}
                  </h2>
                  <p className="font-mono text-xs text-slate-400 mt-1">
                    {c.textbook} ({c.code})
                  </p>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-300 mt-3">
                    <span className="bg-surface-container-high px-2.5 py-1 rounded-lg border border-line-border/40">
                      {c.pagesIndexed} Pages Indexed
                    </span>
                    <span className="bg-surface-container-high px-2.5 py-1 rounded-lg border border-line-border/40">
                      {c.chunkCount} Vector Chunks
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-line-border/30">
                <span className="font-mono text-xs text-emerald-400 font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Active RAG Store
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => alert(`Re-indexing vector store for ${c.textbook}...`)}
                    className="font-mono text-xs bg-surface-container-high hover:bg-slate-700 px-3 py-1.5 rounded-lg border border-line-border/40 transition-colors font-bold flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-sm">sync</span>
                    Re-Index
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
