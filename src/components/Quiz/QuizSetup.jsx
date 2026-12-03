import React, { useState, useMemo } from "react";
import {
  Sparkles,
  BookOpen,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Calculator,
  Award,
  History,
  Layers,
  HelpCircle,
  Plus,
  Minus,
  Check,
  Zap,
  Gauge
} from "lucide-react";
import { QUIZ_LESSONS, QUIZ_SUBJECTS } from "../../data/quizDataset";

const SUBJECT_DETAILS = {
  Physics: {
    color: "border-sky-300 dark:border-sky-700 hover:border-sky-500 bg-sky-50/40 dark:bg-sky-950/20 text-sky-800 dark:text-sky-300",
    badge: "text-sky-600 dark:text-sky-400 bg-sky-100 dark:bg-sky-900/50",
    iconColor: "text-sky-500",
    desc: "Electrostatics, Potential, Magnetism, Optics & Modern Physics"
  },
  Chemistry: {
    color: "border-emerald-300 dark:border-emerald-700 hover:border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-300",
    badge: "text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/50",
    iconColor: "text-emerald-500",
    desc: "Solutions, Electrochemistry, Kinetics, Organic Reactions & Coordination Compounds"
  },
  Mathematics: {
    color: "border-purple-300 dark:border-purple-700 hover:border-purple-500 bg-purple-50/40 dark:bg-purple-950/20 text-purple-800 dark:text-purple-300",
    badge: "text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/50",
    iconColor: "text-purple-500",
    desc: "Calculus, Derivatives, Integrals, Vectors, 3D Geometry & Probability"
  },
  "Computer Science": {
    color: "border-amber-300 dark:border-amber-700 hover:border-amber-500 bg-amber-50/40 dark:bg-amber-950/20 text-amber-800 dark:text-amber-300",
    badge: "text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/50",
    iconColor: "text-amber-500",
    desc: "Python Programming, Data Structures, Computer Networks & SQL Databases"
  },
  Biology: {
    color: "border-rose-300 dark:border-rose-700 hover:border-rose-500 bg-rose-50/40 dark:bg-rose-950/20 text-rose-800 dark:text-rose-300",
    badge: "text-rose-600 dark:text-rose-400 bg-rose-100 dark:bg-rose-900/50",
    iconColor: "text-rose-500",
    desc: "Molecular Inheritance, Lac Operon, Evolution & Biotechnology"
  }
};

const DIFFICULTIES = [
  { value: "Mixed", label: "Mixed (All Difficulties)", desc: "Balanced blend across easy, standard, and challenging problems" },
  { value: "Easy", label: "Easy", desc: "Foundational definitions, direct formula substitutions, and key concepts" },
  { value: "Medium", label: "Medium", desc: "Application questions and typical board exam difficulty" },
  { value: "Hard", label: "Hard", desc: "Multi-step derivations, tricky edge-cases, and higher-order thinking" }
];

const TARGET_MARKS_PRESETS = [10, 20, 25, 50];

export default function QuizSetup({
  availableQuestions = [],
  initialSubject = "Physics",
  onStartQuiz,
  onCancel,
  onViewHistory,
  historyCount = 0
}) {
  // ─── Step State (1: Subject, 2: Lessons, 3: Difficulty & Total Marks, 4: Question Counts) ───
  const [step, setStep] = useState(1);

  // Step 1: Subject
  const [subject, setSubject] = useState(initialSubject || "Physics");

  // Step 2: Lessons (cascaded by subject, multi-select)
  const availableLessons = useMemo(() => {
    return QUIZ_LESSONS[subject] || [];
  }, [subject]);

  const [selectedLessons, setSelectedLessons] = useState(() => {
    return QUIZ_LESSONS[initialSubject] || QUIZ_LESSONS.Physics || [];
  });

  // Step 3: Difficulty and Target Marks
  const [difficulty, setDifficulty] = useState("Mixed");
  const [targetMarks, setTargetMarks] = useState(25);
  const [customMarksInput, setCustomMarksInput] = useState("25");

  // Step 4: Question Counts on each question type
  // Default distribution targeting 25 marks: 5 MCQs (5M) + 4x2M (8M) + 4x3M (12M) = 25M
  const [typeCounts, setTypeCounts] = useState({
    mcqs: 5,     // 1M each
    twoM: 4,     // 2M each
    threeM: 4,   // 3M each
    fiveM: 0     // 5M each
  });

  // Whenever subject changes, reset selected lessons to all lessons of that subject
  const handleSubjectChange = (newSubject) => {
    setSubject(newSubject);
    if (QUIZ_LESSONS[newSubject]) {
      setSelectedLessons(QUIZ_LESSONS[newSubject]);
    } else {
      setSelectedLessons([]);
    }
    setStep(2);
  };

  // Lesson toggle
  const toggleLesson = (lessonName) => {
    setSelectedLessons((prev) => {
      if (prev.includes(lessonName)) {
        return prev.filter((l) => l !== lessonName);
      } else {
        return [...prev, lessonName];
      }
    });
  };

  const selectAllLessons = () => {
    setSelectedLessons([...availableLessons]);
  };

  const clearAllLessons = () => {
    setSelectedLessons([]);
  };

  // Set preset for question counts based on target marks
  const applyPresetDistribution = (presetName) => {
    const target = targetMarks || 25;
    if (presetName === "all_mixed") {
      // Intelligently distribute across 1M, 2M, 3M, 5M to match or approximate target
      if (target <= 10) {
        setTypeCounts({ mcqs: 4, twoM: 3, threeM: 0, fiveM: 0 }); // 4 + 6 = 10
      } else if (target <= 20) {
        setTypeCounts({ mcqs: 6, twoM: 4, threeM: 2, fiveM: 0 }); // 6 + 8 + 6 = 20
      } else if (target <= 25) {
        setTypeCounts({ mcqs: 5, twoM: 4, threeM: 4, fiveM: 0 }); // 5 + 8 + 12 = 25
      } else if (target <= 35) {
        setTypeCounts({ mcqs: 6, twoM: 5, threeM: 3, fiveM: 2 }); // 6 + 10 + 9 + 10 = 35
      } else {
        // 50 or above
        const fiveCount = Math.floor((target * 0.2) / 5);
        const threeCount = Math.floor((target * 0.3) / 3);
        const twoCount = Math.floor((target * 0.3) / 2);
        const remaining = target - (fiveCount * 5 + threeCount * 3 + twoCount * 2);
        setTypeCounts({
          mcqs: Math.max(0, remaining),
          twoM: twoCount,
          threeM: threeCount,
          fiveM: fiveCount
        });
      }
    } else if (presetName === "mcq_only") {
      setTypeCounts({ mcqs: target, twoM: 0, threeM: 0, fiveM: 0 });
    } else if (presetName === "subjective_focus") {
      // Heavy on 2M, 3M, 5M
      if (target <= 20) {
        setTypeCounts({ mcqs: 2, twoM: 3, threeM: 4, fiveM: 0 }); // 2 + 6 + 12 = 20
      } else {
        const fiveCount = Math.max(1, Math.floor(target / 10));
        const rem = target - fiveCount * 5;
        const threeCount = Math.floor(rem / 4);
        const twoCount = Math.floor((rem - threeCount * 3) / 2);
        const mcqCount = target - (fiveCount * 5 + threeCount * 3 + twoCount * 2);
        setTypeCounts({
          mcqs: Math.max(0, mcqCount),
          twoM: twoCount,
          threeM: threeCount,
          fiveM: fiveCount
        });
      }
    }
  };

  // Live calculated total marks
  const calculatedTotalMarks = useMemo(() => {
    return (
      (typeCounts.mcqs || 0) * 1 +
      (typeCounts.twoM || 0) * 2 +
      (typeCounts.threeM || 0) * 3 +
      (typeCounts.fiveM || 0) * 5
    );
  }, [typeCounts]);

  const totalQuestionCount = useMemo(() => {
    return (
      (typeCounts.mcqs || 0) +
      (typeCounts.twoM || 0) +
      (typeCounts.threeM || 0) +
      (typeCounts.fiveM || 0)
    );
  }, [typeCounts]);

  const updateTypeCount = (typeKey, delta) => {
    setTypeCounts((prev) => {
      const current = prev[typeKey] || 0;
      const next = Math.max(0, current + delta);
      return { ...prev, [typeKey]: next };
    });
  };

  // Build filtered questions based on Step 1, 2, 3, 4
  const buildSelectedQuestions = () => {
    // 1. Filter by subject
    const subjectPool = availableQuestions.filter((q) => q.subject === subject);

    // 2. Filter by selected lessons (or all if empty)
    const lessonPool = selectedLessons.length > 0
      ? subjectPool.filter((q) => selectedLessons.includes(q.lesson))
      : subjectPool;

    // Helper to pick questions for a specific format
    const pickForFormat = (fmt, count, markVal) => {
      if (count <= 0) return [];

      // Try matching lesson & format
      let matches = lessonPool.filter((q) => q.format === fmt || q.marks === markVal);

      // If difficulty specified and not Mixed, prioritize matching difficulty
      if (difficulty !== "Mixed") {
        const diffMatches = matches.filter((q) => q.difficulty === difficulty);
        if (diffMatches.length > 0) {
          matches = diffMatches;
        }
      }

      // If lesson pool doesn't have enough, look at broader subject pool
      if (matches.length < count) {
        const extraFromSubject = subjectPool.filter(
          (q) => (q.format === fmt || q.marks === markVal) && !matches.includes(q)
        );
        matches = [...matches, ...extraFromSubject];
      }

      // If still not enough, grab other available questions matching marks or format
      if (matches.length < count) {
        const fallback = availableQuestions.filter(
          (q) => (q.format === fmt || q.marks === markVal) && !matches.includes(q)
        );
        matches = [...matches, ...fallback];
      }

      // Take requested count (or repeat if user requests a large test)
      const selected = [];
      for (let i = 0; i < count; i++) {
        if (matches.length > 0) {
          selected.push({
            ...matches[i % matches.length],
            // Append virtual unique ID if repeating
            id: i >= matches.length ? `${matches[i % matches.length].id}_dup_${i}` : matches[i % matches.length].id
          });
        }
      }
      return selected;
    };

    const finalQuestions = [
      ...pickForFormat("mcq", typeCounts.mcqs, 1),
      ...pickForFormat("2m", typeCounts.twoM, 2),
      ...pickForFormat("3m", typeCounts.threeM, 3),
      ...pickForFormat("5m", typeCounts.fiveM, 5)
    ];

    return finalQuestions;
  };

  const handleStart = () => {
    if (totalQuestionCount === 0) return;
    const questions = buildSelectedQuestions();

    onStartQuiz({
      config: {
        subject,
        lessons: selectedLessons,
        difficulty,
        targetMarks,
        calculatedTotalMarks,
        typeCounts,
        totalQuestionCount: questions.length
      },
      questions
    });
  };

  return (
    <div className="max-w-3xl w-full mx-auto py-6 sm:py-10 px-4 animate-in fade-in duration-300 space-y-8">
      {/* Top Header / Progress Breadcrumbs */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[10px] flex items-center justify-center font-bold">
              {step}
            </span>
            <span className="text-slate-700 dark:text-slate-300 font-bold">Step {step} of 4</span>
          </div>

          <div className="flex items-center gap-2">
            {historyCount > 0 && (
              <button
                type="button"
                onClick={onViewHistory}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-border bg-surface text-muted hover:text-ink hover:bg-surface-hover text-xs font-medium transition-colors"
              >
                <History className="w-3.5 h-3.5" />
                <span>History ({historyCount})</span>
              </button>
            )}

            {/* Breadcrumb Indicators */}
            <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
              <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                {subject}
              </span>
              {step >= 2 && (
                <>
                  <span>›</span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {selectedLessons.length === availableLessons.length
                      ? "All Lessons"
                      : `${selectedLessons.length} Lesson${selectedLessons.length === 1 ? "" : "s"}`}
                  </span>
                </>
              )}
              {step >= 3 && (
                <>
                  <span>›</span>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {difficulty} • {targetMarks}M
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-600 transition-all duration-300 rounded-full"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════════════════════
          STEP 1: SELECT SUBJECT
          ══════════════════════════════════════════════════════════════════════════ */}
      {step === 1 && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="space-y-2 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-xs font-medium">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Step 1 — Choose Subject</span>
            </div>
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-slate-900 dark:text-white">
              Which subject do you want to practice?
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Select a subject to tailor questions, units, and marking schemes directly from your syllabus.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {QUIZ_SUBJECTS.map((sub) => {
              const details = SUBJECT_DETAILS[sub] || SUBJECT_DETAILS.Physics;
              const lessonCount = QUIZ_LESSONS[sub] ? QUIZ_LESSONS[sub].length : 0;
              const isSelected = subject === sub;

              return (
                <button
                  key={sub}
                  type="button"
                  data-testid={`subject-card-${sub.toLowerCase().replace(/\s+/g, "-")}`}
                  onClick={() => handleSubjectChange(sub)}
                  className={`group relative p-5 rounded-2xl border text-left transition-all duration-200 hover:shadow-md ${
                    isSelected
                      ? `${details.color} ring-2 ring-indigo-600 dark:ring-indigo-400 shadow-sm`
                      : "bg-surface hover:bg-surface-hover border-border text-slate-800 dark:text-slate-200"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <div className="space-y-1">
                      <span className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded-full ${details.badge}`}>
                        {lessonCount} Lessons Available
                      </span>
                      <h3 className="font-heading font-bold text-base sm:text-lg text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {sub}
                      </h3>
                    </div>
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${
                      isSelected
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:text-indigo-600"
                    }`}>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {details.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════════════
          STEP 2: SELECT LESSONS
          ══════════════════════════════════════════════════════════════════════════ */}
      {step === 2 && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="space-y-2 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-xs font-medium">
              <Layers className="w-3.5 h-3.5" />
              <span>Step 2 — Select Lessons for {subject}</span>
            </div>
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-slate-900 dark:text-white">
              Which lessons do you want to cover?
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Pick one or multiple lessons from {subject} to focus your quiz questions.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center justify-between gap-3 pb-1 border-b border-border/60">
            <span className="text-xs font-semibold text-slate-500">
              {selectedLessons.length} of {availableLessons.length} lessons selected
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={selectAllLessons}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Select All
              </button>
              <span className="text-xs text-slate-300 dark:text-slate-700">•</span>
              <button
                type="button"
                onClick={clearAllLessons}
                className="text-xs font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              >
                Clear All
              </button>
            </div>
          </div>

          {/* Lessons Multi-select List */}
          <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
            {availableLessons.map((lessonName) => {
              const isSelected = selectedLessons.includes(lessonName);

              return (
                <button
                  key={lessonName}
                  type="button"
                  onClick={() => toggleLesson(lessonName)}
                  data-testid={`lesson-card-${lessonName.slice(0, 10).toLowerCase().replace(/[^a-z0-9]/g, "")}`}
                  className={`w-full p-3.5 rounded-xl border text-left flex items-start gap-3.5 transition-all duration-150 ${
                    isSelected
                      ? "bg-indigo-50/50 dark:bg-indigo-950/20 border-indigo-500/80 shadow-xs ring-1 ring-indigo-500/20"
                      : "bg-surface hover:bg-surface-hover border-border text-slate-700 dark:text-slate-300"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                      isSelected
                        ? "bg-indigo-600 border-indigo-600 text-white"
                        : "border-slate-300 dark:border-slate-600 bg-surface"
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5" />}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                      {lessonName}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Targeted question pool and syllabus exercises
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Step Navigation Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-border/80">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 hover:bg-surface-hover transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Subjects</span>
            </button>

            <button
              type="button"
              disabled={selectedLessons.length === 0}
              onClick={() => setStep(3)}
              className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold shadow-md transition-all ${
                selectedLessons.length === 0
                  ? "bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700 text-white active:scale-98"
              }`}
            >
              <span>Next: Difficulty & Marks</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════════════
          STEP 3: SELECT DIFFICULTIES & TOTAL MARKS
          ══════════════════════════════════════════════════════════════════════════ */}
      {step === 3 && (
        <div className="space-y-8 animate-in fade-in duration-200">
          <div className="space-y-2 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-xs font-medium">
              <Gauge className="w-3.5 h-3.5" />
              <span>Step 3 — Difficulty & Total Marks</span>
            </div>
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-slate-900 dark:text-white">
              Choose difficulty and target total marks
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Set the standard difficulty level and the total marks target you want to attempt.
            </p>
          </div>

          {/* 1. Difficulty Selector */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Difficulty Level
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {DIFFICULTIES.map((d) => {
                const isSelected = difficulty === d.value;
                return (
                  <button
                    key={d.value}
                    type="button"
                    onClick={() => setDifficulty(d.value)}
                    data-testid={`diff-${d.value.toLowerCase()}`}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      isSelected
                        ? "bg-indigo-50/50 dark:bg-indigo-950/30 border-indigo-600 ring-1 ring-indigo-600"
                        : "bg-surface hover:bg-surface-hover border-border"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                        {d.label}
                      </span>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-indigo-600" />}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {d.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Total Target Marks */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Target Total Marks
              </label>
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                Selected: {targetMarks} Marks
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {TARGET_MARKS_PRESETS.map((m) => {
                const isSelected = targetMarks === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => {
                      setTargetMarks(m);
                      setCustomMarksInput(String(m));
                    }}
                    className={`py-3 px-4 rounded-xl border text-center transition-all ${
                      isSelected
                        ? "bg-indigo-600 text-white border-indigo-600 font-bold shadow-xs"
                        : "bg-surface hover:bg-surface-hover border-border text-slate-800 dark:text-slate-200 font-semibold"
                    }`}
                  >
                    <span className="text-base">{m} Marks</span>
                  </button>
                );
              })}
            </div>

            {/* Custom Marks Input */}
            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs text-slate-500 shrink-0">Or custom marks:</span>
              <input
                type="number"
                min="5"
                max="100"
                value={customMarksInput}
                onChange={(e) => {
                  setCustomMarksInput(e.target.value);
                  const val = parseInt(e.target.value, 10);
                  if (!isNaN(val) && val > 0) {
                    setTargetMarks(val);
                  }
                }}
                className="w-28 px-3 py-1.5 rounded-lg border border-border bg-surface text-slate-900 dark:text-white text-xs font-bold focus:outline-hidden focus:ring-2 focus:ring-indigo-600"
                placeholder="e.g. 30"
              />
              <span className="text-xs text-slate-400">marks</span>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-border/80">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 hover:bg-surface-hover transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Units</span>
            </button>

            <button
              type="button"
              onClick={() => {
                // Auto-seed question counts preset on advancing to step 4
                applyPresetDistribution("all_mixed");
                setStep(4);
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md active:scale-98 transition-all"
            >
              <span>Next: Question Counts</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════════════════════════════════════
          STEP 4: QUESTION COUNTS ON EACH TYPE (MCQs, 2M, 3M, 5M, ALL MIXED)
          ══════════════════════════════════════════════════════════════════════════ */}
      {step === 4 && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="space-y-2 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-xs font-medium">
              <Calculator className="w-3.5 h-3.5" />
              <span>Step 4 — Question Counts & Marks Distribution</span>
            </div>
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-slate-900 dark:text-white">
              Set question counts for each format
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Customize the counts for MCQs, 2M, 3M, and 5M questions. Marks are calculated in real time.
            </p>
          </div>

          {/* Preset Buttons */}
          <div className="flex items-center gap-2 flex-wrap pb-1">
            <span className="text-xs font-bold text-slate-500 mr-1">Quick Presets:</span>
            <button
              type="button"
              onClick={() => applyPresetDistribution("all_mixed")}
              className="px-3 py-1.5 rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50/50 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-300 text-xs font-bold hover:bg-indigo-100 transition-colors flex items-center gap-1"
            >
              <Zap className="w-3 h-3" />
              All Mixed (Recommended)
            </button>
            <button
              type="button"
              onClick={() => applyPresetDistribution("mcq_only")}
              className="px-3 py-1.5 rounded-lg border border-border bg-surface text-slate-700 dark:text-slate-300 text-xs font-medium hover:bg-surface-hover transition-colors"
            >
              MCQs Only (1M)
            </button>
            <button
              type="button"
              onClick={() => applyPresetDistribution("subjective_focus")}
              className="px-3 py-1.5 rounded-lg border border-border bg-surface text-slate-700 dark:text-slate-300 text-xs font-medium hover:bg-surface-hover transition-colors"
            >
              Subjective Focus (2M/3M/5M)
            </button>
          </div>

          {/* Question Type Rows */}
          <div className="space-y-3">
            {/* MCQs (1 Mark) */}
            <div className="p-4 rounded-xl border border-border bg-surface flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                    MCQs (Multiple Choice)
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-sky-100 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300">
                    1 Mark each
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Concept check and single / multi-option questions
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center border border-border rounded-lg overflow-hidden bg-surface-soft">
                  <button
                    type="button"
                    onClick={() => updateTypeCount("mcqs", -1)}
                    className="p-2 hover:bg-surface text-slate-600 dark:text-slate-300 transition-colors"
                    aria-label="Decrease MCQs count"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-xs font-bold text-slate-900 dark:text-white">
                    {typeCounts.mcqs}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateTypeCount("mcqs", 1)}
                    className="p-2 hover:bg-surface text-slate-600 dark:text-slate-300 transition-colors"
                    aria-label="Increase MCQs count"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-xs font-bold text-indigo-600 w-12 text-right">
                  {typeCounts.mcqs * 1}M
                </span>
              </div>
            </div>

            {/* 2M Short Answer */}
            <div className="p-4 rounded-xl border border-border bg-surface flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                    Short Answer Questions
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300">
                    2 Marks each
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Concise definitions, SI units, and formula substitutions
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center border border-border rounded-lg overflow-hidden bg-surface-soft">
                  <button
                    type="button"
                    onClick={() => updateTypeCount("twoM", -1)}
                    className="p-2 hover:bg-surface text-slate-600 dark:text-slate-300 transition-colors"
                    aria-label="Decrease 2M count"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-xs font-bold text-slate-900 dark:text-white">
                    {typeCounts.twoM}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateTypeCount("twoM", 1)}
                    className="p-2 hover:bg-surface text-slate-600 dark:text-slate-300 transition-colors"
                    aria-label="Increase 2M count"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-xs font-bold text-indigo-600 w-12 text-right">
                  {typeCounts.twoM * 2}M
                </span>
              </div>
            </div>

            {/* 3M Conceptual */}
            <div className="p-4 rounded-xl border border-border bg-surface flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                    Conceptual Questions
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300">
                    3 Marks each
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Derivations, chemical mechanisms, and multi-step reasoning
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center border border-border rounded-lg overflow-hidden bg-surface-soft">
                  <button
                    type="button"
                    onClick={() => updateTypeCount("threeM", -1)}
                    className="p-2 hover:bg-surface text-slate-600 dark:text-slate-300 transition-colors"
                    aria-label="Decrease 3M count"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-xs font-bold text-slate-900 dark:text-white">
                    {typeCounts.threeM}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateTypeCount("threeM", 1)}
                    className="p-2 hover:bg-surface text-slate-600 dark:text-slate-300 transition-colors"
                    aria-label="Increase 3M count"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-xs font-bold text-indigo-600 w-12 text-right">
                  {typeCounts.threeM * 3}M
                </span>
              </div>
            </div>

            {/* 5M Long / Numerical */}
            <div className="p-4 rounded-xl border border-border bg-surface flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                    Long / Numerical Problems
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300">
                    5 Marks each
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Comprehensive derivations, case analysis, and extensive calculations
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center border border-border rounded-lg overflow-hidden bg-surface-soft">
                  <button
                    type="button"
                    onClick={() => updateTypeCount("fiveM", -1)}
                    className="p-2 hover:bg-surface text-slate-600 dark:text-slate-300 transition-colors"
                    aria-label="Decrease 5M count"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-xs font-bold text-slate-900 dark:text-white">
                    {typeCounts.fiveM}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateTypeCount("fiveM", 1)}
                    className="p-2 hover:bg-surface text-slate-600 dark:text-slate-300 transition-colors"
                    aria-label="Increase 5M count"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-xs font-bold text-indigo-600 w-12 text-right">
                  {typeCounts.fiveM * 5}M
                </span>
              </div>
            </div>
          </div>

          {/* Live Calculated Marks Summary Box */}
          <div className="p-5 rounded-2xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                <Calculator className="w-3.5 h-3.5" />
                <span>Live Marks Summary</span>
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 font-mono">
                ({typeCounts.mcqs}×1M) + ({typeCounts.twoM}×2M) + ({typeCounts.threeM}×3M) + ({typeCounts.fiveM}×5M)
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <span className="text-xs text-slate-500 block">Calculated Total</span>
                <span className="text-xl font-heading font-extrabold text-indigo-600 dark:text-indigo-400">
                  {calculatedTotalMarks} <span className="text-xs font-normal text-slate-500">/ {targetMarks} Marks</span>
                </span>
              </div>
              <div className="h-8 w-px bg-indigo-200 dark:bg-indigo-800 hidden sm:block" />
              <div className="text-right">
                <span className="text-xs text-slate-500 block">Questions</span>
                <span className="text-lg font-bold text-slate-800 dark:text-slate-200">
                  {totalQuestionCount} Qs
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Controls: Step 5 (Start) */}
          <div className="flex items-center justify-between pt-4 border-t border-border/80">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 hover:bg-surface-hover transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Marks</span>
            </button>

            <button
              type="button"
              disabled={totalQuestionCount === 0}
              onClick={handleStart}
              data-testid="btn-start-quiz"
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold shadow-md transition-all active:scale-98 ${
                totalQuestionCount === 0
                  ? "bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/20"
              }`}
            >
              <span>Start Quiz ({totalQuestionCount} Questions • {calculatedTotalMarks} Marks)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
