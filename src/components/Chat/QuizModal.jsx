import React, { useState } from "react";

export default function QuizModal({ isOpen, onClose, courseTitle }) {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const quizQuestions = [
    {
      id: 1,
      question: "Which of the following physical laws is represented by the negative sign in Faraday-Lenz law: E = -dΦ/dt?",
      options: [
        { label: "A", text: "Law of Conservation of Charge" },
        { label: "B", text: "Law of Conservation of Energy" },
        { label: "C", text: "Law of Conservation of Linear Momentum" },
        { label: "D", text: "Ampere's Circuital Law" }
      ],
      correct: "B",
      explanation: "The negative sign signifies Lenz's law, which states that induced emf opposes the change in flux. Mechanical work done against opposition is converted into electrical energy, satisfying conservation of energy (NCERT Class 12 Physics §6.4)."
    },
    {
      id: 2,
      question: "Which reagent is required to carry out an Aldol condensation of Ethanal (CH3CHO)?",
      options: [
        { label: "A", text: "Concentrated H2SO4" },
        { label: "B", text: "Dilute NaOH" },
        { label: "C", text: "Anhydrous AlCl3" },
        { label: "D", text: "Ammoniacal AgNO3" }
      ],
      correct: "B",
      explanation: "Aldol condensation requires dilute alkali (like dilute NaOH, Ba(OH)2) as a catalyst to generate the nucleophilic enolate ion (NCERT Class 12 Chemistry §12.4.2)."
    },
    {
      id: 3,
      question: "In Integration by Parts, according to the ILATE rule, which function has highest priority to be chosen as the first function u(x)?",
      options: [
        { label: "A", text: "Exponential function (e^x)" },
        { label: "B", text: "Algebraic function (x^2)" },
        { label: "C", text: "Inverse Trigonometric function (sin⁻¹ x)" },
        { label: "D", text: "Logarithmic function (ln x)" }
      ],
      correct: "C",
      explanation: "In 'ILATE', 'I' stands for Inverse Trigonometric functions, having the highest priority for u(x) (NCERT Class 12 Maths §7.6)."
    }
  ];

  const handleSelect = (qId, optionLabel) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optionLabel }));
  };

  const calculateScore = () => {
    let score = 0;
    quizQuestions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correct) score++;
    });
    return score;
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setIsSubmitted(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-entrance">
      <div className="bg-[var(--surface)] border border-[var(--border)] w-full max-w-2xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-[var(--border)] flex items-center justify-between bg-[var(--surface-soft)]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-md">
              <span className="material-symbols-outlined text-2xl">quiz</span>
            </div>
            <div>
              <h2 className="font-heading font-bold text-lg text-[var(--ink)]">
                Active Recall Practice (3 Questions)
              </h2>
              <p className="text-xs text-[var(--muted)]">
                NCERT High-School Concept Check • {courseTitle || "Class 10-12 Curriculum"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--border)] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        {/* Questions list */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {quizQuestions.map((q, idx) => (
            <div key={q.id} className="space-y-3 pb-4 border-b border-[var(--border)] last:border-0">
              <div className="flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[var(--accent)] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <h3 className="font-heading font-semibold text-sm text-[var(--ink)] leading-snug">
                  {q.question}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pl-8">
                {q.options.map((opt) => {
                  const isSelected = selectedAnswers[q.id] === opt.label;
                  const isCorrect = isSubmitted && opt.label === q.correct;
                  const isWrong = isSubmitted && isSelected && opt.label !== q.correct;

                  let btnClasses =
                    "p-3 rounded-xl text-xs font-medium border text-left flex items-center gap-2.5 transition-all cursor-pointer ";
                  if (isCorrect) {
                    btnClasses += "bg-emerald-100 border-emerald-500 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200";
                  } else if (isWrong) {
                    btnClasses += "bg-rose-100 border-rose-500 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200";
                  } else if (isSelected) {
                    btnClasses += "bg-[var(--accent)] text-white border-[var(--accent)] shadow-sm";
                  } else {
                    btnClasses += "bg-[var(--surface-soft)] text-[var(--ink-soft)] border-[var(--border)] hover:bg-[var(--border)]/50";
                  }

                  return (
                    <button
                      key={opt.label}
                      onClick={() => handleSelect(q.id, opt.label)}
                      className={btnClasses}
                    >
                      <span
                        className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                          isSelected && !isSubmitted
                            ? "bg-white text-[var(--accent)]"
                            : "bg-[var(--surface)] text-[var(--ink)] border border-[var(--border)]"
                        }`}
                      >
                        {opt.label}
                      </span>
                      <span>{opt.text}</span>
                    </button>
                  );
                })}
              </div>

              {isSubmitted && (
                <div className="pl-8 pt-1 text-xs text-[var(--muted)] leading-relaxed bg-[var(--surface-soft)]/50 p-3 rounded-lg border border-[var(--border)]">
                  <strong className="text-[var(--ink)]">NCERT Explanation:</strong> {q.explanation}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-[var(--border)] flex items-center justify-between bg-[var(--surface-soft)]">
          {isSubmitted ? (
            <div className="flex items-center gap-3">
              <span className="font-heading font-bold text-sm text-[var(--ink)]">
                Score: {calculateScore()} / {quizQuestions.length} ({Math.round((calculateScore() / quizQuestions.length) * 100)}%)
              </span>
              <span className="text-xs text-[var(--verified)] font-semibold flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">stars</span>
                +{calculateScore() * 50} XP earned!
              </span>
            </div>
          ) : (
            <span className="text-xs text-[var(--muted)]">
              {Object.keys(selectedAnswers).length} of {quizQuestions.length} answered
            </span>
          )}

          <div className="flex items-center gap-2">
            {isSubmitted ? (
              <button
                onClick={handleReset}
                className="px-4 py-2 rounded-lg text-xs font-semibold btn-secondary cursor-pointer"
              >
                Retry Quiz
              </button>
            ) : (
              <button
                onClick={() => setIsSubmitted(true)}
                disabled={Object.keys(selectedAnswers).length === 0}
                className="px-5 py-2 rounded-lg text-xs font-semibold btn-primary disabled:opacity-50 cursor-pointer"
              >
                Submit Answers
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
