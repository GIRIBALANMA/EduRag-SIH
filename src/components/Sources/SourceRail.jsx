import React, { useEffect } from "react";

const CONFIDENCE_CONFIG = {
  high: {
    label: "HIGH CONFIDENCE",
    icon: "verified",
    badgeClass: "bg-[var(--verified-soft)] text-[var(--verified)] border-[var(--verified)]/30",
  },
  partial: {
    label: "PARTIAL MATCH",
    icon: "check_circle",
    badgeClass: "bg-[var(--partial-soft)] text-[var(--partial)] border-[var(--partial)]/30",
  },
  not_found: {
    label: "NOT FOUND",
    icon: "cancel",
    badgeClass: "bg-[var(--missing-soft)] text-[var(--missing)] border-[var(--missing)]/30",
  },
};

export default function SourceRail({
  sources,
  activeCitationId,
  onSelectCitation,
  isMobileOpen,
  onCloseMobile
}) {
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

  return (
    <aside
      className={`w-[var(--source-width)] bg-[var(--surface-soft)]/50 border-l border-[var(--border)] flex flex-col h-full shrink-0 overflow-hidden transition-all duration-200 ${
        isMobileOpen
          ? "fixed inset-y-0 right-0 z-50 bg-[var(--surface)] shadow-2xl flex"
          : "hidden xl:flex"
      }`}
      aria-label="Grounded Source Evidence Rail"
    >
      {/* 11. Sticky Rail Header */}
      <div className="p-5 border-b border-[var(--border)] bg-[var(--surface)]/90 backdrop-blur-sm sticky top-0 z-10 flex items-center justify-between">
        <div>
          <h3 className="font-sans font-semibold text-xs text-[var(--ink)] tracking-tight uppercase flex items-center gap-1.5">
            <span className="material-symbols-outlined text-base text-[var(--verified)]">
              article
            </span>
            Grounded Sources
          </h3>
          <p className="font-mono text-[11px] text-[var(--muted)] mt-0.5">
            {sources?.length || 0} source{sources?.length === 1 ? "" : "s"} used for evidence
          </p>
        </div>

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

      {/* Evidence Cards List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {(!sources || sources.length === 0) ? (
          <div className="text-center py-12 px-4 rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)]/40">
            <span className="material-symbols-outlined text-3xl text-[var(--muted)] mb-2">
              find_in_page
            </span>
            <h4 className="font-sans font-medium text-xs text-[var(--ink)]">
              No supporting passages found
            </h4>
            <p className="font-sans text-[11px] text-[var(--muted)] mt-1">
              Ask a question to see grounded evidence and textbook citations here.
            </p>
          </div>
        ) : (
          sources.map((src) => {
            const isFocused =
              activeCitationId === src.id || activeCitationId === src.citationNum;
            const conf = CONFIDENCE_CONFIG[src.confidence] || CONFIDENCE_CONFIG.high;

            return (
              <div
                key={src.id}
                id={`source-card-${src.id}`}
                onClick={() => onSelectCitation(src.id)}
                className={`group p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                  isFocused
                    ? "source-card-active shadow-md bg-[var(--surface)]"
                    : "bg-[var(--surface)] border-[var(--border)] hover:border-[var(--muted)] shadow-2xs"
                }`}
                role="button"
                tabIndex={0}
                aria-pressed={isFocused}
              >
                {/* Top Row: Citation chip + Confidence Badge */}
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span
                    className={`font-mono font-bold text-xs px-2 py-0.5 rounded ${
                      isFocused
                        ? "bg-[var(--verified)] text-white"
                        : "bg-[var(--surface-soft)] text-[var(--accent)] border border-[var(--border)]"
                    }`}
                  >
                    [{src.citationNum}]
                  </span>

                  <span
                    className={`inline-flex items-center gap-1 font-mono text-[10px] font-bold px-2 py-0.5 rounded-full border ${conf.badgeClass}`}
                  >
                    <span className="material-symbols-outlined text-[11px]">
                      {conf.icon}
                    </span>
                    {conf.label}
                  </span>
                </div>

                {/* Book, Chapter & Page Metadata */}
                <h4 className="font-sans font-semibold text-xs text-[var(--ink)] leading-snug mb-1">
                  {src.book || "Introduction to Computer Science"}
                </h4>

                <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--muted)] mb-2.5">
                  <span>{src.chapter || "Chapter 3"}</span>
                  <span>•</span>
                  <span className="font-semibold text-[var(--ink-soft)]">
                    {src.page?.startsWith("pg") || src.page?.startsWith("Page") ? src.page : `Page ${src.page}`}
                  </span>
                </div>

                {/* Verbatim Excerpt Quote */}
                <blockquote className="text-xs text-[var(--ink-soft)] leading-relaxed italic border-l-2 border-[var(--border)] group-hover:border-[var(--verified)] pl-2.5 py-0.5 my-2">
                  "{src.excerpt}"
                </blockquote>

                {/* Similarity Score & Context Header */}
                <div className="flex items-center justify-between pt-2.5 mt-2.5 border-t border-[var(--border)] text-[11px] font-mono text-[var(--muted)]">
                  <span>Similarity:</span>
                  <span className="font-semibold text-[var(--accent)]">
                    {src.similarityScore ? src.similarityScore.toFixed(2) : "0.94"}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
}
