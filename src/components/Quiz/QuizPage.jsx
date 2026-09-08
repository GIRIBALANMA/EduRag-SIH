import React, { useState } from "react";
import {
  HelpCircle,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Award
} from "lucide-react";
import { QUIZ_COLLECTION } from "../../data/mockData";

export default function QuizPage({
  courses = [],
  currentCourse,
  onNavigateToCourse
}) {
  const [selectedSubject, setSelectedSubject] = useState(currentCourse?.title || "Physics");
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Filter quiz questions by selected subject
  const questions = QUIZ_COLLECTION.filter((q) => {
    return selectedSubject === "All" || q.subject.toLowerCase() === selectedSubject.toLowerCase();
  });

  const handleSelectOption = (qId, optionLabel) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optionLabel }));
  };

  const calculateScore = () => {
    let score = 0;
    questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correct) score++;
    });
    return score;
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setIsSubmitted(false);
  };

  const totalQuestions = questions.length;
  const score = calculateScore();
  const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;

  return (
    <div className="flex-1 flex flex-col h-full bg-white dark:bg-slate-900 overflow-y-auto font-sans select-none">
      <div className="max-w-3xl w-full mx-auto px-6 sm:px-10 py-8 space-y-8">
        {/* Page Header */}
        <div className="flex items-start justify-between flex-wrap gap-4 pb-2">
          <div className="space-y-1.5">
            <h1 className="font-heading font-semibold text-2xl text-slate-900 dark:text-white tracking-normal leading-snug">
              Concept Mastery Quiz
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Active recall questions grounded in NCERT board textbooks.
            </p>
          </div>

          <button
            onClick={onNavigateToCourse}
            className="btn-secondary px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
          >
            Study Room
          </button>
        </div>

        {/* Subject Filter & Progress Strip */}
        <div className="flex items-center justify-between flex-wrap gap-4 py-2 border-y border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-1.5">
            {["All", "Physics", "Chemistry", "Mathematics"].map((sub) => (
              <button
                key={sub}
                onClick={() => {
                  setSelectedSubject(sub);
                  handleReset();
                }}
                className={`tab-pill ${selectedSubject === sub ? "active" : ""}`}
              >
                {sub}
              </button>
            ))}
          </div>

          <div className="text-xs text-slate-400">
            {Object.keys(selectedAnswers).length} of {totalQuestions} answered
          </div>
        </div>

        {/* Score Summary Box when submitted */}
        {isSubmitted && (
          <div className="p-6 rounded-xl border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/50 dark:bg-emerald-950/20 flex items-center justify-between flex-wrap gap-4 animate-entrance">
            <div className="space-y-1">
              <div className="text-xs font-medium text-emerald-800 dark:text-emerald-300">
                Score: {score} of {totalQuestions} correct ({percentage}%)
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {percentage >= 70
                  ? "Great comprehension! Grounded in NCERT concepts."
                  : "Review the textbook explanations below to reinforce your understanding."}
              </p>
            </div>

            <button
              onClick={handleReset}
              className="btn-secondary px-3.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retry Quiz</span>
            </button>
          </div>
        )}

        {/* Questions List */}
        <div className="space-y-8">
          {questions.map((q, idx) => {
            const userAnswer = selectedAnswers[q.id];

            return (
              <div
                key={q.id}
                className="space-y-4 pb-8 border-b border-slate-100 dark:border-slate-800 last:border-0"
              >
                {/* Question Info */}
                <div className="space-y-1.5">
                  <div className="text-xs text-slate-400 font-mono">
                    Question {idx + 1} • {q.subject} • {q.chapter}
                  </div>
                  <h2 className="font-heading font-medium text-base text-slate-900 dark:text-white leading-relaxed">
                    {q.question}
                  </h2>
                </div>

                {/* Options Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt) => {
                    const isSelected = userAnswer === opt.label;
                    const isCorrect = isSubmitted && opt.label === q.correct;
                    const isWrong = isSubmitted && isSelected && opt.label !== q.correct;

                    let btnClass = "p-3 rounded-lg border text-xs text-left flex items-center gap-3 transition-all cursor-pointer ";
                    if (isCorrect) {
                      btnClass += "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-medium";
                    } else if (isWrong) {
                      btnClass += "bg-rose-50 dark:bg-rose-950/40 border-rose-400 text-rose-900 dark:text-rose-200";
                    } else if (isSelected) {
                      btnClass += "bg-indigo-50/70 dark:bg-indigo-950/40 border-indigo-500 text-indigo-950 dark:text-indigo-200 font-medium";
                    } else {
                      btnClass += "bg-white dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600";
                    }

                    return (
                      <button
                        key={opt.label}
                        onClick={() => handleSelectOption(q.id, opt.label)}
                        className={btnClass}
                      >
                        <span
                          className={`w-5 h-5 rounded text-[11px] font-mono flex items-center justify-center shrink-0 border ${
                            isSelected
                              ? "bg-indigo-600 text-white border-indigo-600"
                              : "border-slate-300 dark:border-slate-600 text-slate-500 dark:text-slate-400"
                          }`}
                        >
                          {opt.label}
                        </span>
                        <span className="leading-relaxed">{opt.text}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Grounded Explanation on Submission */}
                {isSubmitted && (
                  <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 leading-relaxed space-y-1">
                    <span className="font-medium text-slate-900 dark:text-white block">
                      NCERT Explanation
                    </span>
                    <p>{q.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Primary Action Button */}
        {!isSubmitted && (
          <div className="pt-2 flex justify-end">
            <button
              onClick={() => setIsSubmitted(true)}
              disabled={Object.keys(selectedAnswers).length === 0}
              className="btn-primary px-6 py-2 rounded-lg text-xs font-medium cursor-pointer disabled:opacity-40"
            >
              Submit Quiz Answers
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
