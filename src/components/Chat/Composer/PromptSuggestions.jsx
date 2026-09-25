import React from "react";
import { Sparkles } from "lucide-react";

/**
 * PromptSuggestions
 * Empty state suggestion chips encouraging high-yield syllabus inquiries.
 */
export default function PromptSuggestions({
  courseTitle = "Chemistry",
  onSelectSuggestion = () => {}
}) {
  const suggestions = [
    {
      label: "Formula Sheet",
      query: `Provide high-yield NCERT formulas for ${courseTitle}`
    },
    {
      label: "Aldol Mechanism",
      query: "Explain Aldol Condensation with reaction mechanism and conditions for Class 12 Boards."
    },
    {
      label: "Lenz's Law & Energy",
      query: "State Lenz's law and explain why it is a consequence of conservation of energy."
    },
    {
      label: "Integration by Parts",
      query: "What is Integration by Parts formula, ILATE rule, and evaluate ∫ x · sin(x) dx?"
    }
  ];

  return (
    <div className="py-12 max-w-xl mx-auto text-center space-y-6 animate-entrance">
      <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-white/10 text-indigo-600 dark:text-[#A5B4FC] flex items-center justify-center mx-auto shadow-xs border-0">
        <Sparkles className="w-6 h-6" />
      </div>
      <div className="space-y-1.5">
        <h3 className="font-heading font-semibold text-lg text-slate-900 dark:text-white">
          Ask a doubt grounded in NCERT
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
          Type any textbook derivation, board exam numerical, or syllabus concept to get step-by-step marking answers with verbatim citations.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left pt-2">
        {suggestions.map((sugg, i) => (
          <button
            key={i}
            onClick={() => onSelectSuggestion(sugg.query)}
            className="p-3.5 rounded-2xl bg-slate-50/80 dark:bg-[#1f1f1f] hover:bg-indigo-50/60 dark:hover:bg-indigo-950/30 transition-all text-xs text-slate-700 dark:text-slate-300 flex items-center justify-between group cursor-pointer border-0 shadow-2xs"
          >
            <span className="font-medium text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-[#A5B4FC] transition-colors">
              {sugg.label}
            </span>
            <span className="text-[10px] text-slate-400 group-hover:translate-x-0.5 transition-transform">
              →
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
