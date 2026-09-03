import React from "react";

export default function ArchivePage({ onNavigateToCourse }) {
  return (
    <div className="w-full h-full bg-surface-high-contrast flex flex-col overflow-hidden text-slate-800 dark:text-slate-100">
      
      {/* Page Header */}
      <div className="flex items-center justify-between px-8 py-5 border-b border-line-border/40 bg-surface-container-low/50 shrink-0">
        <div>
          <h1 className="font-fraunces text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2.5">
            <span className="material-symbols-outlined text-amber-deep text-2xl">inventory_2</span>
            Archived Semesters & Historical Knowledge Bases
          </h1>
          <p className="font-mono text-xs text-slate-500 dark:text-slate-400 mt-1">
            Read-only Archives, Past Academic Semesters & Historical Benchmark Datasets
          </p>
        </div>

        {onNavigateToCourse && (
          <button
            onClick={onNavigateToCourse}
            className="px-4 py-2 bg-surface-container-high hover:bg-slate-700 rounded-xl border border-line-border/40 font-mono text-xs font-bold transition-all flex items-center gap-2 text-slate-200"
          >
            <span className="material-symbols-outlined text-base">school</span>
            Active Workspace
          </button>
        )}
      </div>

      {/* Content */}
      <div className="flex-grow p-8 flex items-center justify-center">
        <div className="max-w-md text-center space-y-3 p-8 bg-surface-container-lowest/40 rounded-2xl border border-line-border/50">
          <div className="w-12 h-12 bg-amber-deep/15 text-amber-deep rounded-2xl flex items-center justify-center mx-auto mb-2">
            <span className="material-symbols-outlined text-3xl">inventory</span>
          </div>
          <h3 className="font-fraunces text-lg font-bold text-slate-900 dark:text-white">
            Semester Archives (Spring 2025 - Fall 2025)
          </h3>
          <p className="font-mono text-xs text-slate-400">
            All current active courses (Computer Science Class 12, Chemistry, Physics) are active in your primary RAG store.
          </p>
        </div>
      </div>

    </div>
  );
}
