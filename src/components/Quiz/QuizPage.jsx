import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import QuizSetup from "./QuizSetup";
import QuizRunner from "./QuizRunner";
import QuizReview from "./QuizReview";
import QuizResults from "./QuizResults";
import QuizAnswerReview from "./QuizAnswerReview";
import QuizHistory from "./QuizHistory";
import { QUIZ_DATASET } from "../../data/quizDataset";

const STORAGE_KEY = "edurag_quiz_history";

export default function QuizPage({
  courses = [],
  currentCourse,
  onNavigateToCourse
}) {
  const navigate = useNavigate();
  // Screen router: "setup" | "runner" | "review" | "summary" | "answer-review" | "history"
  const [currentScreen, setCurrentScreen] = useState("setup");

  // Active quiz session state
  const [quizConfig, setQuizConfig] = useState(null);
  const [activeQuestions, setActiveQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState({});
  const [selfScores, setSelfScores] = useState({});
  const [lastViewedIndex, setLastViewedIndex] = useState(0);
  const [timeSpentSeconds, setTimeSpentSeconds] = useState(null);

  // Filter for Answer Review screen (e.g., from weak-topic click)
  const [topicFilter, setTopicFilter] = useState(null);

  // History attempts state (persisted to localStorage)
  const [attempts, setAttempts] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Selected past attempt for read-only answer review
  const [viewingPastAttempt, setViewingPastAttempt] = useState(null);

  // Sync attempts to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(attempts));
    } catch {
      // ignore storage errors
    }
  }, [attempts]);

  useEffect(() => {
    document.title = "Assessment Quiz | EduRAG";
  }, []);

  // Combined available questions (dataset + course context)
  const availableQuestions = QUIZ_DATASET;

  // 1. Setup -> Start Quiz -> Runner (Q1)
  const handleStartQuiz = ({ config, questions }) => {
    setQuizConfig(config);
    setActiveQuestions(questions);
    setAnswers({});
    setFlagged({});
    setSelfScores({});
    setLastViewedIndex(0);
    setTimeSpentSeconds(null);
    setCurrentScreen("runner");
  };

  // 2. Runner -> Review Screen (Pre-submit)
  const handleNavigateReview = ({ answers: currentAns, flagged: currentFlg, selfScores: currentSelf, timeSpentSeconds: timeSpent, lastViewedIndex: lIdx }) => {
    setAnswers(currentAns);
    setFlagged(currentFlg);
    if (currentSelf !== undefined) setSelfScores(currentSelf);
    if (timeSpent !== undefined) setTimeSpentSeconds(timeSpent);
    if (lIdx !== undefined) setLastViewedIndex(lIdx);
    setCurrentScreen("review");
  };

  // 3. Review Screen -> Jump to Runner (Qk)
  const handleJumpToQuestion = (index) => {
    setLastViewedIndex(index);
    setCurrentScreen("runner");
  };

  // 4. Review Screen -> Back to Questions (resumes last viewed)
  const handleBackToRunner = (index) => {
    setLastViewedIndex(index || 0);
    setCurrentScreen("runner");
  };

  // 5. Review Screen -> Submit Quiz -> Results Summary (Screen 4)
  const handleSubmitQuiz = () => {
    // Grade and calculate score based on marks tiers
    let correct = 0;
    let partial = 0;
    let totalMarksPossible = 0;
    let totalMarksScored = 0;

    activeQuestions.forEach((q, idx) => {
      const markVal = q.marks || 1;
      totalMarksPossible += markVal;
      const ans = answers[idx];

      if (selfScores[idx] !== undefined) {
        totalMarksScored += selfScores[idx];
        if (selfScores[idx] === markVal) correct++;
        else if (selfScores[idx] > 0) partial++;
        return;
      }

      if (ans === undefined || ans === null) return;

      if (q.type === "single" && ans === q.correct) {
        correct++;
        totalMarksScored += markVal;
      } else if (q.type === "multiple") {
        const sel = Array.isArray(ans) ? ans : [];
        const corr = Array.isArray(q.correct) ? q.correct : [q.correct];
        const exact = sel.length === corr.length && sel.every((v) => corr.includes(v));
        const hasPartial = sel.some((v) => corr.includes(v));
        const hasInvalid = sel.some((v) => !corr.includes(v));
        if (exact) {
          correct++;
          totalMarksScored += markVal;
        } else if (hasPartial && !hasInvalid) {
          partial++;
          totalMarksScored += markVal * 0.5;
        }
      } else if (q.type === "short") {
        const userText = String(ans).trim().toLowerCase();
        const validList = (q.acceptableAnswers || [q.correct]).map((a) => String(a).trim().toLowerCase());
        if (validList.includes(userText)) {
          correct++;
          totalMarksScored += markVal;
        }
      }
    });

    const total = activeQuestions.length;
    const percentage = totalMarksPossible > 0 ? Math.round((totalMarksScored / totalMarksPossible) * 100) : 0;

    // Record into history
    const newAttempt = {
      id: `attempt_${Date.now()}`,
      timestamp: new Date().toISOString(),
      config: quizConfig,
      questions: activeQuestions,
      answers,
      flagged,
      selfScores,
      timeSpentSeconds,
      total,
      totalMarksScored,
      totalMarksPossible,
      percentage
    };

    setAttempts((prev) => [newAttempt, ...prev]);
    setCurrentScreen("summary");
  };

  // 6. Results Summary -> Review Answers (Screen 5)
  const handleReviewAnswers = (options = {}) => {
    setTopicFilter(options.topicFilter || null);
    setViewingPastAttempt(null);
    setCurrentScreen("answer-review");
  };

  // 7. Retry Quiz (relaunches Runner with identical config)
  const handleRetryQuiz = () => {
    setAnswers({});
    setFlagged({});
    setSelfScores({});
    setLastViewedIndex(0);
    setTimeSpentSeconds(null);
    setCurrentScreen("runner");
  };

  // 8. View Past Attempts (Navigates to real route /quiz/history)
  const handleViewHistory = () => {
    navigate("/quiz/history");
  };

  // 9. History -> Click attempt -> Read-only Answer Review
  const handleSelectPastAttempt = (attempt) => {
    setViewingPastAttempt(attempt);
    setTopicFilter(null);
    setCurrentScreen("answer-review");
  };

  // 10. History -> New Quiz -> Setup (Screen 1)
  const handleNewQuiz = () => {
    setQuizConfig(null);
    setActiveQuestions([]);
    setAnswers({});
    setFlagged({});
    setSelfScores({});
    setViewingPastAttempt(null);
    setCurrentScreen("setup");
  };

  // Clear past attempts
  const handleClearHistory = () => {
    if (window.confirm("Are you sure you want to clear your quiz history?")) {
      setAttempts([]);
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }
    }
  };

  // Exit Quiz (Cancel or Runner Exit)
  const handleExitQuiz = () => {
    if (onNavigateToCourse) {
      onNavigateToCourse();
    } else {
      setCurrentScreen("setup");
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full w-full overflow-y-auto bg-surface text-primary select-none">
      {currentScreen === "setup" && (
        <QuizSetup
          availableQuestions={availableQuestions}
          initialSubject={currentCourse?.title || "Physics"}
          onStartQuiz={handleStartQuiz}
          onCancel={handleExitQuiz}
          onViewHistory={handleViewHistory}
          historyCount={attempts.length}
        />
      )}

      {currentScreen === "runner" && (
        <QuizRunner
          questions={activeQuestions}
          config={quizConfig || {}}
          initialAnswers={answers}
          initialFlagged={flagged}
          initialSelfScores={selfScores}
          initialQuestionIndex={lastViewedIndex}
          onNavigateReview={handleNavigateReview}
          onExitQuiz={handleExitQuiz}
        />
      )}

      {currentScreen === "review" && (
        <QuizReview
          questions={activeQuestions}
          answers={answers}
          flagged={flagged}
          lastViewedIndex={lastViewedIndex}
          config={quizConfig || {}}
          onJumpToQuestion={handleJumpToQuestion}
          onBackToRunner={handleBackToRunner}
          onSubmitQuiz={handleSubmitQuiz}
        />
      )}

      {currentScreen === "summary" && (
        <QuizResults
          questions={activeQuestions}
          answers={answers}
          selfScores={selfScores}
          flagged={flagged}
          config={quizConfig || {}}
          timeSpentSeconds={timeSpentSeconds}
          onReviewAnswers={handleReviewAnswers}
          onRetryQuiz={handleRetryQuiz}
          onNewQuiz={handleNewQuiz}
          onBackToCourse={handleExitQuiz}
          onViewHistory={handleViewHistory}
        />
      )}

      {currentScreen === "answer-review" && (
        <QuizAnswerReview
          questions={viewingPastAttempt ? viewingPastAttempt.questions : activeQuestions}
          answers={viewingPastAttempt ? viewingPastAttempt.answers : answers}
          flagged={viewingPastAttempt ? viewingPastAttempt.flagged : flagged}
          initialTopicFilter={topicFilter}
          isReadOnly={Boolean(viewingPastAttempt)}
          onBackToResults={() => {
            if (viewingPastAttempt) {
              setCurrentScreen("history");
            } else {
              setCurrentScreen("summary");
            }
          }}
          onRetryQuiz={handleRetryQuiz}
        />
      )}

      {currentScreen === "history" && (
        <QuizHistory
          attempts={attempts}
          onSelectAttempt={handleSelectPastAttempt}
          onNewQuiz={handleNewQuiz}
          onClearHistory={handleClearHistory}
        />
      )}
    </div>
  );
}
