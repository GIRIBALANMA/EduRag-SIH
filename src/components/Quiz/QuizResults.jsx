import React, { useMemo } from "react";
import {
  Award,
  Clock,
  RotateCcw,
  BookOpen,
  ArrowRight,
  History,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  BarChart3,
  TrendingDown,
  Sparkles,
  PlusCircle,
  FileCheck2
} from "lucide-react";

export default function QuizResults({
  questions = [],
  answers = {},
  selfScores = {},
  flagged = {},
  config = {},
  timeSpentSeconds = null,
  onReviewAnswers,
  onRetryQuiz,
  onNewQuiz,
  onBackToCourse,
  onViewHistory
}) {
  // Comprehensive Marks-Based Grading Calculation
  const gradeDetails = useMemo(() => {
    let correctCount = 0;
    let partialCount = 0;
    let incorrectCount = 0;
    let unattemptedCount = 0;

    let totalMarksPossible = 0;
    let totalMarksScored = 0;

    // Type Breakdown: mcq, 2m, 3m, 5m
    const formatStats = {
      mcq: { label: "MCQs (1M)", scored: 0, possible: 0, count: 0 },
      "2m": { label: "Short Answer (2M)", scored: 0, possible: 0, count: 0 },
      "3m": { label: "Conceptual (3M)", scored: 0, possible: 0, count: 0 },
      "5m": { label: "Long / Numerical (5M)", scored: 0, possible: 0, count: 0 }
    };

    const topicStats = {}; // topic -> { correct, total }
    const difficultyStats = {
      Easy: { correct: 0, total: 0 },
      Medium: { correct: 0, total: 0 },
      Hard: { correct: 0, total: 0 }
    };

    const gradedQuestions = questions.map((q, idx) => {
      const userAns = answers[idx];
      const marksVal = q.marks || 1;
      totalMarksPossible += marksVal;

      const fmtKey = q.format || (marksVal === 1 ? "mcq" : marksVal === 2 ? "2m" : marksVal === 3 ? "3m" : "5m");
      if (formatStats[fmtKey]) {
        formatStats[fmtKey].possible += marksVal;
        formatStats[fmtKey].count += 1;
      }

      const isAttempted =
        userAns !== undefined &&
        userAns !== null &&
        (Array.isArray(userAns) ? userAns.length > 0 : String(userAns).trim() !== "");

      let status = "unattempted"; // correct | partial | incorrect | unattempted
      let earnedMarks = 0;

      // Check if user manually self-scored this question (especially for 2M, 3M, 5M)
      if (selfScores && selfScores[idx] !== undefined) {
        earnedMarks = selfScores[idx];
        if (earnedMarks === marksVal) status = "correct";
        else if (earnedMarks > 0) status = "partial";
        else status = "incorrect";
      } else if (!isAttempted) {
        unattemptedCount++;
        status = "unattempted";
        earnedMarks = 0;
      } else if (q.type === "single") {
        if (userAns === q.correct) {
          status = "correct";
          earnedMarks = marksVal;
          correctCount++;
        } else {
          status = "incorrect";
          earnedMarks = 0;
          incorrectCount++;
        }
      } else if (q.type === "multiple") {
        const sel = Array.isArray(userAns) ? userAns : [];
        const corr = Array.isArray(q.correct) ? q.correct : [q.correct];
        const exact =
          sel.length === corr.length && sel.every((v) => corr.includes(v));
        const hasPartial = sel.some((v) => corr.includes(v));
        const hasInvalid = sel.some((v) => !corr.includes(v));

        if (exact) {
          status = "correct";
          earnedMarks = marksVal;
          correctCount++;
        } else if (hasPartial && !hasInvalid) {
          status = "partial";
          earnedMarks = marksVal * 0.5;
          partialCount++;
        } else {
          status = "incorrect";
          earnedMarks = 0;
          incorrectCount++;
        }
      } else if (q.type === "short") {
        const text = String(userAns).trim().toLowerCase();
        const validList = (q.acceptableAnswers || [q.correct]).map((a) =>
          String(a).trim().toLowerCase()
        );
        if (validList.includes(text)) {
          status = "correct";
          earnedMarks = marksVal;
          correctCount++;
        } else {
          status = "incorrect";
          earnedMarks = 0;
          incorrectCount++;
        }
      }

      totalMarksScored += earnedMarks;
      if (formatStats[fmtKey]) {
        formatStats[fmtKey].scored += earnedMarks;
      }

      // Record topic/lesson stats
      const topicName = q.lesson || q.topic || "Core Concepts";
      if (!topicStats[topicName]) {
        topicStats[topicName] = { correct: 0, total: 0, scored: 0, possible: 0 };
      }
      topicStats[topicName].total++;
      topicStats[topicName].possible += marksVal;
      topicStats[topicName].scored += earnedMarks;
      if (status === "correct") topicStats[topicName].correct++;

      // Record difficulty stats
      const diff = q.difficulty || "Medium";
      if (difficultyStats[diff]) {
        difficultyStats[diff].total++;
        if (status === "correct") difficultyStats[diff].correct++;
      }

      return { ...q, userAns, status, earnedMarks, index: idx };
    });

    const totalQuestions = questions.length;
    const percentage = totalMarksPossible > 0
      ? Math.round((totalMarksScored / totalMarksPossible) * 100)
      : 0;

    // Identify weak topics
    const weakTopics = Object.entries(topicStats)
      .map(([name, stat]) => ({
        name,
        accuracy: stat.possible > 0 ? Math.round((stat.scored / stat.possible) * 100) : 0,
        incorrect: stat.total - stat.correct
      }))
      .filter((t) => t.accuracy < 100 && t.incorrect > 0)
      .sort((a, b) => a.accuracy - b.accuracy);

    return {
      totalQuestions,
      totalMarksPossible,
      totalMarksScored,
      percentage,
      correctCount,
      partialCount,
      incorrectCount,
      unattemptedCount,
      formatStats,
      topicStats,
      difficultyStats,
      weakTopics,
      gradedQuestions
    };
  }, [questions, answers, selfScores]);

  // Formatted Time Display
  const formattedTimeTaken = useMemo(() => {
    if (timeSpentSeconds === null || timeSpentSeconds === undefined) return null;
    const mins = Math.floor(timeSpentSeconds / 60);
    const secs = timeSpentSeconds % 60;
    if (mins === 0) return `${secs}s`;
    return `${mins}m ${secs}s`;
  }, [timeSpentSeconds]);

  // Performance tier
  const performanceVerdict = useMemo(() => {
    const p = gradeDetails.percentage;
    if (p >= 90) return { title: "Outstanding Mastery!", color: "text-verified", bg: "bg-verified/10", border: "border-verified/30" };
    if (p >= 70) return { title: "Good Understanding", color: "text-accent", bg: "bg-accent/10", border: "border-accent/30" };
    if (p >= 50) return { title: "Passing Ground", color: "text-amber-600", bg: "bg-amber-500/10", border: "border-amber-500/30" };
    return { title: "Needs Revision", color: "text-missing", bg: "bg-missing/10", border: "border-missing/30" };
  }, [gradeDetails.percentage]);

  return (
    <div className="w-full max-w-5xl mx-auto py-6 px-4 sm:px-8 animate-in fade-in duration-300 space-y-8">
      {/* 1. Top Score Card Block */}
      <div className="bg-surface rounded-3xl border border-border/80 p-6 sm:p-8 shadow-sm text-center relative overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Header Breadcrumb */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-soft border border-border text-xs font-semibold text-muted mb-4">
          <span className="text-ink font-bold">{config.subject || "Subject"}</span>
          <span>•</span>
          <span>
            {Array.isArray(config.lessons)
              ? config.lessons.length === 1
                ? config.lessons[0]
                : `${config.lessons.length} Lessons`
              : Array.isArray(config.units)
                ? config.units.length === 1
                  ? config.units[0]
                  : `${config.units.length} Lessons`
                : config.lesson || config.unit || "All Lessons"}
          </span>
          <span>•</span>
          <span>{config.difficulty || "Mixed"}</span>
        </div>

        {/* Total Marks Fraction & Percentage */}
        <div className="my-2">
          <div className="flex items-baseline justify-center gap-2">
            <span className="text-5xl sm:text-6xl font-black text-ink tracking-tight font-mono">
              {gradeDetails.totalMarksScored}
            </span>
            <span className="text-2xl sm:text-3xl font-medium text-muted">
              / {gradeDetails.totalMarksPossible} Marks
            </span>
          </div>
          <div className="mt-2 text-xl sm:text-2xl font-bold text-indigo-600 dark:text-indigo-400">
            {gradeDetails.percentage}% Score
          </div>
        </div>

        {/* Verdict Badge & Time */}
        <div className="flex items-center justify-center gap-3 mt-4 flex-wrap">
          <span
            className={`px-4 py-1.5 rounded-full text-xs font-bold border flex items-center gap-1.5 ${performanceVerdict.bg} ${performanceVerdict.color} ${performanceVerdict.border}`}
          >
            <Award className="w-4 h-4" />
            <span>{performanceVerdict.title}</span>
          </span>

          <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-surface-soft border border-border text-muted">
            {gradeDetails.totalQuestions} Questions
          </span>

          {formattedTimeTaken && (
            <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-surface-soft border border-border text-muted flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>{formattedTimeTaken}</span>
            </span>
          )}
        </div>

        {/* Micro Question Counters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 pt-6 border-t border-border/60 max-w-xl mx-auto">
          <div className="p-3 rounded-xl bg-verified/10 border border-verified/20">
            <div className="text-lg font-bold text-verified font-mono">{gradeDetails.correctCount}</div>
            <div className="text-xs text-muted font-medium mt-0.5">Correct</div>
          </div>
          <div className="p-3 rounded-xl bg-partial/10 border border-partial/20">
            <div className="text-lg font-bold text-partial font-mono">{gradeDetails.partialCount}</div>
            <div className="text-xs text-muted font-medium mt-0.5">Partial</div>
          </div>
          <div className="p-3 rounded-xl bg-missing/10 border border-missing/20">
            <div className="text-lg font-bold text-missing font-mono">{gradeDetails.incorrectCount}</div>
            <div className="text-xs text-muted font-medium mt-0.5">Incorrect</div>
          </div>
          <div className="p-3 rounded-xl bg-surface-soft border border-border/60">
            <div className="text-lg font-bold text-muted font-mono">{gradeDetails.unattemptedCount}</div>
            <div className="text-xs text-muted font-medium mt-0.5">Unattempted</div>
          </div>
        </div>
      </div>

      {/* 2. Marks Breakdown by Question Format */}
      <div className="bg-surface rounded-2xl border border-border/80 p-6 shadow-xs">
        <div className="flex items-center gap-2 font-bold text-sm text-ink mb-4">
          <FileCheck2 className="w-4 h-4 text-indigo-600" />
          <span>Marks Breakdown by Question Format</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(gradeDetails.formatStats).map(([key, stat]) => {
            if (stat.possible === 0) return null;
            const pct = stat.possible > 0 ? Math.round((stat.scored / stat.possible) * 100) : 0;

            return (
              <div key={key} className="p-4 rounded-xl border border-border/70 bg-surface-soft/40 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {stat.label}
                  </span>
                  <span className="text-xs font-mono font-bold text-indigo-600">
                    {stat.scored} / {stat.possible}M
                  </span>
                </div>
                <div className="w-full bg-surface h-1.5 rounded-full overflow-hidden border border-border/40">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      pct >= 70 ? "bg-verified" : pct >= 40 ? "bg-amber-500" : "bg-missing"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-muted">
                  <span>{stat.count} Questions</span>
                  <span>{pct}% Scored</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Breakdown Block: Difficulty & Recommended Focus */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Difficulty Breakdown */}
        <div className="bg-surface rounded-2xl border border-border/80 p-6 shadow-xs">
          <div className="flex items-center gap-2 font-bold text-sm text-ink mb-4">
            <BarChart3 className="w-4 h-4 text-indigo-600" />
            <span>Accuracy by Difficulty</span>
          </div>

          <div className="space-y-4">
            {["Easy", "Medium", "Hard"].map((tier) => {
              const stat = gradeDetails.difficultyStats[tier];
              if (!stat || stat.total === 0) return null;
              const pct = Math.round((stat.correct / stat.total) * 100);

              return (
                <div key={tier} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-ink">{tier}</span>
                    <span className="text-muted font-mono">
                      {stat.correct} / {stat.total} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full bg-surface-soft h-2 rounded-full overflow-hidden border border-border/40">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        pct >= 70 ? "bg-verified" : pct >= 40 ? "bg-amber-500" : "bg-missing"
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recommended Areas of Focus */}
        <div className="bg-surface rounded-2xl border border-border/80 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 font-bold text-sm text-ink mb-2">
              <TrendingDown className="w-4 h-4 text-amber-500" />
              <span>Recommended Areas of Focus</span>
            </div>
            <p className="text-xs text-muted mb-4">
              Click any focus topic below to jump directly into the Answer Review screen.
            </p>

            {gradeDetails.weakTopics.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {gradeDetails.weakTopics.map((topic) => (
                  <button
                    key={topic.name}
                    type="button"
                    data-testid={`chip-weak-topic-${topic.name}`}
                    onClick={() => onReviewAnswers({ topicFilter: topic.name })}
                    className="px-3 py-2 rounded-xl text-xs font-semibold bg-amber-500/10 text-amber-800 dark:text-amber-300 border border-amber-500/30 hover:bg-amber-500/20 transition-all flex items-center gap-1.5 text-left group"
                  >
                    <span>{topic.name}</span>
                    <span className="px-1.5 py-0.5 rounded-md bg-amber-500/20 text-[10px] font-mono font-bold">
                      {topic.accuracy}%
                    </span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-verified/10 border border-verified/20 text-verified text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Great work! All questions in this attempt were answered with solid mastery.</span>
              </div>
            )}
          </div>

          <div className="mt-4 pt-4 border-t border-border/40 text-[11px] text-muted flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
            <span>Official step marking schemes and solutions are available for review.</span>
          </div>
        </div>
      </div>

      {/* 4. Bottom Action Bar */}
      <div className="pt-6 border-t border-border/80 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 w-full sm:w-auto flex-wrap">
          {onNewQuiz && (
            <button
              type="button"
              data-testid="btn-results-new-quiz"
              onClick={onNewQuiz}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold transition-all shadow-sm"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Take Another Quiz</span>
            </button>
          )}

          <button
            type="button"
            data-testid="btn-results-retry"
            onClick={onRetryQuiz}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-surface text-xs sm:text-sm font-semibold text-ink hover:bg-surface-hover transition-colors shadow-xs"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retry Same Setup</span>
          </button>

          <button
            type="button"
            data-testid="btn-results-back-course"
            onClick={onBackToCourse}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-surface text-xs sm:text-sm font-semibold text-ink hover:bg-surface-hover transition-colors shadow-xs"
          >
            <BookOpen className="w-4 h-4" />
            <span>Back to Library</span>
          </button>

          {onViewHistory && (
            <button
              type="button"
              data-testid="btn-results-history"
              onClick={onViewHistory}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-muted hover:text-ink transition-colors"
            >
              <History className="w-3.5 h-3.5" />
              <span>Past Attempts</span>
            </button>
          )}
        </div>

        {/* Primary Action: Review Answers */}
        <button
          type="button"
          data-testid="btn-review-answers"
          onClick={() => onReviewAnswers()}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold hover:opacity-90 shadow-md active:scale-98 transition-all"
        >
          <span>Review Answers & Solutions</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
