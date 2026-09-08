import React, { useState, useRef, useEffect } from "react";
import {
  BookOpen,
  ChevronDown,
  Check,
  ShieldCheck,
  FileText,
  Variable,
  Menu
} from "lucide-react";
import { HIGH_SCHOOL_FORMULAS } from "../../data/mockData";

export default function TopHeader({
  currentCourse,
  courses = [],
  onSelectCourse,
  selectedChapter,
  onSelectChapter,
  onExplainFormula,
  activeTab,
  isNavOpen = false,
  onToggleNav
}) {
  const [showSubjectMenu, setShowSubjectMenu] = useState(false);
  const [showChapterMenu, setShowChapterMenu] = useState(false);
  const [showFormulaMenu, setShowFormulaMenu] = useState(false);
  const [showGroundingPopover, setShowGroundingPopover] = useState(false);

  const subjectMenuRef = useRef(null);
  const chapterMenuRef = useRef(null);
  const formulaMenuRef = useRef(null);
  const popoverRef = useRef(null);

  // Close menus on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (subjectMenuRef.current && !subjectMenuRef.current.contains(event.target)) {
        setShowSubjectMenu(false);
      }
      if (chapterMenuRef.current && !chapterMenuRef.current.contains(event.target)) {
        setShowChapterMenu(false);
      }
      if (formulaMenuRef.current && !formulaMenuRef.current.contains(event.target)) {
        setShowFormulaMenu(false);
      }
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        setShowGroundingPopover(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter formulas for current subject
  const currentSubjectTitle = currentCourse?.title || "Physics";
  const subjectFormulas = HIGH_SCHOOL_FORMULAS.filter((f) => {
    return (
      f.subject.toLowerCase() === currentSubjectTitle.toLowerCase() ||
      (currentSubjectTitle === "Science 10th" && f.grade === "10")
    );
  });

  const hasFormulas = subjectFormulas.length > 0;

  return (
    <header
      className="fixed top-0 left-0 right-0 h-[var(--header-height)] bg-white/90 dark:bg-[#1E1E1E]/95 backdrop-blur-md border-b border-slate-200 dark:border-white/10 z-30 flex items-center justify-between px-4 sm:px-6 transition-all duration-150 select-none"
      aria-label="Workspace Header Controls"
    >
      {/* ─── LEFT ZONE: Menu Toggle + Subject Switcher & Chapter Switcher ─── */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        {/* Menu Drawer Toggle Button */}
        <button
          onClick={onToggleNav}
          className={`flex items-center justify-center w-9 h-9 rounded-lg border transition-colors cursor-pointer shrink-0 ${
            isNavOpen
              ? "bg-slate-100 dark:bg-[#2C2C2C] border-slate-300 dark:border-white/20 text-indigo-600 dark:text-[#A5B4FC]"
              : "bg-slate-50 dark:bg-[#242424] hover:bg-slate-100 dark:hover:bg-[#2C2C2C] border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/70"
          }`}
          title={isNavOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-label={isNavOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isNavOpen}
        >
          <Menu className="w-4 h-4" />
        </button>

        {/* Subject Dropdown */}
        <div className="relative" ref={subjectMenuRef}>
          <button
            onClick={() => setShowSubjectMenu(!showSubjectMenu)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#242424] hover:bg-slate-100 dark:hover:bg-[#2C2C2C] border border-slate-200 dark:border-white/10 transition-colors cursor-pointer group text-xs"
          >
            <span className="font-heading font-semibold text-slate-900 dark:text-white/87">
              {currentCourse?.title || "Physics"}
            </span>
            <span className="text-[10px] text-slate-400 dark:text-white/38 font-mono">
              {currentCourse?.gradeLabel || "Class 12"}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-white/87" />
          </button>

          {/* Subject Dropdown Menu (08dp Elevation) */}
          {showSubjectMenu && (
            <div className="absolute left-0 top-10 w-64 bg-white dark:bg-[#282828] border border-slate-200 dark:border-white/15 rounded-xl shadow-xl p-1.5 z-50 animate-entrance">
              <div className="px-2.5 py-1.5 text-[10px] text-slate-400 dark:text-white/38 uppercase tracking-wider">
                Select Subject
              </div>
              <div className="space-y-0.5 max-h-64 overflow-y-auto">
                {courses.map((c) => {
                  const isSelected = c.id === currentCourse?.id;
                  return (
                    <button
                      key={c.id}
                      onClick={() => {
                        onSelectCourse(c);
                        setShowSubjectMenu(false);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-left text-xs transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-indigo-50 dark:bg-[#A5B4FC]/15 text-indigo-600 dark:text-[#A5B4FC] font-medium"
                          : "text-slate-700 dark:text-white/87 hover:bg-slate-50 dark:hover:bg-[#303030]"
                      }`}
                    >
                      <div className="truncate">
                        <div className="font-medium">{c.title}</div>
                        <div className="text-[10px] text-slate-400 dark:text-white/38 truncate">
                          {c.code} • {c.chapters?.length || 8} Chapters
                        </div>
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-[#A5B4FC]" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <span className="text-slate-300 dark:text-white/15 font-light">/</span>

        {/* Chapter Dropdown */}
        <div className="relative" ref={chapterMenuRef}>
          <button
            onClick={() => setShowChapterMenu(!showChapterMenu)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#242424] hover:bg-slate-100 dark:hover:bg-[#2C2C2C] border border-slate-200 dark:border-white/10 transition-colors cursor-pointer group text-xs max-w-[260px]"
          >
            <BookOpen className="w-3.5 h-3.5 text-indigo-600 dark:text-[#A5B4FC] shrink-0" />
            <span className="font-heading font-medium text-slate-800 dark:text-white/87 truncate">
              {selectedChapter && selectedChapter !== "all"
                ? selectedChapter
                : "All Chapters"}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-white/87 shrink-0" />
          </button>

          {/* Chapter Dropdown Menu (08dp Elevation) */}
          {showChapterMenu && (
            <div className="absolute left-0 top-10 w-80 bg-white dark:bg-[#282828] border border-slate-200 dark:border-white/15 rounded-xl shadow-xl p-1.5 z-50 animate-entrance">
              <div className="px-2.5 py-1.5 text-[10px] text-slate-400 dark:text-white/38 uppercase tracking-wider">
                Select Chapter ({currentCourse?.title})
              </div>
              <div className="space-y-0.5 max-h-72 overflow-y-auto">
                <button
                  onClick={() => {
                    onSelectChapter("all");
                    setShowChapterMenu(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-left text-xs transition-colors cursor-pointer ${
                    !selectedChapter || selectedChapter === "all"
                      ? "bg-indigo-50 dark:bg-[#A5B4FC]/15 text-indigo-600 dark:text-[#A5B4FC] font-medium"
                      : "text-slate-700 dark:text-white/87 hover:bg-slate-50 dark:hover:bg-[#303030]"
                  }`}
                >
                  <span>All Chapters ({currentCourse?.chapters?.length || 8})</span>
                  {(!selectedChapter || selectedChapter === "all") && (
                    <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-[#A5B4FC]" />
                  )}
                </button>

                {currentCourse?.chapters?.map((ch) => {
                  const isSelected = selectedChapter === ch.title;
                  return (
                    <button
                      key={ch.id || ch.title}
                      onClick={() => {
                        onSelectChapter(ch.title);
                        setShowChapterMenu(false);
                      }}
                      className={`w-full flex items-start justify-between px-2.5 py-2 rounded-lg text-left text-xs transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-indigo-50 dark:bg-[#A5B4FC]/15 text-indigo-600 dark:text-[#A5B4FC] font-medium"
                          : "text-slate-700 dark:text-white/87 hover:bg-slate-50 dark:hover:bg-[#303030]"
                      }`}
                    >
                      <div className="truncate pr-2">
                        <div className="truncate font-medium">{ch.title}</div>
                        {ch.weightage && (
                          <div className="text-[10px] text-slate-400 dark:text-white/38">
                            Weightage: {ch.weightage}
                          </div>
                        )}
                      </div>
                      {isSelected && (
                        <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-[#A5B4FC] shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Formula Dropdown for Subjects with Formulae */}
        {hasFormulas && (
          <div className="relative hidden md:block" ref={formulaMenuRef}>
            <button
              onClick={() => setShowFormulaMenu(!showFormulaMenu)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#242424] hover:bg-slate-100 dark:hover:bg-[#2C2C2C] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white/87 text-xs font-medium transition-colors cursor-pointer"
              title="High-Yield Formulae Dropdown"
            >
              <Variable className="w-3.5 h-3.5 text-indigo-600 dark:text-[#A5B4FC]" />
              <span>Formulae ({subjectFormulas.length})</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {/* Formula Dropdown List (08dp Elevation) */}
            {showFormulaMenu && (
              <div className="absolute left-0 top-10 w-96 bg-white dark:bg-[#282828] border border-slate-200 dark:border-white/15 rounded-xl shadow-xl p-2 z-50 animate-entrance">
                <div className="px-2.5 py-1.5 text-[10px] text-slate-400 dark:text-white/38 uppercase tracking-wider flex items-center justify-between">
                  <span>{currentCourse?.title} NCERT Formulae</span>
                  <span className="text-[9px] text-indigo-600 dark:text-[#A5B4FC]">
                    Click to explain
                  </span>
                </div>
                <div className="space-y-1 max-h-80 overflow-y-auto">
                  {subjectFormulas.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => {
                        onExplainFormula(f);
                        setShowFormulaMenu(false);
                      }}
                      className="w-full text-left p-2.5 rounded-lg bg-slate-50 dark:bg-[#202020] hover:bg-indigo-50 dark:hover:bg-[#2C2C2C] border border-slate-200/70 dark:border-white/10 transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-xs text-slate-900 dark:text-white/87 group-hover:text-indigo-600 dark:group-hover:text-[#A5B4FC]">
                          {f.title}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400 dark:text-white/38">
                          {f.ncertPage}
                        </span>
                      </div>
                      <div className="font-mono text-xs text-indigo-700 dark:text-[#C4B5FD] bg-white dark:bg-[#181818] p-1.5 rounded border border-slate-200 dark:border-white/10">
                        {f.formula}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ─── RIGHT ZONE: Grounding Verification ─── */}
      <div className="flex items-center gap-2.5">
        {/* Grounding Verification Pill */}
        <div className="relative" ref={popoverRef}>
          <button
            onClick={() => setShowGroundingPopover(!showGroundingPopover)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-700 dark:text-[#6EE7B7] border border-emerald-200 dark:border-emerald-500/30 text-xs font-medium cursor-pointer transition-colors"
            title="NCERT Verification Status"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-[#6EE7B7]" />
            <span className="hidden sm:inline">NCERT Grounded</span>
          </button>

          {/* Grounding Popover (08dp Elevation) */}
          {showGroundingPopover && (
            <div className="absolute right-0 top-10 w-72 bg-white dark:bg-[#282828] border border-slate-200 dark:border-white/15 rounded-xl shadow-xl p-4 z-50 animate-entrance text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-white/10 mb-2">
                <span className="font-medium text-slate-900 dark:text-white/87 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-[#6EE7B7]" />
                  Grounded Pipeline
                </span>
                <span className="text-[10px] text-emerald-600 dark:text-[#6EE7B7] font-medium">Active</span>
              </div>
              <p className="text-slate-600 dark:text-white/60 leading-relaxed mb-2 text-xs">
                Answers and formulas are strictly grounded in indexed NCERT textbooks.
              </p>
              <div className="font-mono text-[11px] bg-slate-50 dark:bg-[#202020] p-2.5 rounded-lg border border-slate-200 dark:border-white/10 text-slate-500 dark:text-white/60 space-y-1">
                <div>Subject: {currentCourse?.title}</div>
                <div>Textbook: {currentCourse?.textbook}</div>
                <div className="text-emerald-600 dark:text-[#6EE7B7] font-medium">Match Confidence: &gt; 94%</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
