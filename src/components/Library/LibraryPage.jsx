import React, { useState } from "react";

export default function LibraryPage({
  courses,
  onSelectCourse,
  onOpenAddSubject,
  onNavigateToCourse,
  onNavigateToExtractor
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [reindexingCourseId, setReindexingCourseId] = useState(null);
  const [reindexProgress, setReindexProgress] = useState(0);

  const filters = [
    { id: "all", label: "All" },
    { id: "indexed", label: "Indexed" },
    { id: "needs-indexing", label: "Needs indexing" },
    { id: "archived", label: "Archived" },
  ];

  const handleReindex = (courseId) => {
    setReindexingCourseId(courseId);
    setReindexProgress(12);

    const interval = setInterval(() => {
      setReindexProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setReindexingCourseId(null), 600);
          return 100;
        }
        return prev + 22;
      });
    }, 250);
  };

  const filteredCourses = courses.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.textbook.toLowerCase().includes(searchQuery.toLowerCase());

    if (selectedFilter === "all") return matchesSearch;
    if (selectedFilter === "indexed") return matchesSearch && (c.chunkCount > 0 || c.status === "Indexed");
    if (selectedFilter === "needs-indexing") return matchesSearch && c.chunkCount === 0;
    if (selectedFilter === "archived") return false;
    return matchesSearch;
  });

  return (
    <div className="flex-1 flex flex-col h-full bg-[var(--surface)] overflow-y-auto font-sans">
      {/* 13. Knowledge Library Header */}
      <div className="px-8 py-6 border-b border-[var(--border)] bg-[var(--surface-soft)]/50 flex items-center justify-between flex-wrap gap-4 shrink-0">
        <div>
          <h1 className="font-sans font-bold text-2xl text-[var(--ink)] tracking-tight flex items-center gap-2.5">
            <span className="material-symbols-outlined text-2xl text-[var(--accent)]">
              library_books
            </span>
            Knowledge Library
          </h1>
          <p className="text-xs text-[var(--muted)] mt-1">
            Manage textbooks, vector indexes, and course knowledge bases.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={onNavigateToExtractor}
            className="px-3.5 py-2 rounded-lg bg-[var(--surface)] hover:bg-[var(--surface-soft)] border border-[var(--border)] text-xs font-semibold text-[var(--ink)] flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
          >
            <span className="material-symbols-outlined text-sm text-[var(--accent)]">auto_awesome</span>
            Open Extractor
          </button>

          <button
            onClick={onOpenAddSubject}
            className="px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent)]/90 text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            Add Subject
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="px-8 py-4 border-b border-[var(--border)] flex items-center justify-between flex-wrap gap-4">
        {/* Search */}
        <div className="relative max-w-sm w-full">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search textbooks, courses, topics..."
            className="w-full bg-[var(--surface-soft)] border border-[var(--border)] rounded-lg pl-9 pr-3 py-1.5 text-xs text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none focus:ring-1 focus:ring-[var(--verified)]"
          />
          <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--muted)] text-base">
            search
          </span>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setSelectedFilter(f.id)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                selectedFilter === f.id
                  ? "bg-[var(--ink)] text-white"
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
          <div className="text-center py-16 max-w-md mx-auto rounded-2xl border border-dashed border-[var(--border)] p-8">
            <span className="material-symbols-outlined text-4xl text-[var(--muted)] mb-2">
              menu_book
            </span>
            <h3 className="font-semibold text-sm text-[var(--ink)]">Your knowledge library is empty.</h3>
            <p className="text-xs text-[var(--muted)] mt-1 mb-4">
              No course textbooks match your current filter criteria.
            </p>
            <button
              onClick={onOpenAddSubject}
              className="px-4 py-2 rounded-lg bg-[var(--accent)] text-white text-xs font-semibold cursor-pointer"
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
                  className="bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--muted)] rounded-2xl p-6 flex flex-col justify-between gap-5 transition-all shadow-2xs hover:shadow-xs"
                >
                  <div>
                    {/* Top Row: Icon + Code + Status */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-[var(--surface-soft)] border border-[var(--border)] flex items-center justify-center text-[var(--accent)] shrink-0">
                        <span className="material-symbols-outlined text-xl">
                          {c.icon || "school"}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 font-mono text-[11px]">
                        <span className="inline-flex items-center gap-1 font-semibold text-[var(--verified)] bg-[var(--verified-soft)] px-2 py-0.5 rounded-full border border-[var(--verified)]/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--verified)]" />
                          {c.status || "Indexed"}
                        </span>
                      </div>
                    </div>

                    <div className="font-mono text-xs font-bold text-[var(--accent)] mb-0.5">
                      {c.code}
                    </div>
                    <h3 className="font-semibold text-base text-[var(--ink)] leading-snug">
                      {c.title}
                    </h3>
                    <p className="text-xs text-[var(--muted)] mt-1 line-clamp-2">
                      {c.textbook}
                    </p>

                    {/* Metrics row */}
                    <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-[var(--border)] text-xs font-mono">
                      <div className="p-2 rounded-lg bg-[var(--surface-soft)] text-center">
                        <div className="font-bold text-[var(--ink)]">{c.pagesIndexed || 428}</div>
                        <div className="text-[10px] text-[var(--muted)]">Pages Indexed</div>
                      </div>
                      <div className="p-2 rounded-lg bg-[var(--surface-soft)] text-center">
                        <div className="font-bold text-[var(--ink)]">
                          {(c.chunkCount || 3842).toLocaleString()}
                        </div>
                        <div className="text-[10px] text-[var(--muted)]">Vector Chunks</div>
                      </div>
                    </div>
                  </div>

                  {/* Reindexing Progress Bar */}
                  {isReindexing && (
                    <div className="space-y-1 font-mono text-[11px]">
                      <div className="flex justify-between text-[var(--accent)] font-semibold">
                        <span>Re-indexing vector store...</span>
                        <span>{reindexProgress}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-[var(--surface-soft)] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[var(--verified)] transition-all duration-200"
                          style={{ width: `${reindexProgress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Card Actions */}
                  <div className="flex items-center justify-between pt-3 border-t border-[var(--border)]">
                    <span className="font-mono text-[11px] text-[var(--muted)]">
                      {c.lastIndexed || "2 hours ago"}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleReindex(c.id)}
                        disabled={isReindexing}
                        className="px-3 py-1.5 rounded-lg border border-[var(--border)] hover:bg-[var(--surface-soft)] font-mono text-[11px] text-[var(--ink)] font-semibold transition-colors cursor-pointer disabled:opacity-50"
                      >
                        Re-Index
                      </button>

                      <button
                        onClick={() => {
                          onSelectCourse(c);
                          onNavigateToCourse();
                        }}
                        className="px-4 py-1.5 rounded-lg bg-[var(--ink)] hover:bg-[var(--ink-soft)] text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Open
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
