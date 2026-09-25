import React, { useState, useMemo, useEffect } from "react";
import { X, Check, BookOpen, GraduationCap, Layers, Sparkles, RotateCcw } from "lucide-react";
import { SUBJECT_CHAPTER_MAP } from "../../../data/questionBankDataset";

const YEARS_OF_STUDY = [
  { id: "12", label: "Class 12th", sub: "Senior Secondary (Boards 2026)" },
  { id: "10", label: "Class 10th", sub: "Secondary (Boards 2026)" }
];

const SUBJECTS_BY_YEAR = {
  "12": [
    { id: "Physics", name: "Physics", code: "PHY-12", color: "from-blue-600 to-indigo-600" },
    { id: "Chemistry", name: "Chemistry", code: "CHEM-12", color: "from-emerald-600 to-teal-600" },
    { id: "Mathematics", name: "Mathematics", code: "MATH-12", color: "from-amber-600 to-orange-600" },
    { id: "Biology", name: "Biology", code: "BIO-12", color: "from-rose-600 to-pink-600" },
    { id: "Computer Science", name: "Computer Science", code: "CS-12", color: "from-cyan-600 to-blue-600" }
  ],
  "10": [
    { id: "Science 10th", name: "Science 10th", code: "SCI-10", color: "from-purple-600 to-indigo-600" },
    { id: "Mathematics 10th", name: "Mathematics 10th", code: "MATH-10", color: "from-amber-600 to-orange-600" }
  ]
};

export default function StudyFilterModal({
  isOpen = false,
  onClose,
  currentCourse,
  courses = [],
  selectedChapter = "all",
  onApplyScope,
  onResetScope
}) {
  // Determine initial Year of Study from current course
  const initialYear = useMemo(() => {
    if (currentCourse?.grade === "10" || currentCourse?.id?.includes("10")) return "10";
    return "12";
  }, [currentCourse]);

  const [tempYear, setTempYear] = useState(initialYear);
  const [tempSubject, setTempSubject] = useState(currentCourse?.title || "Physics");
  const [tempLesson, setTempLesson] = useState(selectedChapter || "all");
  const [lessonSearch, setLessonSearch] = useState("");

  // Sync state when modal opens or active course changes
  useEffect(() => {
    if (isOpen) {
      const year = (currentCourse?.grade === "10" || currentCourse?.id?.includes("10")) ? "10" : "12";
      setTempYear(year);
      setTempSubject(currentCourse?.title || "Physics");
      setTempLesson(selectedChapter || "all");
      setLessonSearch("");
    }
  }, [isOpen, currentCourse, selectedChapter]);

  // When year changes, auto-select the first available subject if current subject isn't valid for that year
  const availableSubjects = useMemo(() => {
    return SUBJECTS_BY_YEAR[tempYear] || SUBJECTS_BY_YEAR["12"];
  }, [tempYear]);

  const handleYearChange = (yearId) => {
    setTempYear(yearId);
    const subjectsForYear = SUBJECTS_BY_YEAR[yearId] || [];
    const hasCurrent = subjectsForYear.some((s) => s.id === tempSubject || s.name === tempSubject);
    if (!hasCurrent && subjectsForYear.length > 0) {
      setTempSubject(subjectsForYear[0].id);
      setTempLesson("all");
    }
  };

  const handleSubjectChange = (subjectId) => {
    setTempSubject(subjectId);
    setTempLesson("all");
  };

  // Lessons list dynamically resolved from courses data or SUBJECT_CHAPTER_MAP
  const lessonsList = useMemo(() => {
    // 1. Look for matching course in courses array
    const matchedCourse = courses.find(
      (c) =>
        c.title?.toLowerCase() === tempSubject.toLowerCase() ||
        c.id?.toLowerCase().includes(tempSubject.toLowerCase().slice(0, 3))
    );

    if (matchedCourse?.chapters && matchedCourse.chapters.length > 0) {
      return matchedCourse.chapters.map((ch) => ({
        id: ch.title || ch.id,
        title: ch.title,
        weightage: ch.weightage,
        summary: ch.summary
      }));
    }

    // 2. Fallback to SUBJECT_CHAPTER_MAP
    const chaptersFromMap = SUBJECT_CHAPTER_MAP[tempSubject] || [];
    if (chaptersFromMap.length > 0) {
      return chaptersFromMap.map((ch, idx) => ({
        id: ch,
        title: `Chapter ${idx + 1} — ${ch}`
      }));
    }

    // 3. Fallback generic chapters
    return [
      { id: "Chapter 1", title: "Chapter 1 — Fundamentals & Overview" },
      { id: "Chapter 2", title: "Chapter 2 — Core Concepts & Laws" },
      { id: "Chapter 3", title: "Chapter 3 — Applications & Numerical Problem Solving" }
    ];
  }, [tempSubject, courses]);

  // Filter lessons by search query
  const filteredLessons = useMemo(() => {
    if (!lessonSearch.trim()) return lessonsList;
    const q = lessonSearch.toLowerCase();
    return lessonsList.filter(
      (l) => l.title?.toLowerCase().includes(q) || l.summary?.toLowerCase().includes(q)
    );
  }, [lessonsList, lessonSearch]);

  if (!isOpen) return null;

  const handleApply = () => {
    if (onApplyScope) {
      onApplyScope({
        year: tempYear === "10" ? "Class 10th" : "Class 12th",
        yearId: tempYear,
        subject: tempSubject,
        lesson: tempLesson
      });
    }
    onClose();
  };

  const handleReset = () => {
    setTempYear(initialYear);
    setTempSubject(currentCourse?.title || "Physics");
    setTempLesson("all");
    if (onResetScope) {
      onResetScope();
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs transition-opacity animate-fade-in"
        onClick={onClose}
      />

      {/* Floating Modal Card */}
      <div className="relative w-full max-w-xl bg-white dark:bg-[#1E1F20] rounded-2xl shadow-2xl border border-slate-200 dark:border-white/10 flex flex-col max-h-[88vh] z-10 animate-entrance">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-200 dark:border-white/10 flex items-center justify-between shrink-0 bg-slate-50/50 dark:bg-white/[0.02]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/60 dark:border-indigo-800/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                Study Filter & Syllabus Scope
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Configure your Year of Study, Subject, and Lesson scope.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body: 3 Step Hierarchy */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6 text-xs font-sans">
          
          {/* STEP 1: YEAR OF STUDY */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-heading font-semibold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
                <span className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-[10px] font-bold">
                  1
                </span>
                <span>Year of Study</span>
              </div>
              <span className="text-[11px] text-slate-400 font-medium">Select Academic Grade</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {YEARS_OF_STUDY.map((y) => {
                const isSelected = tempYear === y.id;
                return (
                  <button
                    key={y.id}
                    type="button"
                    onClick={() => handleYearChange(y.id)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? "bg-indigo-50/70 dark:bg-indigo-950/40 border-indigo-500 dark:border-indigo-400 text-indigo-950 dark:text-indigo-100 shadow-xs ring-1 ring-indigo-500/30"
                        : "bg-slate-50 dark:bg-white/[0.03] border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06]"
                    }`}
                  >
                    <div>
                      <div className="font-heading font-bold text-xs sm:text-sm">
                        {y.label}
                      </div>
                      <div className="text-[10.5px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {y.sub}
                      </div>
                    </div>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 2: SUBJECT */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-heading font-semibold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
                <span className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-[10px] font-bold">
                  2
                </span>
                <span>Subject</span>
              </div>
              <span className="text-[11px] text-slate-400 font-medium">Select Active Course</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {availableSubjects.map((s) => {
                const isSelected = tempSubject === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => handleSubjectChange(s.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? "bg-indigo-50/70 dark:bg-indigo-950/40 border-indigo-500 dark:border-indigo-400 text-indigo-950 dark:text-indigo-100 shadow-xs ring-1 ring-indigo-500/30"
                        : "bg-slate-50 dark:bg-white/[0.03] border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06]"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className={`font-mono text-[9.5px] font-bold px-1.5 py-0.5 rounded ${
                        isSelected
                          ? "bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300"
                          : "bg-slate-200 dark:bg-white/10 text-slate-600 dark:text-slate-400"
                      }`}>
                        {s.code}
                      </span>
                      {isSelected && (
                        <div className="w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                      )}
                    </div>
                    <span className={`font-heading font-bold text-xs mt-2 truncate ${
                      isSelected ? "text-indigo-950 dark:text-white" : "text-slate-800 dark:text-slate-200"
                    }`}>
                      {s.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 3: LESSONS */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 font-heading font-semibold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
                <span className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-[10px] font-bold">
                  3
                </span>
                <span>Lessons / Chapters</span>
              </div>
              <span className="text-[11px] text-slate-400 font-medium">Scope Doubts to Lesson</span>
            </div>

            {/* Quick All Lessons Pill */}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setTempLesson("all")}
                className={`px-3 py-1.5 rounded-lg border font-medium text-xs transition-all flex items-center gap-1.5 cursor-pointer ${
                  tempLesson === "all"
                    ? "bg-indigo-50/70 dark:bg-indigo-950/40 border-indigo-500 dark:border-indigo-400 text-indigo-950 dark:text-indigo-100 shadow-xs ring-1 ring-indigo-500/30"
                    : "bg-slate-50 dark:bg-white/[0.03] border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.06]"
                }`}
              >
                {tempLesson === "all" && (
                  <div className="w-3.5 h-3.5 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
                    <Check className="w-2 h-2 stroke-[3]" />
                  </div>
                )}
                <span>All Lessons (Entire Syllabus)</span>
              </button>
            </div>

            {/* Lesson Search Filter */}
            {lessonsList.length > 5 && (
              <input
                type="text"
                value={lessonSearch}
                onChange={(e) => setLessonSearch(e.target.value)}
                placeholder="Search chapters or topics..."
                className="w-full px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
              />
            )}

            {/* Lesson Cards List */}
            <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
              {filteredLessons.map((l) => {
                const isSelected = tempLesson === l.id || tempLesson === l.title;
                return (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setTempLesson(l.id)}
                    className={`w-full p-2.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? "bg-indigo-50/70 dark:bg-indigo-950/40 border-indigo-500 dark:border-indigo-400 text-indigo-950 dark:text-indigo-100 shadow-xs ring-1 ring-indigo-500/30"
                        : "bg-slate-50/70 dark:bg-white/[0.02] border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-100/70 dark:hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="min-w-0 pr-2">
                      <div className="font-heading font-semibold text-xs truncate">
                        {l.title}
                      </div>
                      {l.weightage && (
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                          CBSE Weightage: <span className="font-semibold text-indigo-600 dark:text-indigo-400">{l.weightage}</span>
                        </div>
                      )}
                    </div>
                    {isSelected && (
                      <div className="w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Scope</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleApply}
              className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            >
              Apply Scope
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
