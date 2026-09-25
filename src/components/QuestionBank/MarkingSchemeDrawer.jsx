import React from "react";
import { MessageSquare } from "lucide-react";

/**
 * MarkingSchemeDrawer
 * Expandable panel showing CBSE marking scheme, NCERT reference,
 * and an "Explain in Study Room" CTA.
 */
export default function MarkingSchemeDrawer({
  question,
  onAskInChat = () => {}
}) {
  const q = question;

  return (
    <div className="p-5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/40 space-y-3 animate-entrance">
      {/* Header: label + NCERT ref */}
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span className="font-medium text-slate-700 dark:text-slate-300">
          Official CBSE Marking Scheme
        </span>
        <span className="font-mono text-[11px] text-slate-400">
          {q.ncertReference}
        </span>
      </div>

      {/* Solution body */}
      <div className="p-4 rounded-lg bg-white dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
        {q.solutionSummary}
      </div>

      {/* CTA */}
      <div className="flex justify-end pt-1">
        <button
          onClick={() => onAskInChat(q.question, q.subject)}
          className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 flex items-center gap-1.5 cursor-pointer transition-colors"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Explain in Study Room</span>
        </button>
      </div>
    </div>
  );
}
