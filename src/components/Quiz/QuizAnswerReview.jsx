import React, { useState, useMemo } from "react";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Flag,
  RotateCcw,
  ChevronLeft,
  BookOpen,
  Filter,
  Sparkles
} from "lucide-react";

export default function QuizAnswerReview({
  questions = [],
  answers = {},
  flagged = {},
  initialTopicFilter = null,
  isReadOnly = false,
  onBackToResults,
  onRetryQuiz
}) {
  const [filterType, setFilterType] = useState("all"); // all | incorrect | flagged
  const [topicFilter, setTopicFilter] = useState(initialTopicFilter || "all");

  // Format question card details
  const cards = useMemo(() => {
    return questions.map((q, idx) => {
      const userAns = answers[idx];
      const isAttempted =
        userAns !== undefined &&
        userAns !== null &&
        (Array.isArray(userAns) ? userAns.length > 0 : String(userAns).trim() !== "");

      let status = "unattempted"; // correct | partial | incorrect | unattempted
      let formattedUserAns = isAttempted ? String(userAns) : "None (Unanswered)";
      let formattedCorrectAns = "";

      if (q.type === "single") {
        const matchingOpt = q.options?.find((o) => o.label === q.correct);
        formattedCorrectAns = matchingOpt ? `${q.correct}: ${matchingOpt.text}` : q.correct;

        if (isAttempted) {
          const userOpt = q.options?.find((o) => o.label === userAns);
          formattedUserAns = userOpt ? `${userAns}: ${userOpt.text}` : userAns;
          status = userAns === q.correct ? "correct" : "incorrect";
        }
      } else if (q.type === "multiple") {
        const correctArr = Array.isArray(q.correct) ? q.correct : [q.correct];
        formattedCorrectAns = correctArr
          .map((c) => {
            const opt = q.options?.find((o) => o.label === c);
            return opt ? `${c}: ${opt.text}` : c;
          })
          .join(" | ");

        if (isAttempted) {
          const selArr = Array.isArray(userAns) ? userAns : [userAns];
          formattedUserAns = selArr
            .map((c) => {
              const opt = q.options?.find((o) => o.label === c);
              return opt ? `${c}: ${opt.text}` : c;
            })
            .join(" | ");

          const exact =
            selArr.length === correctArr.length &&
            selArr.every((v) => correctArr.includes(v));
          const hasPartial = selArr.some((v) => correctArr.includes(v));
          const hasInvalid = selArr.some((v) => !correctArr.includes(v));

          if (exact) status = "correct";
          else if (hasPartial && !hasInvalid) status = "partial";
          else status = "incorrect";
        }
      } else if (q.type === "short") {
        formattedCorrectAns = q.correct;
        if (isAttempted) {
          const text = String(userAns).trim().toLowerCase();
          const validList = (q.acceptableAnswers || [q.correct]).map((a) =>
            String(a).trim().toLowerCase()
          );
          status = validList.includes(text) ? "correct" : "incorrect";
        }
      }

      return {
        ...q,
        index: idx,
        userAns: formattedUserAns,
        correctAns: formattedCorrectAns,
        status,
        isFlagged: Boolean(flagged[idx])
      };
    });
  }, [questions, answers, flagged]);

  // Unique topics present in this quiz
  const availableTopics = useMemo(() => {
    const set = new Set();
    questions.forEach((q) => {
      const t = q.topic || q.lesson;
      if (t) set.add(t);
    });
    return Array.from(set);
  }, [questions]);

  // Filtered Cards
  const filteredCards = useMemo(() => {
    return cards.filter((card) => {
      if (filterType === "incorrect" && card.status === "correct") return false;
      if (filterType === "flagged" && !card.isFlagged) return false;
      if (topicFilter !== "all" && (card.topic || card.lesson) !== topicFilter) return false;
      return true;
    });
  }, [cards, filterType, topicFilter]);

  return (
    <div className="w-full max-w-5xl mx-auto py-6 px-4 sm:px-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border/80">
        <div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-accent/10 text-accent uppercase tracking-wider">
            Screen 5 • Diagnostic Review {isReadOnly && "(Past Attempt • Read Only)"}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight mt-2">
            Detailed Answer Review
          </h1>
          <p className="text-sm text-muted mt-1">
            Compare your answers against verified NCERT solutions with comprehensive rationale.
          </p>
        </div>

        <button
          type="button"
          data-testid="btn-review-back-results"
          onClick={onBackToResults}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl border border-border bg-surface hover:bg-surface-hover text-ink shadow-xs transition-colors self-start sm:self-auto"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Results</span>
        </button>
      </div>

      {/* Filter Chips Bar (Spec Section 6) */}
      <div className="mt-6 flex items-center justify-between gap-4 flex-wrap pb-2">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            data-testid="filter-all"
            onClick={() => setFilterType("all")}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              filterType === "all"
                ? "bg-ink text-surface border-ink shadow-xs"
                : "bg-surface hover:bg-surface-hover text-muted hover:text-ink border-border"
            }`}
          >
            All Questions ({cards.length})
          </button>

          <button
            type="button"
            data-testid="filter-incorrect"
            onClick={() => setFilterType("incorrect")}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              filterType === "incorrect"
                ? "bg-missing text-white border-missing shadow-xs"
                : "bg-surface hover:bg-surface-hover text-missing border-border"
            }`}
          >
            Incorrect Only ({cards.filter((c) => c.status !== "correct").length})
          </button>

          <button
            type="button"
            data-testid="filter-flagged"
            onClick={() => setFilterType("flagged")}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              filterType === "flagged"
                ? "bg-purple-600 text-white border-purple-600 shadow-xs"
                : "bg-surface hover:bg-surface-hover text-purple-600 border-border"
            }`}
          >
            Flagged Only ({cards.filter((c) => c.isFlagged).length})
          </button>
        </div>

        {/* Topic dropdown filter */}
        {availableTopics.length > 1 && (
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-muted" />
            <select
              data-testid="select-review-topic"
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
              className="px-2.5 py-1.5 rounded-xl border border-border bg-surface text-xs font-medium text-ink focus:outline-hidden focus:ring-2 focus:ring-accent"
            >
              <option value="all">All Topics</option>
              {availableTopics.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Per-Question Cards List */}
      <div className="mt-4 space-y-6">
        {filteredCards.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-surface border border-border text-muted text-sm">
            No questions match this filter criteria.
          </div>
        ) : (
          filteredCards.map((card) => {
            const isCorrect = card.status === "correct";
            const isPartial = card.status === "partial";
            const isIncorrect = card.status === "incorrect" || card.status === "unattempted";

            return (
              <div
                key={card.id || card.index}
                data-testid={`answer-card-${card.index + 1}`}
                className="bg-surface rounded-2xl border border-border/80 p-5 sm:p-7 shadow-xs space-y-4"
              >
                {/* Header info */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-surface-soft border border-border text-xs font-bold text-ink flex items-center justify-center">
                      {card.index + 1}
                    </span>
                    <span className="text-xs font-bold text-accent uppercase tracking-wider">
                      {card.subject} • {card.topic || card.lesson}
                    </span>
                  </div>

                  {/* Correctness, Marks & Flag Badges */}
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                      {card.marks || 1}M
                    </span>

                    {card.isFlagged && (
                      <span className="px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 text-xs font-semibold border border-purple-200 dark:border-purple-800 flex items-center gap-1">
                        <Flag className="w-3 h-3 fill-purple-500" />
                        <span>Flagged</span>
                      </span>
                    )}

                    {isCorrect ? (
                      <span className="px-3 py-1 rounded-full bg-verified/10 text-verified text-xs font-bold border border-verified/30 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Correct</span>
                      </span>
                    ) : isPartial ? (
                      <span className="px-3 py-1 rounded-full bg-partial/10 text-partial text-xs font-bold border border-partial/30 flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>Partially Correct</span>
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full bg-missing/10 text-missing text-xs font-bold border border-missing/30 flex items-center gap-1.5">
                        <XCircle className="w-3.5 h-3.5" />
                        <span>{card.status === "unattempted" ? "Unanswered" : "Incorrect"}</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Question Text */}
                <h3 className="text-base font-bold text-ink leading-relaxed">
                  {card.question}
                </h3>

                {/* Student's Given Answer vs Correct Answer */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {/* Given Answer */}
                  <div
                    className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                      isCorrect
                        ? "bg-verified/5 border-verified/30 text-ink"
                        : isPartial
                        ? "bg-partial/5 border-partial/30 text-ink"
                        : "bg-missing/5 border-missing/30 text-ink"
                    }`}
                  >
                    <span className="block font-bold text-muted uppercase tracking-wider text-[10px] mb-1">
                      Your Response
                    </span>
                    <span className="font-semibold">{card.userAns}</span>
                  </div>

                  {/* Correct Answer */}
                  <div className="p-3.5 rounded-xl border border-verified/40 bg-verified/5 text-xs text-ink leading-relaxed">
                    <span className="block font-bold text-verified uppercase tracking-wider text-[10px] mb-1 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-verified" />
                      Verified Solution
                    </span>
                    <span className="font-semibold text-verified">{card.correctAns}</span>
                  </div>
                </div>

                {/* Pedagogical Explanation & NCERT citation */}
                <div className="p-4 rounded-xl bg-surface-soft border border-border/60 text-xs text-muted leading-relaxed space-y-2">
                  <div className="font-bold text-ink flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-accent" />
                    <span>Solution & NCERT Grounding</span>
                  </div>

                  {card.solutionSummary && (
                    <div className="p-2.5 rounded-lg bg-surface border border-border/80 font-mono text-ink text-xs">
                      <span className="font-bold text-indigo-600 block mb-0.5">Model Answer:</span>
                      {card.solutionSummary}
                    </div>
                  )}

                  {card.markingScheme && card.markingScheme.length > 0 && (
                    <div className="pt-1 space-y-1.5">
                      <span className="font-bold text-ink block text-[11px] uppercase tracking-wider">
                        Official Step Marking Breakdown ({card.marks} Marks):
                      </span>
                      {card.markingScheme.map((s, sIdx) => (
                        <div key={sIdx} className="flex items-center justify-between text-[11px] p-2 rounded bg-surface border border-border/60">
                          <span>{s.step}</span>
                          <span className="font-bold text-indigo-600">+{s.marks} M</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <p>{card.explanation}</p>
                  {card.ncertReference && (
                    <div className="pt-2 border-t border-border/40 text-[11px] font-semibold text-accent flex items-center gap-1">
                      <BookOpen className="w-3 h-3" />
                      <span>{card.ncertReference}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Bottom Bar: Back to Results & Retry Quiz */}
      <div className="mt-8 pt-6 border-t border-border/80 flex items-center justify-between gap-4">
        <button
          type="button"
          data-testid="btn-answer-review-back"
          onClick={onBackToResults}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-surface text-sm font-semibold text-ink hover:bg-surface-hover transition-colors shadow-xs"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Results</span>
        </button>

        {!isReadOnly && (
          <button
            type="button"
            data-testid="btn-answer-review-retry"
            onClick={onRetryQuiz}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-accent text-white text-sm font-bold hover:bg-accent/90 shadow-md active:scale-98 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retry Quiz</span>
          </button>
        )}
      </div>
    </div>
  );
}
