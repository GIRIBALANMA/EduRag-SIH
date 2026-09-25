import React, { useState, useRef, useEffect, useMemo } from "react";
import { Send, Loader2 } from "lucide-react";
import StudyFilterModal from "./StudyFilterModal.jsx";

/**
 * ChatComposer
 * Clean, distraction-free prompt capsule with dedicated Study Filter (Year of Study, Subject, Lessons).
 */
export default function ChatComposer({
  courseTitle = "Physics",
  currentCourse,
  courses = [],
  onSelectCourse,
  selectedChapter = "all",
  onSelectChapter,
  isLoading = false,
  onSendMessage = () => {}
}) {
  const [inputText, setInputText] = useState("");
  const textareaRef = useRef(null);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  // Active study scope state
  const [studyScope, setStudyScope] = useState(() => ({
    year: (currentCourse?.grade === "10" || currentCourse?.id?.includes("10")) ? "Class 10th" : "Class 12th",
    subject: currentCourse?.title || courseTitle,
    lesson: selectedChapter || "all"
  }));

  // Keep in sync with props
  useEffect(() => {
    setStudyScope((prev) => ({
      ...prev,
      year: (currentCourse?.grade === "10" || currentCourse?.id?.includes("10")) ? "Class 10th" : prev.year,
      subject: currentCourse?.title || prev.subject,
      lesson: selectedChapter || "all"
    }));
  }, [currentCourse, selectedChapter]);

  // Active filter count: indicates whether lesson is scoped or non-default syllabus is chosen
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (studyScope.lesson && studyScope.lesson !== "all") count += 1;
    if (studyScope.subject) count += 1;
    return count;
  }, [studyScope]);

  const handleApplyScope = ({ year, yearId, subject, lesson }) => {
    setStudyScope({ year, subject, lesson });

    // 1. Switch course if subject or year changed
    if (onSelectCourse && courses.length > 0) {
      const matchedCourse =
        courses.find((c) => {
          const matchSub =
            c.title?.toLowerCase() === subject.toLowerCase() ||
            c.id?.toLowerCase().includes(subject.toLowerCase().slice(0, 3));
          const matchYear = yearId ? (c.grade === yearId || c.id?.includes(yearId)) : true;
          return matchSub && matchYear;
        }) ||
        courses.find(
          (c) =>
            c.title?.toLowerCase() === subject.toLowerCase() ||
            c.id?.toLowerCase().includes(subject.toLowerCase().slice(0, 3))
        );

      if (matchedCourse && matchedCourse.id !== currentCourse?.id) {
        onSelectCourse(matchedCourse);
      }
    }

    // 2. Switch lesson / chapter
    if (onSelectChapter) {
      onSelectChapter(lesson || "all");
    }
  };

  const handleResetScope = () => {
    const defaultYear = (currentCourse?.grade === "10" || currentCourse?.id?.includes("10")) ? "Class 10th" : "Class 12th";
    setStudyScope({
      year: defaultYear,
      subject: currentCourse?.title || "Physics",
      lesson: "all"
    });
    if (onSelectChapter) {
      onSelectChapter("all");
    }
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!inputText.trim() || isLoading) return;
    onSendMessage(inputText);
    setInputText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleTextareaChange = (e) => {
    setInputText(e.target.value);
  };

  return (
    <>
      {/* Bottom Gradient Scrim */}
      <div className="absolute bottom-0 left-0 right-0 h-28 composer-scrim pointer-events-none z-20" />

      {/* Floating Composer Container */}
      <div className="absolute bottom-5 left-0 right-0 px-4 sm:px-6 pointer-events-none z-30">
        <div className="w-full flex items-end justify-center">
          <div className="w-full pointer-events-auto max-w-3xl mx-auto">
            {/* Clean Input Box Capsule */}
            <div className="relative p-2 sm:p-2.5 floating-composer rounded-3xl bg-[#F0F4F9]/90 dark:bg-[#1E1F20]/90 backdrop-blur-md border border-slate-200/80 dark:border-white/10 shadow-lg focus-within:border-indigo-500/50 dark:focus-within:border-indigo-400/50 focus-within:shadow-xl transition-all flex items-center min-h-[58px]">
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 bg-transparent w-full transition-all"
              >
                <textarea
                  ref={textareaRef}
                  rows={1}
                  value={inputText}
                  disabled={isLoading}
                  onChange={handleTextareaChange}
                  onKeyDown={handleKeyDown}
                  placeholder={
                    isLoading
                      ? "EduRAG is formulating your answer... Input is temporarily locked."
                      : `Ask any ${courseTitle} doubt, derivation, formula, or board question...`
                  }
                  className="flex-1 bg-transparent border-0 focus:outline-none text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 resize-none py-2 px-3.5 max-h-32 overflow-y-auto font-sans disabled:opacity-60 leading-relaxed tracking-[0.015em] scrollbar-none"
                  style={{ scrollbarWidth: "none" }}
                />

                {/* Send Button */}
                <button
                  type="submit"
                  disabled={!inputText.trim() || isLoading}
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0 transition-all ${
                    isLoading
                      ? "bg-slate-200 dark:bg-white/10 text-slate-500 cursor-not-allowed"
                      : !inputText.trim()
                      ? "bg-black/5 dark:bg-white/10 text-slate-400 dark:text-slate-500 cursor-not-allowed"
                      : "bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer shadow-sm hover:scale-105 active:scale-95"
                  }`}
                  title={isLoading ? "Formulating answer..." : "Send Doubt"}
                  aria-label="Send Doubt"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin text-indigo-600 dark:text-indigo-400" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </button>
              </form>

              {/* Bottom FILTER Button Pill (Positioned at bottom, no icon, text "FILTER") */}
              <button
                type="button"
                onClick={() => setIsFilterModalOpen(true)}
                className="absolute -bottom-3.5 left-6 px-3 py-0.5 rounded-full bg-white dark:bg-[#1E1F20] border border-slate-200/90 dark:border-white/15 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white text-[11px] font-semibold tracking-wider uppercase shadow-md cursor-pointer hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5 z-10 select-none"
                title="Filter Year of Study, Subject & Lessons"
                aria-label="Filter Scope"
              >
                <span>FILTER</span>
                {activeFilterCount > 0 && (
                  <span className="w-4 h-4 rounded-full bg-indigo-600 text-white text-[10px] flex items-center justify-center font-bold">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated Study Filter Modal: Year of Study, Subject, then Lessons */}
      <StudyFilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        currentCourse={currentCourse}
        courses={courses}
        selectedChapter={selectedChapter}
        onApplyScope={handleApplyScope}
        onResetScope={handleResetScope}
      />
    </>
  );
}
