import React, { useState } from "react";
import {
  FileQuestion,
  Search,
  ChevronDown,
  ChevronUp,
  MessageSquare
} from "lucide-react";
import { QUESTION_BANK } from "../../data/mockData";

export default function QuestionBankPage({
  courses = [],
  currentCourse,
  onNavigateToCourse,
  onAskQuestionInChat
}) {
  const [selectedSubject, setSelectedSubject] = useState(currentCourse?.title || "Physics");
  const [selectedMarks, setSelectedMarks] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedQuestionId, setExpandedQuestionId] = useState(QUESTION_BANK[0]?.id || null);

  const subjects = ["All", "Physics", "Chemistry", "Mathematics"];
  const marksCategories = ["All", "3 Marks", "5 Marks"];

  const filteredQuestions = QUESTION_BANK.filter((q) => {
    const matchesSubject = selectedSubject === "All" || q.subject.toLowerCase() === selectedSubject.toLowerCase();
    const matchesMarks = selectedMarks === "All" || q.marksType === selectedMarks;
    const matchesSearch =
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.chapter.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.solutionSummary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSubject && matchesMarks && matchesSearch;
  });

  const toggleExpand = (id) => {
    setExpandedQuestionId(expandedQuestionId === id ? null : id);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-white dark:bg-slate-900 overflow-y-auto font-sans select-none">
      <div className="max-w-4xl w-full mx-auto px-6 sm:px-10 py-8 space-y-8">
        {/* Page Header */}
        <div className="flex items-start justify-between flex-wrap gap-4 pb-2">
          <div className="space-y-1.5">
            <h1 className="font-heading font-semibold text-2xl text-slate-900 dark:text-white tracking-normal leading-snug">
              Question Bank
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Official 10-year board examination questions with step-by-step marking schemes.
            </p>
          </div>

          <button
            onClick={onNavigateToCourse}
            className="btn-secondary px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
          >
            Study Room
          </button>
        </div>

        {/* Filter & Search Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-3 border-y border-slate-100 dark:border-slate-800">
          {/* Search */}
          <div className="relative max-w-xs w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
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
                  onClick={() => setSelectedSubject(sub)}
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
                  onClick={() => setSelectedMarks(m)}
                  className={`tab-pill ${selectedMarks === m ? "active" : ""}`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Questions List */}
        <div className="space-y-4">
          {filteredQuestions.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-xs">
              No questions found matching your search.
            </div>
          ) : (
            filteredQuestions.map((q) => {
              const isExpanded = expandedQuestionId === q.id;

              return (
                <div
                  key={q.id}
                  className="card-flat rounded-xl overflow-hidden transition-all"
                >
                  {/* Question Header */}
                  <div
                    onClick={() => toggleExpand(q.id)}
                    className="p-5 flex items-start justify-between gap-4 cursor-pointer hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono text-indigo-600 dark:text-indigo-400 font-medium">
                          {q.year}
                        </span>
                        <span>•</span>
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          {q.marksType}
                        </span>
                        <span>•</span>
                        <span>{q.subject}</span>
                        <span>•</span>
                        <span className="text-slate-400">{q.chapter}</span>
                      </div>

                      <h2 className="font-heading font-medium text-sm text-slate-900 dark:text-white leading-relaxed">
                        {q.question}
                      </h2>
                    </div>

                    <button
                      className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white shrink-0 mt-1"
                      aria-label="Toggle Solution"
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Marking Scheme Breakdown (Expandable) */}
                  {isExpanded && (
                    <div className="p-5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/40 space-y-3 animate-entrance">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          Official CBSE Marking Scheme
                        </span>
                        <span className="font-mono text-[11px] text-slate-400">
                          {q.ncertReference}
                        </span>
                      </div>

                      <div className="p-4 rounded-lg bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                        {q.solutionSummary}
                      </div>

                      <div className="flex justify-end pt-1">
                        <button
                          onClick={() => onAskQuestionInChat && onAskQuestionInChat(q.question, q.subject)}
                          className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 flex items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Explain in Study Room</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
