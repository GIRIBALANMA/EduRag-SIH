import React, { useState } from "react";

export default function LibraryPage({
  courses,
  onSelectCourse,
  onOpenAddSubject,
  onNavigateToCourse,
  onNavigateToExtractor
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGrade, setSelectedGrade] = useState("all");
  const [reindexingCourseId, setReindexingCourseId] = useState(null);
  const [reindexProgress, setReindexProgress] = useState(0);

  const gradeFilters = [
    { id: "all", label: "All Subjects" },
    { id: "12", label: "Class 12th (Senior)" },
    { id: "10", label: "Class 10th (Secondary)" },
  ];

  const handleReindex = (courseId) => {
    setReindexingCourseId(courseId);
    setReindexProgress(15);

    const interval = setInterval(() => {
      setReindexProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setReindexingCourseId(null), 600);
          return 100;
        }
        return prev + 25;
      });
    }, 200);
  };

  const filteredCourses = courses.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.textbook && c.textbook.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesGrade = selectedGrade === "all" || c.grade === selectedGrade;

    return matchesSearch && matchesGrade;
  });

  return (
    <div className="flex-1 flex flex-col h-full bg-[var(--surface)] overflow-y-auto font-sans">
      {/* 13. Knowledge Library Header */}
      <div className="px-8 py-6 border-b border-[var(--border)] bg-[var(--surface-soft)]/50 flex items-center justify-between flex-wrap gap-4 shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-heading font-extrabold px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30 uppercase tracking-wider">
              High School Curriculum Hub
            </span>
          </div>
          <h1 className="font-heading font-bold text-2xl text-[var(--ink)] tracking-tight flex items-center gap-2.5">
            <span className="material-symbols-outlined text-2xl text-indigo-600 dark:text-indigo-400">
              menu_book
            </span>
            NCERT & State Board Library
          </h1>
          <p className="text-xs text-[var(--muted)] mt-1">
            Curated Class 10th-12th textbooks, high-yield chapter indexes, and vector embeddings.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={onNavigateToExtractor}
            className="px-3.5 py-2 rounded-xl bg-[var(--surface)] hover:bg-[var(--surface-soft)] border border-[var(--border)] text-xs font-heading font-bold text-[var(--ink)] flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <span className="material-symbols-outlined text-sm text-indigo-500">auto_awesome</span>
            OCR Textbook Extractor
          </button>

          <button
            onClick={onOpenAddSubject}
            className="btn-primary px-4 py-2 rounded-xl text-xs font-heading font-bold flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            Add Textbook / Subject
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="px-8 py-4 border-b border-[var(--border)] flex items-center justify-between flex-wrap gap-4 bg-[var(--surface)]">
        {/* Search */}
        <div className="relative max-w-sm w-full">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search NCERT textbooks, chapters, subjects..."
            className="w-full bg-[var(--surface-soft)] border border-[var(--border)] rounded-xl pl-9 pr-3 py-2 text-xs text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          />
          <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--muted)] text-base">
            search
          </span>
        </div>

        {/* Grade Filter Pills */}
        <div className="flex items-center gap-1.5">
          {gradeFilters.map((f) => (
            <button
              key={f.id}
              onClick={() => setSelectedGrade(f.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-heading font-bold transition-all cursor-pointer ${
                selectedGrade === f.id
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "bg-[var(--surface-soft)] text-[var(--muted)] hover:text-[var(--ink)] border border-[var(--border)]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Textbook Grid */}
      <div className="p-8">
        {filteredCourses.length === 0 ? (
          <div className="text-center py-16 max-w-md mx-auto rounded-3xl border border-dashed border-[var(--border)] p-8">
            <span className="material-symbols-outlined text-4xl text-[var(--muted)] mb-2">
              menu_book
            </span>
            <h3 className="font-heading font-semibold text-sm text-[var(--ink)]">No textbooks found</h3>
            <p className="text-xs text-[var(--muted)] mt-1 mb-4">
              Try adjusting your search query or grade filter.
            </p>
            <button
              onClick={onOpenAddSubject}
              className="btn-primary px-4 py-2 rounded-xl text-xs font-heading font-semibold cursor-pointer shadow-xs"
            >
              Add Subject
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((c) => {
              const isReindexing = reindexingCourseId === c.id;
              return (
                <div
                  key={c.id}
                  className="bg-[var(--surface)] border border-[var(--border)] hover:border-indigo-400 dark:hover:border-indigo-600 rounded-3xl p-6 flex flex-col justify-between gap-5 transition-all shadow-xs glow-card"
                >
                  <div>
                    {/* Top Row: Icon + Code + Status */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold shrink-0 shadow-md ${
                          c.subjectColor === "physics"
                            ? "bg-sky-600"
                            : c.subjectColor === "chemistry"
                            ? "bg-emerald-600"
                            : c.subjectColor === "maths"
                            ? "bg-purple-600"
                            : c.subjectColor === "biology"
                            ? "bg-rose-600"
                            : "bg-amber-600"
                        }`}
                      >
                        <span className="material-symbols-outlined text-2xl">
                          {c.icon || "school"}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 font-heading text-[11px]">
                        <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          NCERT Indexed
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-heading text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
                        {c.code}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.2 rounded-md bg-[var(--surface-soft)] text-[var(--muted)]">
                        {c.gradeLabel || "Class 12th"}
                      </span>
                    </div>

                    <h3 className="font-heading font-bold text-lg text-[var(--ink)] leading-snug">
                      {c.title}
                    </h3>
                    <p className="text-xs text-[var(--muted)] mt-1 font-medium line-clamp-2">
                      {c.textbook}
                    </p>

                    {/* Metrics row */}
                    <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-[var(--border)] text-xs font-mono">
                      <div className="p-2.5 rounded-xl bg-[var(--surface-soft)] text-center">
                        <div className="font-bold text-[var(--ink)]">{c.chapters?.length || 8}</div>
                        <div className="text-[10px] text-[var(--muted)]">NCERT Chapters</div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-[var(--surface-soft)] text-center">
                        <div className="font-bold text-[var(--ink)]">
                          {(c.chunkCount || 3840).toLocaleString()}
                        </div>
                        <div className="text-[10px] text-[var(--muted)]">Vector Chunks</div>
                      </div>
                    </div>
                  </div>

                  {/* Reindexing Progress Bar */}
                  {isReindexing && (
                    <div className="space-y-1 font-mono text-[11px]">
                      <div className="flex justify-between text-indigo-600 font-semibold">
                        <span>Rebuilding embeddings...</span>
                        <span>{reindexProgress}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-[var(--surface-soft)] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-indigo-600 transition-all duration-200"
                          style={{ width: `${reindexProgress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Card Actions */}
                  <div className="flex items-center justify-between pt-3 border-t border-[var(--border)]">
                    <span className="font-mono text-[11px] text-[var(--muted)]">
                      {c.publisher || "NCERT Board"}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleReindex(c.id)}
                        disabled={isReindexing}
                        className="btn-secondary px-3 py-1.5 rounded-xl font-heading text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
                      >
                        Re-Index
                      </button>

                      <button
                        onClick={() => {
                          onSelectCourse(c);
                          onNavigateToCourse();
                        }}
                        className="btn-primary px-4 py-1.5 rounded-xl text-xs font-heading font-bold transition-colors cursor-pointer shadow-sm"
                      >
                        Enter Study Room
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
