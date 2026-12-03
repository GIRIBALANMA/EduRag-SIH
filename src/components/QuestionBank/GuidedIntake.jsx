import React, { useState } from "react";
import { Calendar, Award, BookOpen, ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

const YEARS = [
  { value: "2024", label: "2024", desc: "Latest examination session" },
  { value: "2023", label: "2023", desc: "Previous year papers" },
  { value: "2022", label: "2022", desc: "Term 1 & Term 2 syllabus" },
  { value: "2021", label: "2021", desc: "Special assessment scheme" },
  { value: "2020", label: "2020", desc: "Standard 10-year bank" },
  { value: "All", label: "All Years", desc: "Browse across 2020–2024" }
];

const EXAM_TYPES = [
  { value: "Board Exam", label: "Board Examination", desc: "Official final theory papers" },
  { value: "Sample Paper", label: "Sample Paper", desc: "Official sample question papers" },
  { value: "Unit Test", label: "Unit Test", desc: "Periodic chapter-wise evaluations" },
  { value: "Competitive Prep", label: "Competitive Prep", desc: "High-order thinking questions" },
  { value: "All", label: "All Exam Types", desc: "Include all formats" }
];

const SUBJECTS = [
  {
    value: "Physics",
    label: "Physics",
    color: "border-sky-300 dark:border-sky-700 hover:border-sky-500 bg-sky-50/40 dark:bg-sky-950/20 text-sky-800 dark:text-sky-300",
    badge: "text-sky-600 dark:text-sky-400 bg-sky-100 dark:bg-sky-900/50",
    desc: "Electrostatics, Magnetism, Optics & Modern Physics"
  },
  {
    value: "Chemistry",
    label: "Chemistry",
    color: "border-emerald-300 dark:border-emerald-700 hover:border-emerald-500 bg-emerald-50/40 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-300",
    badge: "text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/50",
    desc: "Solutions, Electrochemistry, Kinetics & Organic"
  },
  {
    value: "Mathematics",
    label: "Mathematics",
    color: "border-purple-300 dark:border-purple-700 hover:border-purple-500 bg-purple-50/40 dark:bg-purple-950/20 text-purple-800 dark:text-purple-300",
    badge: "text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/50",
    desc: "Calculus, 3D Geometry, Vectors & Probability"
  },
  {
    value: "Computer Science",
    label: "Computer Science",
    color: "border-amber-300 dark:border-amber-700 hover:border-amber-500 bg-amber-50/40 dark:bg-amber-950/20 text-amber-800 dark:text-amber-300",
    badge: "text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/50",
    desc: "Python Programming, SQL & Computer Networks"
  },
  {
    value: "Biology",
    label: "Biology",
    color: "border-rose-300 dark:border-rose-700 hover:border-rose-500 bg-rose-50/40 dark:bg-rose-950/20 text-rose-800 dark:text-rose-300",
    badge: "text-rose-600 dark:text-rose-400 bg-rose-100 dark:bg-rose-900/50",
    desc: "Genetics, Lac Operon, Evolution & Biotechnology"
  }
];

/**
 * GuidedIntake
 * Sequential 3-step question flow to find matching questions:
 * 1. Examination Year
 * 2. Exam Type
 * 3. Pick Subject
 */
export default function GuidedIntake({ onComplete }) {
  const [step, setStep] = useState(1);
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedExamType, setSelectedExamType] = useState("");

  const handleYearSelect = (year) => {
    setSelectedYear(year);
    setStep(2);
  };

  const handleExamTypeSelect = (type) => {
    setSelectedExamType(type);
    setStep(3);
  };

  const handleSubjectSelect = (subject) => {
    onComplete({
      year: selectedYear === "All" ? [] : [selectedYear],
      examType: selectedExamType === "All" ? [] : [selectedExamType],
      subject: subject === "All" ? [] : [subject]
    });
  };

  return (
    <div className="max-w-2xl w-full mx-auto py-6 sm:py-12 px-4 animate-fade-in space-y-8">
      {/* Progress & Breadcrumbs */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[10px] flex items-center justify-center font-bold">
              {step}
            </span>
            <span>Step {step} of 3</span>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
            {selectedYear && (
              <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                {selectedYear}
              </span>
            )}
            {selectedExamType && (
              <>
                <span>›</span>
                <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {selectedExamType}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-600 transition-all duration-300 rounded-full"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      {/* STEP 1: EXAMINATION YEAR */}
      {step === 1 && (
        <div className="space-y-6 animate-fade-in">
          <div className="space-y-2 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-xs font-medium">
              <Calendar className="w-3.5 h-3.5" />
              <span>Step 1 — Target Year</span>
            </div>
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-slate-900 dark:text-white">
              Which examination year are you practicing for?
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Select a specific examination year to focus on official question patterns.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {YEARS.map((y) => (
              <button
                key={y.value}
                type="button"
                onClick={() => handleYearSelect(y.value)}
                className="group p-4 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-md transition-all text-left cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <span className="font-heading font-bold text-lg text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {y.label}
                  </span>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">
                    {y.desc}
                  </p>
                </div>
                <div className="mt-3 flex justify-end">
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 2: EXAM TYPE */}
      {step === 2 && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Year</span>
            </button>
          </div>

          <div className="space-y-2 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-xs font-medium">
              <Award className="w-3.5 h-3.5" />
              <span>Step 2 — Examination Format</span>
            </div>
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-slate-900 dark:text-white">
              What type of paper do you want to explore?
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Filter by final board exams, official sample papers, or unit tests.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {EXAM_TYPES.map((et) => (
              <button
                key={et.value}
                type="button"
                onClick={() => handleExamTypeSelect(et.value)}
                className="group p-4 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-md transition-all text-left cursor-pointer flex items-center justify-between"
              >
                <div className="space-y-1">
                  <span className="font-heading font-semibold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {et.label}
                  </span>
                  <p className="text-xs text-slate-400">
                    {et.desc}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* STEP 3: PICK SUBJECT */}
      {step === 3 && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Exam Type</span>
            </button>
          </div>

          <div className="space-y-2 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-xs font-medium">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Step 3 — Subject Selection</span>
            </div>
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-slate-900 dark:text-white">
              Pick your subject to view matched questions
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Matching questions will be displayed immediately.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {SUBJECTS.map((s) => (
              <button
                key={s.value}
                type="button"
                onClick={() => handleSubjectSelect(s.value)}
                className={`group p-4 rounded-xl border ${s.color} hover:shadow-md transition-all text-left cursor-pointer flex flex-col justify-between`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-base">
                      {s.label}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${s.badge}`}>
                      CBSE Grade 12
                    </span>
                  </div>
                  <p className="text-xs opacity-80 leading-relaxed">
                    {s.desc}
                  </p>
                </div>

                <div className="mt-4 pt-2 border-t border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between text-xs font-semibold">
                  <span>View Questions</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>

          {/* Option for All Subjects */}
          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={() => handleSubjectSelect("All")}
              className="text-xs font-medium text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors underline cursor-pointer"
            >
              Or show questions across all subjects
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
