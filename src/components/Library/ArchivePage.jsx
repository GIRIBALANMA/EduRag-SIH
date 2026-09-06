import React from "react";

export default function ArchivePage({ onNavigateToCourse }) {
  const archives = [
    {
      term: "2025–26 Semester 2",
      status: "Archived Recently",
      courseCount: 6,
      textbookCount: 14,
      archivedDate: "January 15, 2026",
      size: "1.4 GB",
      description: "Class 12 Advanced Electives, Physics Practical Knowledge Store & Discrete Structures."
    },
    {
      term: "2025–26 Semester 1",
      status: "Cold Storage",
      courseCount: 5,
      textbookCount: 12,
      archivedDate: "August 20, 2025",
      size: "1.1 GB",
      description: "Introduction to Python Programming, Algorithmic Foundations & Calculus."
    },
    {
      term: "2024–25 Semester 2",
      status: "Cold Storage",
      courseCount: 6,
      textbookCount: 16,
      archivedDate: "January 10, 2025",
      size: "1.8 GB",
      description: "Class 11 Computer Science Fundamentals, Basic Logic Gates & Tamil Nadu Board Archive."
    }
  ];

  return (
    <div className="flex-1 flex flex-col h-full bg-[var(--surface)] overflow-y-auto font-sans">
      {/* 23. Archive Header */}
      <div className="px-8 py-6 border-b border-[var(--border)] bg-[var(--surface-soft)]/50 flex items-center justify-between flex-wrap gap-4 shrink-0">
        <div>
          <h1 className="font-sans font-bold text-2xl text-[var(--ink)] tracking-tight flex items-center gap-2.5">
            <span className="material-symbols-outlined text-2xl text-[var(--accent)]">
              inventory_2
            </span>
            Archive
          </h1>
          <p className="text-xs text-[var(--muted)] mt-1">
            Past semesters, exams, and archived pedagogical knowledge bases.
          </p>
        </div>

        <button
          onClick={onNavigateToCourse}
          className="px-4 py-2 rounded-lg bg-[var(--surface)] hover:bg-[var(--surface-soft)] border border-[var(--border)] text-xs font-semibold text-[var(--ink)] transition-colors cursor-pointer"
        >
          Return to Active Course
        </button>
      </div>

      {/* Archive Cards Grid */}
      <div className="p-8 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {archives.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--muted)] transition-all shadow-2xs space-y-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2 font-mono text-[11px]">
                  <span className="font-semibold text-[var(--accent)]">{item.status}</span>
                  <span className="text-[var(--muted)]">{item.size}</span>
                </div>

                <h3 className="font-semibold text-base text-[var(--ink)] mb-1">
                  {item.term}
                </h3>
                <p className="text-xs text-[var(--muted)] leading-relaxed">
                  {item.description}
                </p>

                <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-[var(--border)] text-xs font-mono">
                  <div className="p-2 rounded-lg bg-[var(--surface-soft)] text-center">
                    <div className="font-bold text-[var(--ink)]">{item.courseCount}</div>
                    <div className="text-[10px] text-[var(--muted)]">Courses</div>
                  </div>
                  <div className="p-2 rounded-lg bg-[var(--surface-soft)] text-center">
                    <div className="font-bold text-[var(--ink)]">{item.textbookCount}</div>
                    <div className="text-[10px] text-[var(--muted)]">Textbooks</div>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between">
                <span className="text-[11px] font-mono text-[var(--muted)]">
                  {item.archivedDate}
                </span>
                <button
                  onClick={() => alert(`Restoring ${item.term} snapshot into active workspace...`)}
                  className="px-3 py-1.5 rounded-lg bg-[var(--surface-soft)] hover:bg-[var(--border)] text-xs font-semibold text-[var(--ink)] transition-colors cursor-pointer"
                >
                  Restore
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
