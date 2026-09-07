import React, { useState, useRef, useEffect } from "react";
import { EXAM_COUNTDOWNS } from "../../data/mockData";

export default function TopHeader({
  currentCourse,
  courses,
  onSelectCourse,
  onToggleGraphView,
  isGraphViewOpen,
  onOpenRagTester,
  onOpenFormulas,
  onOpenPyqs,
  onOpenQuiz,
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
  const [showExamModal, setShowExamModal] = useState(false);
  const [activeGradeFilter, setActiveGradeFilter] = useState("all");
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

  const filteredCourses = activeGradeFilter === "all"
    ? courses
    : courses.filter((c) => c.grade === activeGradeFilter || (c.gradeLabel && c.gradeLabel.includes(activeGradeFilter)));

  const primaryExam = EXAM_COUNTDOWNS[0];

  return (
    <header
      className="fixed top-0 left-[var(--sidebar-width)] right-0 h-[var(--header-height)] bg-[var(--surface)]/90 backdrop-blur-md border-b border-[var(--border)] z-40 flex items-center justify-between px-5 transition-colors duration-200"
      aria-label="Workspace Header Controls"
    >
      {/* Left: Grade Level Selector & Subject Switcher */}
      <div className="flex items-center gap-3 min-w-0">
        {/* Mobile Nav Toggle */}
        <button
          onClick={onToggleMobileNav}
          className="md:hidden p-2 rounded-lg text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)] transition-colors"
          aria-label="Open Navigation Drawer"
        >
          <span className="material-symbols-outlined text-2xl">menu</span>
        </button>

        {/* Grade Filter Pills (10th / 11th / 12th / All) */}
        <div className="hidden md:flex items-center bg-[var(--surface-soft)] p-1 rounded-xl border border-[var(--border)]">
          <button
            onClick={() => setActiveGradeFilter("all")}
            className={`px-2.5 py-1 rounded-lg text-xs font-heading font-semibold transition-all cursor-pointer ${
              activeGradeFilter === "all"
                ? "bg-[var(--surface)] text-[var(--ink)] shadow-xs border border-[var(--border)]"
                : "text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            All Grades
          </button>
          <button
            onClick={() => setActiveGradeFilter("12")}
            className={`px-2.5 py-1 rounded-lg text-xs font-heading font-semibold transition-all cursor-pointer ${
              activeGradeFilter === "12"
                ? "bg-rose-500 text-white shadow-xs"
                : "text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            Class 12th
          </button>
          <button
            onClick={() => setActiveGradeFilter("10")}
            className={`px-2.5 py-1 rounded-lg text-xs font-heading font-semibold transition-all cursor-pointer ${
              activeGradeFilter === "10"
                ? "bg-sky-500 text-white shadow-xs"
                : "text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            Class 10th
          </button>
        </div>

        {/* Subject Selector Dropdown */}
        <div className="flex items-center gap-2 min-w-0">
          <div
            className={`flex items-center justify-center w-8 h-8 rounded-lg text-white font-bold shrink-0 shadow-sm ${
              currentCourse?.subjectColor === "physics"
                ? "bg-sky-600"
                : currentCourse?.subjectColor === "chemistry"
                ? "bg-emerald-600"
                : currentCourse?.subjectColor === "maths"
                ? "bg-purple-600"
                : currentCourse?.subjectColor === "biology"
                ? "bg-rose-600"
                : "bg-amber-600"
            }`}
          >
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
              className="appearance-none bg-[var(--surface-soft)] hover:bg-[var(--surface-soft)]/80 text-[var(--ink)] font-heading text-xs font-bold py-1.5 pl-3 pr-8 rounded-xl border border-[var(--border)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-all shadow-xs"
              aria-label="Select Active Subject"
            >
              {filteredCourses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.code} — {course.title} {course.gradeLabel ? `(${course.gradeLabel})` : ""}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--muted)] material-symbols-outlined text-base">
              unfold_more
            </span>
          </div>
        </div>

        {/* Exam Countdown Chip */}
        <button
          onClick={() => setShowExamModal(true)}
          className="hidden xl:flex items-center gap-2 px-3 py-1 rounded-xl bg-gradient-to-r from-rose-500/10 to-amber-500/10 border border-rose-500/30 text-xs font-medium text-[var(--ink)] hover:border-rose-500 transition-all cursor-pointer"
          title="Click to view all Board & Entrance Exam countdowns"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
          </span>
          <span className="font-heading font-bold text-rose-600 dark:text-rose-400">
            ⏳ {primaryExam.title}:
          </span>
          <span className="font-mono font-bold text-xs bg-rose-500 text-white px-1.5 py-0.2 rounded-md">
            {primaryExam.daysLeft}d left
          </span>
        </button>
      </div>

      {/* Right Controls: High School Tools & Grounding */}
      <div className="flex items-center gap-2">
        {/* Quick High School Tools Action Bar */}
        <div className="hidden lg:flex items-center gap-1.5 bg-[var(--surface-soft)] p-1 rounded-xl border border-[var(--border)]">
          <button
            onClick={onOpenFormulas}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-[var(--ink-soft)] hover:text-indigo-600 hover:bg-[var(--surface)] transition-all cursor-pointer"
            title="Open Formula & Law Revision Sheet"
          >
            <span className="material-symbols-outlined text-sm text-indigo-500">functions</span>
            <span>Formulas</span>
          </button>

          <button
            onClick={onOpenPyqs}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-[var(--ink-soft)] hover:text-amber-600 hover:bg-[var(--surface)] transition-all cursor-pointer"
            title="Open 10-Year Past Year Questions (PYQ)"
          >
            <span className="material-symbols-outlined text-sm text-amber-500">history_edu</span>
            <span>PYQs</span>
          </button>

          <button
            onClick={onOpenQuiz}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-[var(--ink-soft)] hover:text-emerald-600 hover:bg-[var(--surface)] transition-all cursor-pointer"
            title="Instant Concept Quiz (3 Questions)"
          >
            <span className="material-symbols-outlined text-sm text-emerald-500">quiz</span>
            <span>Quiz</span>
          </button>
        </div>

        {/* Local LLM Selector */}
        <div className="hidden sm:flex items-center relative">
          <select
            value={selectedRagModel}
            onChange={(e) => onSelectRagModel && onSelectRagModel(e.target.value)}
            className="appearance-none bg-[var(--surface-soft)] hover:bg-[var(--surface-soft)]/80 text-[var(--ink)] font-mono text-[11px] font-semibold py-1.5 pl-2.5 pr-7 rounded-xl border border-[var(--border)] cursor-pointer focus:outline-none focus:ring-1 focus:ring-[var(--accent)] transition-all"
            aria-label="Select AI Tutor Engine"
          >
            <option value="qwen2.5:3b">qwen2.5:3b (NCERT Tutor)</option>
            <option value="deepseek-r1:1.5b">deepseek-r1 (Derivations)</option>
          </select>
          <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[var(--muted)] material-symbols-outlined text-xs">
            arrow_drop_down
          </span>
        </div>

        {/* Grounded Sources Sidebar Toggle Button */}
        {onToggleSourceRail && (
          <button
            onClick={onToggleSourceRail}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-heading font-bold transition-all cursor-pointer shadow-xs ${
              isSourceRailOpen
                ? "bg-[var(--surface)] text-[var(--accent)] border-[var(--accent)] ring-1 ring-[var(--accent-soft)]"
                : "bg-[var(--surface-soft)] text-[var(--muted)] hover:text-[var(--ink)] border-[var(--border)]"
            }`}
            title={isSourceRailOpen ? "Collapse Grounded Sources Sidebar" : "Open Grounded Sources Sidebar"}
            aria-label="Toggle Grounded Sources Sidebar"
          >
            <span className="material-symbols-outlined text-base text-[var(--accent)]">
              auto_stories
            </span>
            <span className="hidden sm:inline">NCERT Sources</span>
            <span className="font-mono text-[10px] px-1.5 py-0.2 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] font-bold">
              {sourceCount}
            </span>
          </button>
        )}

        {/* Grounding Verification Status Pill */}
        <div className="relative" ref={popoverRef}>
          <button
            onClick={() => setShowVerificationPopover(!showVerificationPopover)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 font-heading text-xs font-bold cursor-pointer transition-all hover:shadow-xs"
            title="Grounded NCERT Evidence Status"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>NCERT Grounded</span>
          </button>

          {/* Verification Popover */}
          {showVerificationPopover && (
            <div className="absolute right-0 top-11 w-72 bg-[var(--surface)] border border-[var(--border)] rounded-2xl shadow-2xl p-4 z-50 animate-entrance text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border)] mb-2.5">
                <div className="flex items-center gap-1.5 font-heading font-bold text-[var(--ink)]">
                  <span className="material-symbols-outlined text-base text-emerald-500">
                    verified
                  </span>
                  <span>Strict NCERT RAG</span>
                </div>
                <span className="font-mono text-[10px] text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/40 px-2 py-0.5 rounded-full font-bold">
                  Class 10-12
                </span>
              </div>

              <p className="text-[var(--ink-soft)] leading-relaxed mb-3">
                All answers are verified against officially indexed NCERT, CBSE Board textbooks and syllabus blueprints.
              </p>

              <div className="space-y-1.5 font-mono text-[11px] bg-[var(--surface-soft)] p-2.5 rounded-xl border border-[var(--border)] text-[var(--muted)]">
                <div className="flex justify-between">
                  <span>Current Textbook:</span>
                  <span className="text-[var(--ink)] font-semibold truncate max-w-[120px]">{currentCourse?.textbook || "NCERT"}</span>
                </div>
                <div className="flex justify-between">
                  <span>Confidence Threshold:</span>
                  <span className="text-emerald-600 font-semibold">&gt; 90% (Strict)</span>
                </div>
                <div className="flex justify-between">
                  <span>AI Tutor Model:</span>
                  <span className="text-[var(--ink)] font-semibold">{selectedRagModel}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Exam Countdown Modal */}
      {showExamModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-entrance">
          <div className="bg-[var(--surface)] border border-[var(--border)] w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-[var(--border)] flex items-center justify-between bg-[var(--surface-soft)]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500 to-red-600 text-white flex items-center justify-center shadow-sm">
                  <span className="material-symbols-outlined text-xl">event</span>
                </div>
                <div>
                  <h3 className="font-heading font-bold text-base text-[var(--ink)]">
                    Board & Competitive Exam Timelines 2026
                  </h3>
                  <p className="text-xs text-[var(--muted)]">Target milestones for 10th & 12th standards</p>
                </div>
              </div>
              <button
                onClick={() => setShowExamModal(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--border)]"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            <div className="p-5 space-y-3">
              {EXAM_COUNTDOWNS.map((exam) => (
                <div
                  key={exam.id}
                  className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)]/50 flex items-center justify-between glow-card"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${exam.color} text-white flex items-center justify-center shadow-sm`}>
                      <span className="material-symbols-outlined text-xl">{exam.icon}</span>
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-sm text-[var(--ink)]">{exam.title}</h4>
                      <p className="text-xs text-[var(--muted)] font-mono">{exam.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-heading font-extrabold text-lg text-rose-600 dark:text-rose-400">
                      {exam.daysLeft}
                    </span>
                    <span className="text-[10px] text-[var(--muted)] block font-medium">days left</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
