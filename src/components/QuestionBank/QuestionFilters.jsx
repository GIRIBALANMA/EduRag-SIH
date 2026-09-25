import React from "react";
import { Search } from "lucide-react";

const SUBJECTS = ["All", "Physics", "Chemistry", "Mathematics"];
const MARKS_CATEGORIES = ["All", "3 Marks", "5 Marks"];

/**
 * QuestionFilters
 * Search bar + subject tabs + marks tabs for the Question Bank page.
 */
export default function QuestionFilters({
  searchQuery = "",
  onSearchChange = () => {},
  selectedSubject = "All",
  onSubjectChange = () => {},
  selectedMarks = "All",
  onMarksChange = () => {},
  subjects = SUBJECTS,
  marksCategories = MARKS_CATEGORIES
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-3 border-y border-slate-100 dark:border-slate-800">
      {/* Search */}
      <div className="relative max-w-xs w-full">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search questions or chapters..."
          className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-indigo-500"
        />
      </div>

      {/* Subject & Marks Filter Tabs */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-1">
          {subjects.map((sub) => (
            <button
              key={sub}
              onClick={() => onSubjectChange(sub)}
              className={`tab-pill ${selectedSubject === sub ? "active" : ""}`}
            >
              {sub}
            </button>
          ))}
        </div>

        <span className="text-slate-200 dark:text-slate-700 hidden sm:inline">|</span>

        <div className="flex items-center gap-1">
          {marksCategories.map((m) => (
            <button
              key={m}
              onClick={() => onMarksChange(m)}
              className={`tab-pill ${selectedMarks === m ? "active" : ""}`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
