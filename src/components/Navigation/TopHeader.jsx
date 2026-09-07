import React, { useState, useRef, useEffect } from "react";
import { EXAM_COUNTDOWNS } from "../../data/mockData";

export default function TopHeader({
  currentCourse,
  courses,
  onSelectCourse,
  onOpenFormulas,
  onOpenPyqs,
  onOpenQuiz,
  onToggleMobileNav,
  onToggleSourceRail,
  isSourceRailOpen = true,
  sourceCount = 0
}) {
  const [showVerificationPopover, setShowVerificationPopover] = useState(false);
  const [showExamModal, setShowExamModal] = useState(false);
  const [showSubjectMenu, setShowSubjectMenu] = useState(false);
  const popoverRef = useRef(null);
  const subjectMenuRef = useRef(null);

  // Close popovers when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        setShowVerificationPopover(false);
      }
      if (subjectMenuRef.current && !subjectMenuRef.current.contains(event.target)) {
        setShowSubjectMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const primaryExam = EXAM_COUNTDOWNS[0];

  const getSubjectColor = (color) => {
    switch (color) {
      case "physics":
        return { bg: "bg-sky-500", text: "text-sky-500", soft: "bg-sky-50 dark:bg-sky-950/60", border: "border-sky-200 dark:border-sky-800" };
      case "chemistry":
        return { bg: "bg-emerald-500", text: "text-emerald-500", soft: "bg-emerald-50 dark:bg-emerald-950/60", border: "border-emerald-200 dark:border-emerald-800" };
      case "maths":
        return { bg: "bg-purple-500", text: "text-purple-500", soft: "bg-purple-50 dark:bg-purple-950/60", border: "border-purple-200 dark:border-purple-800" };
      case "biology":
        return { bg: "bg-rose-500", text: "text-rose-500", soft: "bg-rose-50 dark:bg-rose-950/60", border: "border-rose-200 dark:border-rose-800" };
      default:
        return { bg: "bg-amber-500", text: "text-amber-500", soft: "bg-amber-50 dark:bg-amber-950/60", border: "border-amber-200 dark:border-amber-800" };
    }
  };

  const activeColor = getSubjectColor(currentCourse?.subjectColor);

  return (
    <header
      className="fixed top-0 left-[var(--sidebar-width)] right-0 h-[var(--header-height)] bg-[var(--surface)]/90 backdrop-blur-md border-b border-[var(--border)] z-40 flex items-center justify-between px-6 transition-all duration-200"
      aria-label="Workspace Header Controls"
    >
      {/* ─── LEFT ZONE: Subject Switcher ─── */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onToggleMobileNav}
          className="md:hidden p-2 rounded-xl text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)] transition-colors cursor-pointer"
          aria-label="Open Navigation Drawer"
        >
          <span className="material-symbols-outlined text-2xl">menu</span>
        </button>

        {/* Unified Subject Dropdown Trigger */}
        <div className="relative" ref={subjectMenuRef}>
          <button
            onClick={() => setShowSubjectMenu(!showSubjectMenu)}
            className="flex items-center gap-2.5 px-3 py-1.5 rounded-2xl bg-[var(--surface-soft)] hover:bg-[var(--border)]/60 border border-[var(--border)] transition-all cursor-pointer shadow-xs group"
          >
            <div className={`w-7 h-7 rounded-xl ${activeColor.bg} text-white flex items-center justify-center font-bold shadow-sm shrink-0`}>
              <span className="material-symbols-outlined text-base">
                {currentCourse?.icon || "school"}
              </span>
            </div>

            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-bold text-xs text-[var(--ink)] tracking-tight">
                  {currentCourse?.title || "Physics"}
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-md bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800">
                  {currentCourse?.gradeLabel || "Class 12th"}
                </span>
              </div>
            </div>

            <span className="material-symbols-outlined text-[var(--muted)] text-base group-hover:text-[var(--ink)] transition-transform duration-200">
              {showSubjectMenu ? "expand_less" : "expand_more"}
            </span>
          </button>

          {/* Subject Dropdown Menu */}
          {showSubjectMenu && (
            <div className="absolute left-0 top-12 w-72 bg-[var(--surface)] border border-[var(--border)] rounded-2xl shadow-2xl p-2 z-50 animate-entrance">
              <div className="px-3 py-2 text-[11px] font-heading font-bold text-[var(--muted)] uppercase tracking-wider">
                Select NCERT Subject
              </div>
              <div className="space-y-1 max-h-72 overflow-y-auto">
                {courses.map((course) => {
                  const isSelected = course.id === currentCourse?.id;
                  const cColor = getSubjectColor(course.subjectColor);
                  return (
                    <button
                      key={course.id}
                      onClick={() => {
                        onSelectCourse(course);
                        setShowSubjectMenu(false);
                      }}
                      className={`w-full flex items-center gap-2.5 p-2 rounded-xl text-left text-xs transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[var(--surface-soft)] text-indigo-600 font-bold border border-indigo-200 dark:border-indigo-800"
                          : "text-[var(--ink)] hover:bg-[var(--surface-soft)] font-medium"
                      }`}
                    >
                      <div className={`w-7 h-7 rounded-lg ${cColor.bg} text-white flex items-center justify-center shrink-0`}>
                        <span className="material-symbols-outlined text-sm">
                          {course.icon || "school"}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="truncate font-heading">{course.title}</div>
                        <div className="text-[10px] text-[var(--muted)] truncate">{course.gradeLabel || "NCERT"} • {course.chapters?.length || 8} Chapters</div>
                      </div>
                      {isSelected && (
                        <span className="material-symbols-outlined text-indigo-600 text-sm">
                          check
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ─── CENTER ZONE: High School Study Tools Navigation ─── */}
      <div className="hidden lg:flex items-center bg-[var(--surface-soft)]/80 p-1 rounded-2xl border border-[var(--border)] shadow-xs">
        <button
          onClick={onOpenFormulas}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-heading font-semibold text-[var(--ink-soft)] hover:text-indigo-600 hover:bg-[var(--surface)] transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-base text-indigo-500">functions</span>
          <span>Formulas</span>
        </button>

        <button
          onClick={onOpenPyqs}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-heading font-semibold text-[var(--ink-soft)] hover:text-amber-600 hover:bg-[var(--surface)] transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-base text-amber-500">history_edu</span>
          <span>10-Yr PYQs</span>
        </button>

        <button
          onClick={onOpenQuiz}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-heading font-semibold text-[var(--ink-soft)] hover:text-emerald-600 hover:bg-[var(--surface)] transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined text-base text-emerald-500">quiz</span>
          <span>Concept Quiz</span>
        </button>
      </div>

      {/* ─── RIGHT ZONE: Exam Countdown, Sources & Verification ─── */}
      <div className="flex items-center gap-3">
        {/* Compact Exam Countdown Pill */}
        <button
          onClick={() => setShowExamModal(true)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-xs font-heading text-rose-700 dark:text-rose-300 hover:scale-102 transition-all cursor-pointer shadow-xs"
          title="Click to view all Board & Entrance Exam deadlines"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
          </span>
          <span className="font-bold">Boards 2026:</span>
          <span className="font-mono font-bold bg-rose-500 text-white px-1.5 py-0.2 rounded-md text-[11px]">
            {primaryExam.daysLeft}d
          </span>
        </button>

        {/* NCERT Sources Toggle */}
        {onToggleSourceRail && (
          <button
            onClick={onToggleSourceRail}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-xs font-heading font-bold transition-all cursor-pointer shadow-xs ${
              isSourceRailOpen
                ? "bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-500/20"
                : "bg-[var(--surface-soft)] text-[var(--ink)] hover:bg-[var(--surface)] border-[var(--border)]"
            }`}
            title="Toggle NCERT Grounded Passages Sidebar"
            aria-label="Toggle Grounded Sources"
          >
            <span className="material-symbols-outlined text-base">
              auto_stories
            </span>
            <span className="hidden sm:inline">NCERT Sources</span>
            <span className={`font-mono text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
              isSourceRailOpen
                ? "bg-white/20 text-white"
                : "bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400"
            }`}>
              {sourceCount}
            </span>
          </button>
        )}

        {/* Grounding Verification Pill */}
        <div className="relative" ref={popoverRef}>
          <button
            onClick={() => setShowVerificationPopover(!showVerificationPopover)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900 font-heading text-xs font-bold cursor-pointer transition-all hover:shadow-xs"
            title="NCERT Verification Status"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="hidden sm:inline">Grounded</span>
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
                <span className="font-mono text-[10px] text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 rounded-full font-bold">
                  Active
                </span>
              </div>

              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                All claims and formulas are matched directly against indexed NCERT Class 10th–12th textbooks.
              </p>

              <div className="space-y-1.5 font-mono text-[11px] bg-[var(--surface-soft)] p-2.5 rounded-xl border border-[var(--border)] text-slate-500">
                <div className="flex justify-between">
                  <span>Current Textbook:</span>
                  <span className="text-[var(--ink)] font-semibold truncate max-w-[120px]">
                    {currentCourse?.textbook || "NCERT"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Confidence:</span>
                  <span className="text-emerald-600 font-semibold">&gt; 94% (High)</span>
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
                    Board & Competitive Exam Deadlines 2026
                  </h3>
                  <p className="text-xs text-[var(--muted)]">Target milestones for 10th & 12th standards</p>
                </div>
              </div>
              <button
                onClick={() => setShowExamModal(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--border)] cursor-pointer"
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
