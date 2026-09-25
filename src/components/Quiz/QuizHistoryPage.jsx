import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import QuizHistory from "./QuizHistory";
import QuizAnswerReview from "./QuizAnswerReview";
import { ArrowLeft, History, AlertCircle } from "lucide-react";

const STORAGE_KEY = "edurag_quiz_history";

export default function QuizHistoryPage() {
  const { attemptId } = useParams();
  const navigate = useNavigate();

  const [attempts, setAttempts] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Keep title up to date per Pager guidelines
  useEffect(() => {
    if (attemptId) {
      document.title = "Attempt Review | EduRAG";
    } else {
      document.title = "Assessment History | EduRAG";
    }
  }, [attemptId]);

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

  // If viewing a specific attempt
  if (attemptId) {
    const selectedAttempt = attempts.find((a) => a.id === attemptId);

    if (!selectedAttempt) {
      return (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-surface">
          <div className="p-4 rounded-full bg-amber-500/10 text-amber-600 mb-3">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-ink mb-1">Attempt Not Found</h2>
          <p className="text-sm text-muted max-w-sm mb-6">
            This quiz attempt may have been cleared or the link is invalid.
          </p>
          <button
            type="button"
            onClick={() => navigate("/quiz/history")}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-white text-xs sm:text-sm font-semibold hover:bg-accent/90 transition-all shadow-xs"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to History</span>
          </button>
        </div>
      );
    }

    return (
      <div className="flex-1 flex flex-col h-full w-full overflow-y-auto bg-surface text-primary select-none">
        <QuizAnswerReview
          questions={selectedAttempt.questions || []}
          answers={selectedAttempt.answers || {}}
          flagged={selectedAttempt.flagged || {}}
          isReadOnly={true}
          onBackToResults={() => navigate("/quiz/history")}
          onRetryQuiz={() => navigate("/quiz")}
        />
      </div>
    );
  }

  // Otherwise viewing the history list
  return (
    <div className="flex-1 flex flex-col h-full w-full overflow-y-auto bg-surface text-primary select-none">
      <QuizHistory
        attempts={attempts}
        onSelectAttempt={(attempt) => navigate(`/quiz/history/${attempt.id}`)}
        onNewQuiz={() => navigate("/quiz")}
        onClearHistory={handleClearHistory}
      />
    </div>
  );
}
