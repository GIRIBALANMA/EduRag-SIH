import React from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

/**
 * QuestionCard
 * Displays one question row — metadata strip + question text, with expand toggle.
 * Delegates expanded content (marking scheme) to MarkingSchemeDrawer via children.
 */
export default function QuestionCard({
  question,
  isExpanded = false,
  onToggle = () => {},
  children
}) {
  const q = question;

  return (
    <div className="card-flat rounded-xl overflow-hidden transition-all">
      {/* Question Header — clickable to expand */}
      <div
        onClick={() => onToggle(q.id)}
        className="p-5 flex items-start justify-between gap-4 cursor-pointer hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors"
      >
        <div className="space-y-2 flex-1">
          {/* Metadata strip */}
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-mono text-indigo-600 dark:text-indigo-400 font-medium">
              {q.year}
            </span>
            <span>•</span>
            <span className="font-medium text-slate-700 dark:text-slate-300">
              {q.marksType}
            </span>
            <span>•</span>
            <span>{q.subject}</span>
            <span>•</span>
            <span className="text-slate-400">{q.chapter}</span>
          </div>

          {/* Question text */}
          <h2 className="font-heading font-medium text-sm text-slate-900 dark:text-white leading-relaxed">
            {q.question}
          </h2>
        </div>

        <button
          className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white shrink-0 mt-1"
          aria-label="Toggle Solution"
        >
          {isExpanded ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Expanded content slot */}
      {isExpanded && children}
    </div>
  );
}
