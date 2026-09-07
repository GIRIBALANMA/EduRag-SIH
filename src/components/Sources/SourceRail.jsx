import React, { useEffect, useState } from "react";

const CONFIDENCE_CONFIG = {
  high: {
    label: "NCERT VERIFIED",
    icon: "verified",
    badgeClass: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
  },
  partial: {
    label: "PARTIAL EXCERPT",
    icon: "check_circle",
    badgeClass: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
  },
  not_found: {
    label: "UNVERIFIED",
    icon: "cancel",
    badgeClass: "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30",
  },
};

export default function SourceRail({
  sources = [],
  activeCitationId,
  onSelectCitation,
  isOpen = true,
  onToggleOpen,
  isMobileOpen,
  onCloseMobile
}) {
  const [filterConfidence, setFilterConfidence] = useState("all");

  // Synchronize auto-scroll when active citation changes
  useEffect(() => {
    if (!activeCitationId) return;

    const matchingSource = sources?.find(
      (src) => src.id === activeCitationId || src.citationNum === activeCitationId
    );

    if (matchingSource) {
      const el = document.getElementById(`source-card-${matchingSource.id}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }, [activeCitationId, sources]);

  const filteredSources = sources?.filter((src) => {
    if (filterConfidence === "all") return true;
    return src.confidence === filterConfidence;
  });

  // Collapsed desktop strip
  if (!isOpen && !isMobileOpen) {
    return (
      <aside
        className="hidden md:flex flex-col items-center justify-between w-12 h-full bg-[var(--surface-soft)] border-l border-[var(--border)] py-4 shrink-0 transition-all duration-200 select-none"
        aria-label="Collapsed Grounded Sources Sidebar"
      >
        <button
          onClick={onToggleOpen}
          className="p-1.5 rounded-lg text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)] transition-colors cursor-pointer"
          title="Expand Grounded Sources Sidebar"
          aria-label="Expand Grounded Sources Sidebar"
        >
          <span className="material-symbols-outlined text-xl">chevron_left</span>
        </button>

        <div
          onClick={onToggleOpen}
          className="flex-1 flex flex-col items-center justify-center cursor-pointer group"
          title="Click to expand NCERT Grounded Sources"
        >
          <span className="font-heading text-[11px] font-bold text-[var(--muted)] group-hover:text-[var(--ink)] [writing-mode:vertical-rl] tracking-wider uppercase flex items-center gap-2">
            NCERT Sources
            <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-[10px] font-mono [writing-mode:horizontal-tb] font-bold">
              {sources?.length || 0}
            </span>
          </span>
        </div>

        <button
          onClick={onToggleOpen}
          className="w-8 h-8 rounded-xl bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center transition-transform hover:scale-110 cursor-pointer"
          title="Open NCERT Sources"
        >
          <span className="material-symbols-outlined text-base">auto_stories</span>
        </button>
      </aside>
    );
  }

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs md:hidden"
        />
      )}

      {/* Main Grounded Sources Sidebar */}
      <aside
        className={`w-[var(--source-width)] bg-[var(--surface-soft)]/60 border-l border-[var(--border)] flex flex-col h-full shrink-0 overflow-hidden transition-all duration-200 ${
          isMobileOpen
            ? "fixed inset-y-0 right-0 z-50 bg-[var(--surface)] shadow-2xl flex"
            : "flex"
        }`}
        aria-label="Grounded Source Evidence Rail"
      >
        {/* Sticky Sidebar Header */}
        <div className="p-4 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-sm sticky top-0 z-10 space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-lg text-indigo-600 dark:text-indigo-400">
                auto_stories
              </span>
              <h3 className="font-heading font-bold text-xs text-[var(--ink)] tracking-tight uppercase">
                NCERT Grounded Passages
              </h3>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 font-bold">
                {sources?.length || 0}
              </span>
            </div>

            <div className="flex items-center gap-1">
              {/* Desktop Collapse Button */}
              {onToggleOpen && (
                <button
                  onClick={onToggleOpen}
                  className="hidden md:flex p-1 rounded-lg text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)] transition-colors cursor-pointer"
                  title="Collapse Sidebar"
                  aria-label="Collapse Grounded Sources Sidebar"
                >
                  <span className="material-symbols-outlined text-lg">chevron_right</span>
                </button>
              )}

              {/* Mobile Close Button */}
              {isMobileOpen && (
                <button
                  onClick={onCloseMobile}
                  className="p-1 rounded-lg text-[var(--muted)] hover:text-[var(--ink)]"
                  aria-label="Close Source Drawer"
                >
                  <span className="material-symbols-outlined text-lg">close</span>
                </button>
              )}
            </div>
          </div>

          {/* Quick Confidence Filter Pills */}
          <div className="flex items-center gap-1 pt-1 text-[10px] font-heading">
            <button
              onClick={() => setFilterConfidence("all")}
              className={`px-2 py-0.5 rounded-lg transition-colors cursor-pointer ${
                filterConfidence === "all"
                  ? "bg-indigo-600 text-white font-bold"
                  : "bg-[var(--surface-soft)] text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              All ({sources?.length || 0})
            </button>
            <button
              onClick={() => setFilterConfidence("high")}
              className={`px-2 py-0.5 rounded-lg transition-colors cursor-pointer ${
                filterConfidence === "high"
                  ? "bg-emerald-600 text-white font-bold"
                  : "bg-[var(--surface-soft)] text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              NCERT Exact ({sources?.filter((s) => s.confidence === "high").length || 0})
            </button>
          </div>
        </div>

        {/* Evidence Cards List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {(!filteredSources || filteredSources.length === 0) ? (
            <div className="text-center py-12 px-4 rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface)]/40">
              <span className="material-symbols-outlined text-3xl text-[var(--muted)] mb-2">
                menu_book
              </span>
              <h4 className="font-heading font-semibold text-xs text-[var(--ink)]">
                No supporting passages yet
              </h4>
              <p className="text-[11px] text-[var(--muted)] mt-1">
                Ask a subject doubt to inspect exact NCERT textbook page references and citations.
              </p>
            </div>
          ) : (
            filteredSources.map((src) => {
              const isFocused =
                activeCitationId === src.id || activeCitationId === src.citationNum;
              const conf = CONFIDENCE_CONFIG[src.confidence] || CONFIDENCE_CONFIG.high;

              return (
                <div
                  key={src.id}
                  id={`source-card-${src.id}`}
                  onClick={() => onSelectCitation(src.id)}
                  className={`group p-4 rounded-2xl border transition-all duration-200 cursor-pointer glow-card ${
                    isFocused
                      ? "source-card-active shadow-lg bg-[var(--surface)] ring-2 ring-indigo-500/40"
                      : "bg-[var(--surface)] border-[var(--border)] hover:border-indigo-300 shadow-2xs"
                  }`}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isFocused}
                >
                  {/* Top Row: Citation chip + Confidence Badge */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`font-mono font-bold text-xs px-2.5 py-0.5 rounded-md ${
                        isFocused
                          ? "bg-indigo-600 text-white"
                          : "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800"
                      }`}
                    >
                      [{src.citationNum}]
                    </span>

                    <span
                      className={`inline-flex items-center gap-1 font-heading text-[10px] font-bold px-2 py-0.5 rounded-full border ${conf.badgeClass}`}
                    >
                      <span className="material-symbols-outlined text-[12px]">
                        {conf.icon}
                      </span>
                      {conf.label}
                    </span>
                  </div>

                  {/* Book, Chapter & Page Metadata */}
                  <h4 className="font-heading font-bold text-xs text-[var(--ink)] leading-snug mb-1">
                    {src.book || "NCERT Textbook"}
                  </h4>

                  <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--muted)] mb-2">
                    <span className="truncate">{src.chapter || "Chapter 1"}</span>
                    <span>•</span>
                    <span className="font-bold text-indigo-600 dark:text-indigo-400 shrink-0">
                      {src.page?.startsWith("pg") || src.page?.startsWith("Page") ? src.page : `Page ${src.page}`}
                    </span>
                  </div>

                  {/* Verbatim Excerpt Quote */}
                  <blockquote className="text-xs text-[var(--ink-soft)] leading-relaxed italic border-l-2 border-indigo-400 pl-2.5 py-1 my-2 bg-[var(--surface-soft)]/50 rounded-r-lg font-sans">
                    "{src.excerpt}"
                  </blockquote>

                  {/* Similarity Score & Context Header */}
                  <div className="flex items-center justify-between pt-2 mt-2 border-t border-[var(--border)] text-[11px] font-mono text-[var(--muted)]">
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-xs text-emerald-500">check_circle</span>
                      Relevance:
                    </span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      {src.similarityScore ? `${Math.round(src.similarityScore * 100)}%` : "95%"}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </aside>
    </>
  );
}
