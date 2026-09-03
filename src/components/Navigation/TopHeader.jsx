import React, { useState } from "react";

export default function TopHeader({
  currentCourse,
  courses,
  onSelectCourse,
  onToggleGraphView,
  isGraphViewOpen,
  onOpenRagTester,
  selectedRagModel,
  onSelectRagModel,
  isSentenceDesignerEnabled = true,
  onToggleSentenceDesigner
}) {
  const [showVerificationPopover, setShowVerificationPopover] = useState(false);

  return (
    <header className="fixed top-0 h-16 bg-surface/95 dark:bg-tertiary/95 backdrop-blur-md border-b border-line-border dark:border-outline-variant flex justify-between items-center px-6 ml-sidebar-w w-[calc(100%-96px)] z-40 transition-all duration-200">
      {/* Workspace Brand & Subject Selector */}
      <div className="flex items-center gap-3">
        <h1 className="font-fraunces text-xl font-bold text-primary dark:text-on-primary tracking-tight flex items-center gap-2">
          EduRAG Workspace
        </h1>
        <span className="hidden sm:inline-block h-4 w-[1px] bg-line-border/60 dark:bg-outline-variant/60" />
        
        {/* Select Subject Dropdown Selector */}
        <select
          value={currentCourse?.id}
          onChange={(e) => {
            const selected = courses.find((c) => c.id === e.target.value);
            if (selected) onSelectCourse(selected);
          }}
          className="bg-primary dark:bg-tertiary-container text-on-primary font-mono text-xs font-bold px-3.5 py-1.5 rounded-xl border border-amber-deep/40 cursor-pointer focus:outline-none focus:ring-1 focus:ring-amber-deep shadow-sm"
        >
          {courses.map((course) => (
            <option key={course.id} value={course.id} className="bg-primary dark:bg-tertiary-container text-on-primary font-bold">
              {course.code} - {course.title}
            </option>
          ))}
        </select>
      </div>

      {/* Header Controls & Verification Tools */}
      <div className="flex items-center gap-3">
        {/* LLM Sentence Designer Toggle & Model Selector */}
        <div className="flex items-center gap-2 bg-primary dark:bg-tertiary-container border border-amber-deep/40 px-3 py-1 rounded-full font-mono text-xs shadow-sm">
          <button
            onClick={() => onToggleSentenceDesigner && onToggleSentenceDesigner(!isSentenceDesignerEnabled)}
            className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              isSentenceDesignerEnabled
                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                : "bg-surface-container-high text-slate-400 border border-slate-700"
            }`}
            title={isSentenceDesignerEnabled ? "Sentence Designer ENABLED: Enhanced LLM Synthesis" : "Sentence Designer DISABLED: Direct RAG Retrieval Excerpts"}
          >
            <span className={`w-2 h-2 rounded-full ${isSentenceDesignerEnabled ? "bg-emerald-400 animate-pulse" : "bg-slate-500"}`} />
            <span>{isSentenceDesignerEnabled ? "Sentence Builder: ON" : "Sentence Builder: OFF"}</span>
          </button>

          {isSentenceDesignerEnabled && (
            <select
              value={selectedRagModel}
              onChange={(e) => onSelectRagModel && onSelectRagModel(e.target.value)}
              className="bg-transparent text-amber-deep font-bold focus:outline-none cursor-pointer text-xs"
            >
              <option value="qwen2.5:3b" className="bg-primary text-on-primary font-bold">qwen2.5:3b (Fast)</option>
              <option value="deepseek-r1:1.5b" className="bg-primary text-on-primary font-bold">deepseek-r1:1.5b (Reasoning)</option>
            </select>
          )}
        </div>

        {/* RAG Vector Query Tester Launch Button */}
        <button
          onClick={onOpenRagTester}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-amber-deep hover:bg-amber-deep/90 text-white rounded-full font-mono text-xs font-bold transition-all shadow-sm cursor-pointer"
          title="Launch Interactive RAG Query Tester"
        >
          <span className="material-symbols-outlined text-sm">manage_search</span>
          <span>RAG Query Tester</span>
        </button>

        {/* Action Icons */}
        <div className="flex items-center gap-2 text-slate dark:text-slate-light relative">
          {/* Verified Tooltip Icon */}
          <button
            onClick={() => setShowVerificationPopover(!showVerificationPopover)}
            className={`p-1.5 rounded-md transition-colors ${
              showVerificationPopover
                ? "bg-amber-deep/20 text-amber-deep"
                : "hover:text-primary dark:hover:text-on-primary hover:bg-surface-container-high dark:hover:bg-tertiary-container"
            }`}
            title="Citation Verification Status"
          >
            <span className="material-symbols-outlined text-xl">verified_user</span>
          </button>

          {showVerificationPopover && (
            <div className="absolute right-0 top-10 w-72 bg-surface-high-contrast dark:bg-tertiary-container border border-line-border dark:border-outline-variant shadow-xl rounded-xl p-4 z-50 text-xs animate-in fade-in zoom-in-95">
              <div className="flex items-center gap-2 font-mono font-bold text-amber-deep mb-1">
                <span className="material-symbols-outlined text-base">verified</span>
                Verification Engine Active
              </div>
              <p className="font-inter text-slate dark:text-slate-light leading-relaxed">
                All RAG answers enforce strict cosine similarity thresholds against peer-reviewed Tamil Nadu State Board textbooks with zero-hallucination guarantees.
              </p>
            </div>
          )}

          {/* Knowledge Graph View Toggle */}
          <button
            onClick={onToggleGraphView}
            className={`p-1.5 rounded-md transition-colors flex items-center gap-1 font-mono text-xs ${
              isGraphViewOpen
                ? "bg-primary text-on-primary font-semibold"
                : "hover:text-primary dark:hover:text-on-primary hover:bg-surface-container-high dark:hover:bg-tertiary-container"
            }`}
            title="Toggle Concept Knowledge Graph"
          >
            <span className="material-symbols-outlined text-xl">account_tree</span>
          </button>
        </div>
      </div>
    </header>
  );
}
