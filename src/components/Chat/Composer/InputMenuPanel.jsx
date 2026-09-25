import React from "react";
import { BookOpen, MessageSquare, Sparkles, FileQuestion, Archive, X } from "lucide-react";

export const DEFAULT_NAV_ITEMS = [
  {
    id: "library",
    label: "Materials",
    icon: BookOpen,
    bg: "bg-blue-500/10 dark:bg-blue-500/20",
    iconColor: "text-blue-600 dark:text-blue-400"
  },
  {
    id: "active-course",
    label: "Study",
    icon: MessageSquare,
    bg: "bg-emerald-500/10 dark:bg-emerald-500/20",
    iconColor: "text-emerald-600 dark:text-emerald-400"
  },
  {
    id: "quiz",
    label: "Quiz",
    icon: Sparkles,
    bg: "bg-amber-500/10 dark:bg-amber-500/20",
    iconColor: "text-amber-600 dark:text-amber-400"
  },
  {
    id: "pyqs",
    label: "PYQs",
    icon: FileQuestion,
    bg: "bg-purple-500/10 dark:bg-purple-500/20",
    iconColor: "text-purple-600 dark:text-purple-400"
  },
  {
    id: "archive",
    label: "Archive",
    icon: Archive,
    bg: "bg-rose-500/10 dark:bg-rose-500/20",
    iconColor: "text-rose-600 dark:text-rose-400"
  }
];

/**
 * InputMenuPanel
 * The 5-item transforming menu panel inside the chat input box.
 * Locked to exact h-12 (48px) for zero-variance transition.
 */
export default function InputMenuPanel({
  activeTab,
  onNavigateTab,
  onOpenQuiz,
  onClose,
  items = DEFAULT_NAV_ITEMS
}) {
  return (
    <div
      data-testid="input-menu-panel"
      className="flex items-center justify-between gap-1 sm:gap-2 px-1 w-full h-12 overflow-hidden animate-in fade-in duration-200"
    >
      <div className="flex items-center gap-1.5 sm:gap-2 flex-1 justify-around overflow-x-auto py-0.5 no-scrollbar">
        {items.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              data-testid={`menu-btn-${item.id}`}
              onClick={() => {
                if (onNavigateTab) {
                  onNavigateTab(item.id);
                } else if (item.id === "quiz" && onOpenQuiz) {
                  onOpenQuiz();
                }
                onClose();
              }}
              className={`group flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 h-9 rounded-xl transition-all cursor-pointer shrink-0 whitespace-nowrap ${
                isActive
                  ? "bg-indigo-50/80 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-500/70 dark:border-indigo-400 shadow-xs ring-1 ring-indigo-500/20 font-bold"
                  : "bg-slate-100/80 dark:bg-white/5 hover:bg-slate-200/80 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 border border-transparent"
              }`}
              title={`Navigate to ${item.label}`}
            >
              <span
                className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-110 ${
                  isActive
                    ? "bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300"
                    : item.bg + " " + item.iconColor
                }`}
              >
                <item.icon className="w-3.5 h-3.5" />
              </span>
              <span className="text-xs font-semibold tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Close / Return to Input Button */}
      <button
        type="button"
        data-testid="btn-close-input-menu"
        onClick={onClose}
        className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-all cursor-pointer border-0"
        title="Close menu & return to input"
        aria-label="Close menu"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
