import React, { useState, useEffect, useMemo } from "react";
import RunnerHeader from "./Runner/RunnerHeader";
import QuestionCard from "./Runner/QuestionCard";
import OptionSelector from "./Runner/OptionSelector";
import HintDrawer from "./Runner/HintDrawer";
import RunnerControls from "./Runner/RunnerControls";
import ExitConfirmModal from "./Runner/ExitConfirmModal";

/**
 * QuizRunner
 * Interactive quiz runner for all questions.
 * Supports MCQs (1M), Short Answer (2M), Conceptual (3M), Long/Numerical (5M),
 * instant practice feedback, model solution & marking scheme inspection, and self-evaluation.
 */
export default function QuizRunner({
  questions = [],
  config = {},
  initialAnswers = {},
  initialFlagged = {},
  initialSelfScores = {},
  initialQuestionIndex = 0,
  onNavigateReview,
  onExitQuiz
}) {
  const [currentIndex, setCurrentIndex] = useState(initialQuestionIndex || 0);
  const [answers, setAnswers] = useState(initialAnswers || {});
  const [flagged, setFlagged] = useState(initialFlagged || {});
  const [selfScores, setSelfScores] = useState(initialSelfScores || {});
  const [showHint, setShowHint] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [shortInput, setShortInput] = useState("");

  const currentQ = questions[currentIndex] || questions[0];
  const totalQuestions = questions.length;
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalQuestions - 1;

  // Reset per-question short input when navigating
  useEffect(() => {
    setShowHint(false);
    if (currentQ?.type === "short" || currentQ?.format === "2m" || currentQ?.format === "3m" || currentQ?.format === "5m") {
      setShortInput(answers[currentIndex] || "");
    }
  }, [currentIndex, currentQ, answers]);

  // ─── Answer handlers ─────────────────────────────────────────────────────
  const handleSingleSelect = (label) => {
    setAnswers((prev) => ({ ...prev, [currentIndex]: label }));
  };

  const handleMultiSelect = (label) => {
    const currentList = Array.isArray(answers[currentIndex]) ? answers[currentIndex] : [];
    const exists = currentList.includes(label);
    const updated = exists
      ? currentList.filter((l) => l !== label)
      : [...currentList, label].sort();
    setAnswers((prev) => ({ ...prev, [currentIndex]: updated }));
  };

  const handleShortSubmit = (e) => {
    if (e) e.preventDefault();
    setAnswers((prev) => ({ ...prev, [currentIndex]: shortInput.trim() }));
  };

  const toggleFlag = () => {
    setFlagged((prev) => ({ ...prev, [currentIndex]: !prev[currentIndex] }));
  };

  const handleSelfEvaluate = (score) => {
    setSelfScores((prev) => ({ ...prev, [currentIndex]: score }));
  };

  // ─── Derived state ────────────────────────────────────────────────────────
  const currentAnswer = answers[currentIndex];
  const isAnswered =
    currentAnswer !== undefined &&
    currentAnswer !== null &&
    (Array.isArray(currentAnswer)
      ? currentAnswer.length > 0
      : String(currentAnswer).trim() !== "");

  // Inline Feedback for MCQs & direct short answers
  const inlineFeedback = useMemo(() => {
    if (!isAnswered || !currentQ) return null;

    if (currentQ.type === "single") {
      const isCorrect = currentAnswer === currentQ.correct;
      return {
        status: isCorrect ? "correct" : "incorrect",
        label: isCorrect ? "Correct Answer" : "Incorrect Answer",
        isCorrect
      };
    }

    if (currentQ.type === "multiple") {
      const selected = Array.isArray(currentAnswer) ? currentAnswer : [];
      const correctArr = Array.isArray(currentQ.correct) ? currentQ.correct : [currentQ.correct];
      const exactMatch =
        selected.length === correctArr.length &&
        selected.every((v) => correctArr.includes(v));
      const hasPartial = selected.some((v) => correctArr.includes(v));
      const hasInvalid = selected.some((v) => !correctArr.includes(v));

      if (exactMatch) return { status: "correct", label: "Correct (All choices match)", isCorrect: true };
      if (hasPartial && !hasInvalid) return { status: "partial", label: "Partially Correct (More choices apply)", isCorrect: false };
      return { status: "incorrect", label: "Incorrect Choices Selected", isCorrect: false };
    }

    if (currentQ.type === "short" && currentQ.acceptableAnswers) {
      const userText = String(currentAnswer).trim().toLowerCase();
      const acceptable = currentQ.acceptableAnswers.map((a) =>
        String(a).trim().toLowerCase()
      );
      const isCorrect = acceptable.includes(userText);
      return {
        status: isCorrect ? "correct" : "incorrect",
        label: isCorrect ? "Exact Match" : "Comparison Available Below",
        isCorrect
      };
    }

    return null;
  }, [isAnswered, currentAnswer, currentQ]);

  // ─── Navigation ───────────────────────────────────────────────────────────
  const handleNext = () => {
    if (isLast) {
      onNavigateReview({
        answers,
        flagged,
        selfScores,
        lastViewedIndex: currentIndex
      });
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (!isFirst) setCurrentIndex((prev) => prev - 1);
  };

  const progressPercent = totalQuestions > 0 ? Math.round(((currentIndex + 1) / totalQuestions) * 100) : 0;

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-8 py-4 flex flex-col justify-between min-h-full animate-in fade-in duration-200">
      {/* 1. Sticky Top Header */}
      <RunnerHeader
        currentIndex={currentIndex}
        totalQuestions={totalQuestions}
        difficulty={currentQ?.difficulty}
        currentMarks={currentQ?.marks || 1}
        isFlagged={!!flagged[currentIndex]}
        onToggleFlag={toggleFlag}
        onRequestExit={() => setShowExitConfirm(true)}
        progressPercent={progressPercent}
      />

      {/* 2. Question Body */}
      <main className="my-4 flex-1 w-full">
        <QuestionCard
          question={currentQ}
          inlineFeedback={inlineFeedback}
          onSelfEvaluate={handleSelfEvaluate}
          currentScore={selfScores[currentIndex]}
        >
          <OptionSelector
            question={currentQ}
            currentAnswer={currentAnswer}
            shortInput={shortInput}
            onShortInputChange={setShortInput}
            onSingleSelect={handleSingleSelect}
            onMultiSelect={handleMultiSelect}
            onShortSubmit={handleShortSubmit}
          />
          <HintDrawer
            hint={currentQ?.hint}
            isOpen={showHint}
            onToggle={() => setShowHint((p) => !p)}
          />
        </QuestionCard>
      </main>

      {/* 3. Sticky Footer Navigation */}
      <RunnerControls
        isFirst={isFirst}
        isLast={isLast}
        totalQuestions={totalQuestions}
        currentIndex={currentIndex}
        answers={answers}
        flagged={flagged}
        onPrev={handlePrev}
        onNext={handleNext}
        onSelectIndex={setCurrentIndex}
      />

      {/* 4. Exit Confirm Overlay */}
      {showExitConfirm && (
        <ExitConfirmModal
          onKeepGoing={() => setShowExitConfirm(false)}
          onConfirmExit={onExitQuiz}
        />
      )}
    </div>
  );
}
