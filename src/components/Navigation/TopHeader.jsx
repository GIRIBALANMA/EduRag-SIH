import React, { useState, useRef, useEffect } from "react";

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
  onToggleSentenceDesigner,
  onToggleMobileNav,
  onToggleSourceRail,
  isSourceRailOpen = true,
  sourceCount = 0
}) {
  const [showVerificationPopover, setShowVerificationPopover] = useState(false);
  const popoverRef = useRef(null);

  // Close popover when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        setShowVerificationPopover(false);
      }
    }
    if (showVerificationPopover) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showVerificationPopover]);

  return (
    <header
      className="fixed top-0 left-[var(--sidebar-width)] right-0 h-[var(--header-height)] bg-[var(--surface)]/95 dark:bg-[var(--surface)]/95 backdrop-blur-sm border-b border-[var(--border)] z-40 flex items-center justify-between px-6 transition-colors duration-200"
      aria-label="Workspace Header Controls"
    >
      {/* Left: Course & Subject Selector */}
      <div className="flex items-center gap-3 min-w-0">
        {/* Mobile Nav Toggle */}
        <button
          onClick={onToggleMobileNav}
          className="md:hidden p-2 rounded-lg text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)] transition-colors"
          aria-label="Open Navigation Drawer"
        >
          <span className="material-symbols-outlined text-2xl">menu</span>
        </button>

        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--surface-soft)] text-[var(--ink)] border border-[var(--border)] shrink-0">
            <span className="material-symbols-outlined text-lg">
              {currentCourse?.icon || "school"}
            </span>
          </div>

          <div className="relative">
            <select
              value={currentCourse?.id || ""}
              onChange={(e) => {
                const found = courses.find((c) => c.id === e.target.value);
                if (found) onSelectCourse(found);
              }}
              className="appearance-none bg-[var(--surface-soft)] hover:bg-[var(--surface-soft)]/80 text-[var(--ink)] font-sans text-xs font-semibold py-1.5 pl-3 pr-8 rounded-lg border border-[var(--border)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--verified)] focus:border-transparent transition-all shadow-2xs"
              aria-label="Select Active Course"
            >
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.code} — {course.title}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[var(--muted)] material-symbols-outlined text-base">
              unfold_more
            </span>
          </div>

          <span className="hidden sm:inline-block text-[11px] font-mono text-[var(--muted)] bg-[var(--surface-soft)] px-2 py-0.5 rounded border border-[var(--border)] shrink-0">
            Spring 2026
          </span>
        </div>
      </div>

      {/* Right Controls: Sentence Builder, Model Selector, Benchmarking & Grounding */}
      <div className="flex items-center gap-2.5">
        {/* Sentence Builder Toggle */}
        <div className="hidden lg:flex items-center bg-[var(--surface-soft)] border border-[var(--border)] rounded-lg p-1 text-xs font-sans">
          <button
            onClick={() => onToggleSentenceDesigner && onToggleSentenceDesigner(!isSentenceDesignerEnabled)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${
              isSentenceDesignerEnabled
                ? "bg-[var(--surface)] text-[var(--verified)] shadow-xs border border-[var(--border)]"
                : "text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
            title={
              isSentenceDesignerEnabled
                ? "Sentence Builder ON: Generate explanations using the local LLM."
                : "Sentence Builder OFF: Use direct textbook excerpts."
            }
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isSentenceDesignerEnabled ? "bg-[var(--verified)]" : "bg-[var(--muted)]"
              }`}
            />
            <span>Sentence Builder: {isSentenceDesignerEnabled ? "ON" : "OFF"}</span>
          </button>
        </div>

        {/* Local LLM Selector */}
        {isSentenceDesignerEnabled && (
          <div className="hidden sm:flex items-center relative">
            <select
              value={selectedRagModel}
              onChange={(e) => onSelectRagModel && onSelectRagModel(e.target.value)}
              className="appearance-none bg-[var(--surface-soft)] hover:bg-[var(--surface-soft)]/80 text-[var(--ink)] font-mono text-[11px] font-semibold py-1.5 pl-2.5 pr-7 rounded-lg border border-[var(--border)] cursor-pointer focus:outline-none focus:ring-1 focus:ring-[var(--verified)] transition-all"
              aria-label="Select Local LLM Inference Engine"
            >
              <option value="qwen2.5:3b">qwen2.5:3b (Fast)</option>
              <option value="deepseek-r1:1.5b">deepseek-r1:1.5b (Reasoning)</option>
            </select>
            <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[var(--muted)] material-symbols-outlined text-xs">
              arrow_drop_down
            </span>
          </div>
        )}

        {/* RAG Query Tester Button */}
        <button
          onClick={onOpenRagTester}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--surface-soft)] hover:bg-[var(--surface-soft)]/80 text-[var(--ink)] border border-[var(--border)] text-xs font-medium transition-all shadow-2xs cursor-pointer"
          title="Open Retrieval Benchmarking & Golden Suite"
        >
          <span className="material-symbols-outlined text-sm text-[var(--accent)]">science</span>
          <span className="hidden sm:inline">Test Retrieval</span>
        </button>

        {/* Knowledge Graph Overlay Toggle */}
        <button
          onClick={onToggleGraphView}
          className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
            isGraphViewOpen
              ? "bg-[var(--verified-soft)] text-[var(--verified)] border-[var(--verified)]"
              : "bg-[var(--surface-soft)] text-[var(--muted)] hover:text-[var(--ink)] border-[var(--border)]"
          }`}
          title={isGraphViewOpen ? "Hide Concept Knowledge Graph" : "Explore Concept Knowledge Graph"}
          aria-label="Toggle Concept Graph"
        >
          <span className="material-symbols-outlined text-lg">account_tree</span>
        </button>

        {/* Grounded Sources Sidebar Toggle Button */}
        {onToggleSourceRail && (
          <button
            onClick={onToggleSourceRail}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer shadow-2xs ${
              isSourceRailOpen
                ? "bg-[var(--surface-soft)] text-[var(--ink)] border-[var(--verified)] ring-1 ring-[var(--verified-soft)]"
                : "bg-[var(--surface-soft)] text-[var(--muted)] hover:text-[var(--ink)] border-[var(--border)]"
            }`}
            title={isSourceRailOpen ? "Collapse Grounded Sources Sidebar" : "Open Grounded Sources Sidebar"}
            aria-label="Toggle Grounded Sources Sidebar"
          >
            <span className="material-symbols-outlined text-base text-[var(--verified)]">
              article
            </span>
            <span className="hidden sm:inline">Grounded Sources</span>
            <span className="font-mono text-[10px] px-1.5 py-0.2 rounded-full bg-[var(--verified-soft)] text-[var(--verified)] font-bold">
              {sourceCount}
            </span>
          </button>
        )}

        {/* Grounding Verification Status Pill */}
        <div className="relative" ref={popoverRef}>
          <button
            onClick={() => setShowVerificationPopover(!showVerificationPopover)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--verified-soft)] text-[var(--verified)] border border-[var(--verified)]/30 font-sans text-xs font-semibold cursor-pointer transition-all hover:shadow-xs"
            title="Grounded Evidence Status"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--verified)] animate-pulse" />
            <span>Grounded</span>
          </button>

          {/* Verification Popover */}
          {showVerificationPopover && (
            <div className="absolute right-0 top-10 w-72 bg-[var(--surface)] border border-[var(--border)] rounded-xl shadow-xl p-4 z-50 animate-entrance text-xs font-sans">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border)] mb-2.5">
                <div className="flex items-center gap-1.5 font-semibold text-[var(--ink)]">
                  <span className="material-symbols-outlined text-base text-[var(--verified)]">
                    verified
                  </span>
                  <span>Grounding Active</span>
                </div>
                <span className="font-mono text-[10px] text-[var(--verified)] bg-[var(--verified-soft)] px-2 py-0.5 rounded-full font-semibold">
                  Strict RAG
                </span>
              </div>

              <p className="text-[var(--ink-soft)] leading-relaxed mb-3">
                All cited claims in generated responses are mapped to retrieved textbook passages. Unsupported statements are omitted.
              </p>

              <div className="space-y-1.5 font-mono text-[11px] bg-[var(--surface-soft)] p-2.5 rounded-lg border border-[var(--border)] text-[var(--muted)]">
                <div className="flex justify-between">
                  <span>Retriever Top-K:</span>
                  <span className="text-[var(--ink)] font-semibold">5 passages</span>
                </div>
                <div className="flex justify-between">
                  <span>Temperature:</span>
                  <span className="text-[var(--ink)] font-semibold">0.2 (deterministic)</span>
                </div>
                <div className="flex justify-between">
                  <span>Model:</span>
                  <span className="text-[var(--ink)] font-semibold">{selectedRagModel}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
