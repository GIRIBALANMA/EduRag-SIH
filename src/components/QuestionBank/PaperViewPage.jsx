import React, { useState } from "react";
import { ArrowLeft, Clock, Award, BookOpen, Eye, EyeOff, CheckCircle2 } from "lucide-react";
import { QUESTION_BANK_DATA } from "../../data/questionBankDataset";

const SUBJECT_THEME = {
  Physics: "text-sky-700 bg-sky-50 border-sky-200 dark:bg-sky-950/40 dark:text-sky-300 dark:border-sky-800",
  Chemistry: "text-emerald-700 bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800",
  Mathematics: "text-purple-700 bg-purple-50 border-purple-200 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800",
  "Computer Science": "text-amber-700 bg-amber-50 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800",
  Biology: "text-rose-700 bg-rose-50 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800"
};

/**
 * PaperViewPage
 * Dedicated document view for a full examination paper.
 * Renders paper header, question list in original paper order,
 * with expandable inline answers and marking schemes.
 */
export default function PaperViewPage({
  paper,
  onBack,
  onAskQuestionInChat
}) {
  const [revealedAnswers, setRevealedAnswers] = useState({});

  if (!paper) return null;

  // Retrieve questions belonging to this paper
  const paperQuestions = (paper.questionIds || [])
    .map((qid) => QUESTION_BANK_DATA.find((q) => q.id === qid))
    .filter(Boolean);

  const toggleAnswer = (qid) => {
    setRevealedAnswers((prev) => ({
      ...prev,
      [qid]: !prev[qid]
    }));
  };

  const subjectStyle = SUBJECT_THEME[paper.subject] || "text-slate-700 bg-slate-100 border-slate-200";

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50/50 dark:bg-slate-950 overflow-y-auto">
      {/* Top Navigation Bar */}
      <div className="sticky top-0 z-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to Question Bank</span>
        </button>

        <div className="flex items-center gap-2">
          <span className={`px-2.5 py-0.5 rounded-md text-xs font-semibold border ${subjectStyle}`}>
            {paper.subject}
          </span>
          <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
            {paper.year}
          </span>
        </div>
      </div>

      {/* Main Document Body */}
      <div className="max-w-4xl w-full mx-auto px-6 py-8 space-y-8">
        {/* Paper Header Banner */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 flex-wrap text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-indigo-600 dark:text-indigo-400">{paper.examType}</span>
            <span>•</span>
            <span>Official Examination Paper</span>
          </div>

          <h1 className="font-heading font-bold text-xl sm:text-2xl text-slate-900 dark:text-white leading-snug">
            {paper.title}
          </h1>

          {paper.description && (
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {paper.description}
            </p>
          )}

          {/* Paper Metadata Bar */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center flex-wrap gap-6 text-xs text-slate-600 dark:text-slate-400">
            <div className="flex items-center gap-1.5 font-medium">
              <Clock className="w-4 h-4 text-slate-400" />
              <span>Duration: <strong className="text-slate-900 dark:text-white">{paper.duration}</strong></span>
            </div>
            <div className="flex items-center gap-1.5 font-medium">
              <Award className="w-4 h-4 text-amber-500" />
              <span>Maximum Marks: <strong className="text-slate-900 dark:text-white">{paper.totalMarks}</strong></span>
            </div>
            <div className="flex items-center gap-1.5 font-medium">
              <BookOpen className="w-4 h-4 text-indigo-500" />
              <span>Total Questions: <strong className="text-slate-900 dark:text-white">{paperQuestions.length}</strong></span>
            </div>
          </div>
        </div>

        {/* Question Sections */}
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
            <h2 className="font-heading font-semibold text-sm uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Questions & Solutions ({paperQuestions.length})
            </h2>
            <span className="text-xs text-slate-400">
              Arranged in official paper sequence
            </span>
          </div>

          {paperQuestions.map((q, idx) => {
            const isAnswerVisible = Boolean(revealedAnswers[q.id]);

            return (
              <div
                key={q.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 p-6 space-y-4 shadow-xs"
              >
                {/* Question Header */}
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-bold text-xs flex items-center justify-center border border-indigo-200/80 dark:border-indigo-800/80">
                      Q{idx + 1}
                    </span>
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {q.chapter}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {q.marksType}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-500">
                      {q.difficulty}
                    </span>
                  </div>
                </div>

                {/* Question Body */}
                <div className="font-heading text-sm text-slate-900 dark:text-slate-100 leading-relaxed select-text whitespace-pre-line bg-slate-50 dark:bg-slate-800/40 p-4 rounded-xl border border-slate-200/60 dark:border-slate-800">
                  {q.question}
                </div>

                {/* Show Answer Toggle */}
                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => toggleAnswer(q.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-indigo-300 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 transition-colors cursor-pointer"
                  >
                    {isAnswerVisible ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Hide Solution</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>Show Model Solution</span>
                      </>
                    )}
                  </button>

                  {onAskQuestionInChat && (
                    <button
                      type="button"
                      onClick={() => onAskQuestionInChat(q.question, q.subject)}
                      className="text-xs text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                    >
                      Ask follow-up in chat →
                    </button>
                  )}
                </div>

                {/* Answer Content */}
                {isAnswerVisible && (
                  <div className="mt-4 p-4 rounded-xl bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-900/60 space-y-4 animate-fade-in text-xs sm:text-sm">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 font-semibold text-emerald-800 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Model Solution</span>
                      </div>
                      <p className="text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed select-text">
                        {q.solutionSummary}
                      </p>
                    </div>

                    {q.markingScheme && (
                      <div className="pt-3 border-t border-emerald-200/60 dark:border-emerald-900/50 space-y-1.5">
                        <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                          Marking Scheme Allocation
                        </span>
                        <div className="space-y-1">
                          {q.markingScheme.map((s, sIdx) => (
                            <div key={`scheme-${sIdx}`} className="flex justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
                              <span>• {s.step}</span>
                              <strong className="text-indigo-600 dark:text-indigo-400 font-mono shrink-0">
                                {s.marks}M
                              </strong>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
