import React from "react";
import { PlayCircle, History, Flame, Zap, ArrowRight, BookOpen, FileQuestion } from "lucide-react";

/**
 * SmartEntryPanel
 * Zero-config smart entry rendered in the initial unfiltered state.
 * Contains: Continue, Recents, Trending, and Quick filter shortcuts.
 */
export default function SmartEntryPanel({
  smartEntry = {},
  onSelectShortcut,
  onOpenRecent,
  onOpenTrending,
  onResumeSession
}) {
  const { continueFrom, recents = [], trending = [], quickShortcuts = [] } = smartEntry;

  return (
    <div className="space-y-6 pb-6 animate-fade-in">
      {/* 1. Continue Section (If session exists) */}
      {continueFrom && (
        <div className="bg-gradient-to-r from-indigo-50/90 via-white to-sky-50/70 dark:from-indigo-950/40 dark:via-slate-900 dark:to-sky-950/30 rounded-2xl border border-indigo-200/80 dark:border-indigo-800/80 p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-100/70 dark:bg-indigo-900/60 px-2 py-0.5 rounded-md">
                <PlayCircle className="w-3 h-3" /> Continue Session
              </span>
              <span className="text-xs text-slate-400 dark:text-slate-500">
                Last viewed {continueFrom.lastAccessed}
              </span>
            </div>

            <h2 className="font-heading font-semibold text-base sm:text-lg text-slate-900 dark:text-white">
              {continueFrom.title}
            </h2>

            <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 pt-1">
              <span>{continueFrom.subject}</span>
              <span>•</span>
              <span>
                Progress: <strong className="text-slate-700 dark:text-slate-200">{continueFrom.completedCount} / {continueFrom.totalCount}</strong> questions reviewed
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onResumeSession(continueFrom)}
            className="shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition-all hover:translate-x-0.5 cursor-pointer"
          >
            <span>Resume Paper</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 2. Quick Filter Shortcuts */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <span>Quick Filter Shortcuts</span>
          </div>
          <span className="text-[11px] text-slate-400">1-click jump into high-yield collections</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {quickShortcuts.map((sc, idx) => (
            <button
              key={`sc-${idx}`}
              type="button"
              onClick={() => onSelectShortcut(sc)}
              className="group p-3.5 text-left bg-white dark:bg-slate-900 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/30 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700/80 transition-all shadow-2xs hover:shadow-xs flex flex-col justify-between cursor-pointer"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-heading font-semibold text-xs sm:text-sm text-slate-800 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {sc.label}
                </span>
                {sc.badge && (
                  <span className="shrink-0 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                    {sc.badge}
                  </span>
                )}
              </div>

              <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
                <span className="line-clamp-1">{sc.description}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-0.5 transition-all shrink-0 ml-1" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Recent Section */}
      {recents.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <History className="w-3.5 h-3.5 text-indigo-500" />
            <span>Recently Viewed Questions & Papers</span>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
            {recents.map((item) => (
              <button
                key={`recent-${item.id}`}
                type="button"
                onClick={() => onOpenRecent(item)}
                className="group shrink-0 w-64 p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-xs transition-all text-left flex flex-col justify-between cursor-pointer"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">
                      {item.subject}
                    </span>
                    <span className="flex items-center gap-1 text-slate-400">
                      {item.type === "paper" ? (
                        <BookOpen className="w-3 h-3" />
                      ) : (
                        <FileQuestion className="w-3 h-3" />
                      )}
                      {item.year}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-800 dark:text-slate-200 line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {item.title}
                  </p>
                </div>

                <span className="mt-3 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-0.5">
                  Reopen <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 4. Trending Section */}
      {trending.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            <span>Trending This Week</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {trending.map((item) => (
              <div
                key={`trending-${item.id}`}
                onClick={() => onOpenTrending(item)}
                className="group p-3.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-amber-300 dark:hover:border-amber-700/80 hover:shadow-xs transition-all text-left flex items-start justify-between gap-3 cursor-pointer"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="font-bold text-amber-600 dark:text-amber-400">
                      {item.subject}
                    </span>
                    <span className="text-slate-400">•</span>
                    <span className="text-slate-400">{item.attemptsCount}</span>
                  </div>
                  <p className="text-xs font-medium text-slate-800 dark:text-slate-200 line-clamp-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                    {item.title}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-amber-500 group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Zero-Config Prompt */}
      <div className="text-center py-3 text-xs text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-800/80">
        💡 <em>Or start by picking a subject from the filter rail on the left.</em>
      </div>
    </div>
  );
}
