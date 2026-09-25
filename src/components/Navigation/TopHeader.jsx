import React, { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ChevronDown,
  Check,
  ShieldCheck,
  Variable,
  BookOpen
} from "lucide-react";
import { HIGH_SCHOOL_FORMULAS } from "../../data/mockData";


export default function TopHeader({
  currentCourse,
  courses = [],
  onSelectCourse,
  selectedChapter,
  onSelectChapter,
  onExplainFormula,
  activeTab
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const isStudyPage = activeTab === "active-course" || location.pathname.startsWith("/study");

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
      className="w-full h-14 bg-white/80 dark:bg-[#1E1F20]/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 shrink-0 flex items-center justify-between px-4 sm:px-6 transition-all select-none z-20"
      aria-label="Workspace Header Controls"
    >
      {isStudyPage ? (
        /* ─── STUDY PAGE HEADER: Subject & Chapter & Formula Selectors ─── */
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          {/* Subject Dropdown */}
          <div className="relative" ref={subjectMenuRef}>
            <button
              onClick={() => setShowSubjectMenu(!showSubjectMenu)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100/80 dark:bg-[#252525] hover:bg-slate-200/80 dark:hover:bg-[#2f2f2f] transition-all cursor-pointer group text-xs border-0"
            >
              <span className="font-heading font-semibold text-slate-900 dark:text-white">
                {currentCourse?.title || "Physics"}
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                {currentCourse?.gradeLabel || "Class 12"}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-white" />
            </button>

          {/* Subject Dropdown Menu (Ambient Elevation) */}
          {showSubjectMenu && (
            <div className="absolute left-0 top-10 w-64 bg-white dark:bg-[#252525] rounded-2xl shadow-2xl ring-1 ring-black/5 dark:ring-white/10 p-1.5 z-50 animate-entrance">
              <div className="px-2.5 py-1.5 text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider">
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
                      className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-left text-xs transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-indigo-50 dark:bg-[#A5B4FC]/15 text-indigo-600 dark:text-[#A5B4FC] font-medium"
                          : "text-slate-700 dark:text-white hover:bg-slate-100/70 dark:hover:bg-white/5"
                      }`}
                    >
                      <div className="truncate">
                        <div className="font-medium">{c.title}</div>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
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

        <span className="text-slate-300 dark:text-white/20 font-light">/</span>

        {/* Chapter Dropdown */}
        <div className="relative" ref={chapterMenuRef}>
          <button
            onClick={() => setShowChapterMenu(!showChapterMenu)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100/80 dark:bg-[#252525] hover:bg-slate-200/80 dark:hover:bg-[#2f2f2f] transition-all cursor-pointer group text-xs max-w-[260px] border-0"
          >
            <BookOpen className="w-3.5 h-3.5 text-indigo-600 dark:text-[#A5B4FC] shrink-0" />
            <span className="font-heading font-medium text-slate-900 dark:text-white truncate">
              {selectedChapter && selectedChapter !== "all"
                ? selectedChapter
                : "All Chapters"}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-white shrink-0" />
          </button>

          {/* Chapter Dropdown Menu (Ambient Elevation) */}
          {showChapterMenu && (
            <div className="absolute left-0 top-10 w-80 bg-white dark:bg-[#252525] rounded-2xl shadow-2xl ring-1 ring-black/5 dark:ring-white/10 p-1.5 z-50 animate-entrance">
              <div className="px-2.5 py-1.5 text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Select Chapter ({currentCourse?.title})
              </div>
              <div className="space-y-0.5 max-h-72 overflow-y-auto">
                <button
                  onClick={() => {
                    onSelectChapter("all");
                    setShowChapterMenu(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-left text-xs transition-colors cursor-pointer ${
                    !selectedChapter || selectedChapter === "all"
                      ? "bg-indigo-50 dark:bg-[#A5B4FC]/15 text-indigo-600 dark:text-[#A5B4FC] font-medium"
                      : "text-slate-700 dark:text-white hover:bg-slate-100/70 dark:hover:bg-white/5"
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
                      className={`w-full flex items-start justify-between px-2.5 py-2 rounded-xl text-left text-xs transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-indigo-50 dark:bg-[#A5B4FC]/15 text-indigo-600 dark:text-[#A5B4FC] font-medium"
                          : "text-slate-700 dark:text-white hover:bg-slate-100/70 dark:hover:bg-white/5"
                      }`}
                    >
                      <div className="truncate pr-2">
                        <div className="truncate font-medium">{ch.title}</div>
                        {ch.weightage && (
                          <div className="text-[10px] text-slate-500 dark:text-slate-400">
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
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100/80 dark:bg-[#252525] hover:bg-slate-200/80 dark:hover:bg-[#2f2f2f] text-slate-700 dark:text-white text-xs font-medium transition-all cursor-pointer border-0"
              title="High-Yield Formulae Dropdown"
            >
              <Variable className="w-3.5 h-3.5 text-indigo-600 dark:text-[#A5B4FC]" />
              <span>Formulae ({subjectFormulas.length})</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {/* Formula Dropdown Menu */}
            {showFormulaMenu && (
              <div className="absolute left-0 top-10 w-80 bg-white dark:bg-[#252525] rounded-2xl shadow-2xl ring-1 ring-black/5 dark:ring-white/10 p-2 z-50 animate-entrance">
                <div className="flex items-center justify-between px-2 py-1 mb-1 border-b border-slate-100 dark:border-white/5">
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">
                    {currentCourse?.title} Formulae
                  </span>
                  <span className="text-[10px] text-indigo-600 dark:text-[#A5B4FC]">
                    Click to Explain
                  </span>
                </div>
                <div className="space-y-1 max-h-72 overflow-y-auto">
                  {subjectFormulas.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => {
                        if (onExplainFormula) onExplainFormula(f);
                        setShowFormulaMenu(false);
                      }}
                      className="w-full text-left p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group cursor-pointer border border-transparent hover:border-slate-200/60 dark:hover:border-white/10"
                    >
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-medium text-slate-800 dark:text-slate-200">
                          {f.name}
                        </span>
                        <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                          {f.ncertPage}
                        </span>
                      </div>
                      <div className="font-mono text-xs text-indigo-700 dark:text-[#C4B5FD] bg-white dark:bg-[#181818] p-1.5 rounded-lg border-0 shadow-xs">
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
        ) : (
          /* ─── NON-STUDY HEADER: Contextual Page Title ─── */
          <div className="flex items-center gap-3 min-w-0">
            <h1 className="font-heading font-bold text-sm sm:text-base text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <span>
                {activeTab === "library" && "Materials & Textbooks"}
                {activeTab === "quiz" && "Quiz & Assessment Practice"}
                {activeTab === "question-bank" && "10-Year Question Bank"}
                {activeTab === "archive" && "Saved Notes & Archive"}
              </span>
            </h1>
          </div>
        )}

      {/* ─── RIGHT ZONE: Grounding Verification, Streak, Theme & User ─── */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* Grounding Verification Pill */}
        <div className="relative" ref={popoverRef}>
          <button
            onClick={() => setShowGroundingPopover(!showGroundingPopover)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-[#6EE7B7] text-xs font-medium cursor-pointer transition-all border-0 shadow-xs hover:bg-emerald-100/70 dark:hover:bg-emerald-950/60"
            title="NCERT Verification Status"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-[#6EE7B7]" />
            <span className="hidden md:inline">NCERT Grounded</span>
          </button>

          {/* Grounding Popover (Ambient Elevation) */}
          {showGroundingPopover && (
            <div className="absolute right-0 top-10 w-72 bg-white dark:bg-[#252525] rounded-2xl shadow-2xl ring-1 ring-black/5 dark:ring-white/10 p-4 z-50 animate-entrance text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-white/5 mb-2">
                <span className="font-medium text-slate-900 dark:text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-[#6EE7B7]" />
                  Grounded Pipeline
                </span>
                <span className="text-[10px] text-emerald-600 dark:text-[#6EE7B7] font-medium">Active</span>
              </div>
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed mb-2 text-xs">
                Answers and formulas are strictly grounded in indexed NCERT textbooks.
              </p>
              <div className="font-mono text-[11px] bg-slate-50 dark:bg-[#202020] p-2.5 rounded-xl text-slate-600 dark:text-slate-300 space-y-1">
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
