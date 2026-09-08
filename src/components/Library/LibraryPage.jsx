import React, { useState } from "react";
import {
  BookOpen,
  ArrowRight,
  ArrowLeft,
  Search,
  FileText,
  MessageSquare
} from "lucide-react";

export default function LibraryPage({
  courses = [],
  onSelectCourse,
  onSelectChapterAndNavigate,
  onNavigateToCourse
}) {
  const [selectedSubject, setSelectedSubject] = useState(null); // null means showing list of subjects (Step 1)
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGrade, setSelectedGrade] = useState("all");

  const gradeFilters = [
    { id: "all", label: "All Subjects" },
    { id: "12", label: "Class 12" },
    { id: "10", label: "Class 10" }
  ];

  // Filtered courses for Step 1
  const filteredCourses = courses.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.textbook && c.textbook.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesGrade = selectedGrade === "all" || c.grade === selectedGrade;
    return matchesSearch && matchesGrade;
  });

  // Handle clicking a subject card (Step 1 -> Step 2)
  const handleSelectSubject = (course) => {
    setSelectedSubject(course);
    onSelectCourse(course);
  };

  // Handle clicking a chapter (Step 2 -> Step 3: Go to Chat Interface)
  const handleChapterClick = (chapterTitle) => {
    if (selectedSubject) {
      onSelectChapterAndNavigate(selectedSubject, chapterTitle);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-white dark:bg-slate-900 overflow-y-auto font-sans select-none">
      {/* ─── STEP 1: Landing Page - Subject Material Bank ─── */}
      {!selectedSubject ? (
        <div className="max-w-6xl w-full mx-auto px-6 sm:px-10 py-8 space-y-8">
          {/* Header */}
          <div className="space-y-1.5">
            <h1 className="font-heading font-semibold text-2xl text-slate-900 dark:text-white tracking-normal leading-snug">
              Material Bank
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Select a subject to browse chapters, textbooks, and launch the study room.
            </p>
          </div>

          {/* Search & Filter Bar */}
          <div className="flex items-center justify-between flex-wrap gap-4 pt-2">
            {/* Search Input */}
            <div className="relative max-w-sm w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search subjects or textbooks..."
                className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>

            {/* Grade Filters */}
            <div className="flex items-center gap-1.5">
              {gradeFilters.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setSelectedGrade(f.id)}
                  className={`tab-pill ${selectedGrade === f.id ? "active" : ""}`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Subjects Grid: Clean, flat, low cognitive load */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCourses.map((c) => (
              <div
                key={c.id}
                onClick={() => handleSelectSubject(c)}
                className="card-flat p-6 rounded-xl cursor-pointer hover:border-indigo-300 dark:hover:border-indigo-600 transition-all flex flex-col justify-between space-y-5 group"
                role="button"
                tabIndex={0}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-medium text-indigo-600 dark:text-indigo-400">
                      {c.code}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {c.gradeLabel || "Class 12"}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-heading font-semibold text-lg text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {c.title}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {c.textbook}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
                  <span>
                    {c.chapters?.length || 8} Chapters • {c.materials?.length || 4} Guides
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* ─── STEP 2: Subject Chapters & Material Bank Drilldown ─── */
        <div className="max-w-5xl w-full mx-auto px-6 sm:px-10 py-8 space-y-8 animate-entrance">
          {/* Breadcrumb & Top Actions */}
          <div className="flex items-center justify-between flex-wrap gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
            <button
              onClick={() => setSelectedSubject(null)}
              className="flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Subjects</span>
            </button>

            <button
              onClick={() => {
                onSelectCourse(selectedSubject);
                onNavigateToCourse();
              }}
              className="btn-secondary px-3.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5 text-indigo-600" />
              <span>Open Study Room</span>
            </button>
          </div>

          {/* Subject Overview */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-mono text-indigo-600 dark:text-indigo-400 font-medium">
                {selectedSubject.code}
              </span>
              <span>•</span>
              <span>{selectedSubject.gradeLabel || "Class 12"}</span>
            </div>
            <h1 className="font-heading font-semibold text-2xl text-slate-900 dark:text-white tracking-normal leading-snug">
              {selectedSubject.title}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {selectedSubject.textbook}
            </p>

            {/* Quiet Materials Chips */}
            {selectedSubject.materials?.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap pt-2">
                {selectedSubject.materials.map((m) => (
                  <div
                    key={m.id}
                    className="px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300"
                  >
                    <FileText className="w-3.5 h-3.5 text-indigo-600" />
                    <span>{m.title}</span>
                    <span className="text-[10px] text-slate-400">({m.pages})</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Chapters List */}
          <div className="space-y-3 pt-2">
            <div className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              Chapters ({selectedSubject.chapters?.length || 0})
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800 border-y border-slate-100 dark:border-slate-800">
              {selectedSubject.chapters?.map((ch, idx) => (
                <div
                  key={ch.id || idx}
                  onClick={() => handleChapterClick(ch.title)}
                  className="py-4 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/50 dark:hover:bg-slate-800/40 px-3 -mx-3 rounded-lg transition-colors group"
                  role="button"
                  tabIndex={0}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="text-xs font-mono text-slate-400 mt-0.5 w-5 text-right shrink-0">
                      {idx + 1}
                    </span>
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h2 className="font-heading font-medium text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 transition-colors">
                          {ch.title}
                        </h2>
                        {ch.weightage && (
                          <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-medium px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/40">
                            {ch.weightage}
                          </span>
                        )}
                      </div>
                      {ch.summary && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                          {ch.summary}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="text-xs text-slate-400 font-mono hidden sm:inline">
                      p. {ch.startPage}–{ch.endPage}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleChapterClick(ch.title);
                      }}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <span>Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
