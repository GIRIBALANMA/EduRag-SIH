import React, { useEffect } from "react";

// § 4.7 — Confidence tier badge colours and labels (Architecture doc §7.3)
const CONFIDENCE_CONFIG = {
  high: {
    label: "High Confidence",
    icon: "verified",
    className: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30",
  },
  partial: {
    label: "Partial Match",
    icon: "check_circle",
    className: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30",
  },
  not_found: {
    label: "Not Found",
    icon: "cancel",
    className: "bg-red-500/15 text-red-600 dark:text-red-400 border border-red-500/30",
  },
};

export default function SourceRail({
  sources,
  activeCitationId,
  onSelectCitation
}) {
  useEffect(() => {
    if (!activeCitationId) return;

    // Find card element matching citation ID or number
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
    <aside className="hidden xl:flex w-rail-w flex-col bg-ivory-dim dark:bg-surface-container-low border-l border-line-border dark:border-outline-variant shrink-0 overflow-y-auto h-full">
      <div className="p-5 border-b border-line-border dark:border-outline-variant sticky top-0 bg-ivory-dim/95 dark:bg-surface-container-low/95 backdrop-blur z-10 flex items-center justify-between">
        <h3 className="font-mono font-bold text-xs tracking-wider text-slate dark:text-slate-light flex items-center gap-2 uppercase">
          <span className="material-symbols-outlined text-base text-amber-deep">article</span>
          SOURCE PASSAGES
        </h3>
        <span className="font-mono text-[10px] bg-primary/10 text-primary dark:bg-primary-container dark:text-on-primary px-2 py-0.5 rounded-full font-semibold">
          {sources?.length || 0} Grounded
        </span>
      </div>

      <div className="p-5 flex flex-col gap-5">
        {sources && sources.length > 0 ? (
          sources.map((src) => {
            const isFocused = activeCitationId === src.id || activeCitationId === src.citationNum;
            // § 4.7 — resolve confidence tier (default "partial" for legacy sources)
            const confidenceKey = src.confidence && CONFIDENCE_CONFIG[src.confidence]
              ? src.confidence
              : "partial";
            const conf = CONFIDENCE_CONFIG[confidenceKey];

            return (
              <div
                key={src.id}
                id={`source-card-${src.id}`}
                onClick={() => onSelectCitation(src.id)}
                className={`bg-surface-high-contrast dark:bg-tertiary-container border rounded-xl p-5 shadow-2xs transition-all duration-200 cursor-pointer ${
                  isFocused
                    ? "border-amber-deep ring-2 ring-amber-deep/50 shadow-md scale-[1.02]"
                    : "border-line-border dark:border-outline-variant hover:border-amber-deep/60"
                }`}
              >
                {/* Citation number + page */}
                <div className="flex justify-between items-center mb-3">
                  <span className="inline-flex items-center justify-center bg-amber-deep/15 text-amber-deep font-mono font-bold text-xs px-2 py-1 rounded-md">
                    [{src.citationNum}]
                  </span>
                  <span className="font-mono text-xs text-slate dark:text-slate-light font-medium">
                    {src.page}
                  </span>
                </div>

                {/* § 7.3 — Confidence tier badge */}
                <div className="mb-3">
                  <span className={`inline-flex items-center gap-1 font-mono text-[10px] font-bold px-2 py-0.5 rounded-full ${conf.className}`}>
                    <span className="material-symbols-outlined text-[11px]">{conf.icon}</span>
                    {conf.label}
                    {src.verified === false && (
                      <span className="ml-1 text-red-500 font-bold">· UNVERIFIED</span>
                    )}
                  </span>
                </div>

                {/* Book / textbook title */}
                <h4 className="font-inter text-xs font-bold text-primary dark:text-on-primary mb-1">
                  {src.book}
                </h4>
                {src.author && (
                  <p className="font-mono text-[10px] text-slate dark:text-slate-light mb-1">
                    by {src.author}
                  </p>
                )}

                {/* § 4.7 — Full path display (breadcrumb from content_nodes tree) */}
                {src.fullPathDisplay && (
                  <p className="font-mono text-[9px] text-slate/60 dark:text-slate-light/60 mb-2 leading-tight">
                    {src.fullPathDisplay}
                  </p>
                )}

                {/* Excerpt — verified extractive text */}
                <p className="font-inter text-xs text-slate dark:text-slate-light leading-relaxed border-l-2 border-amber-deep pl-3 italic bg-ivory-dim/40 dark:bg-surface-container/40 py-1.5 pr-1 rounded-r-md">
                  "{src.excerpt}"
                </p>

                {/* Relevance score footer */}
                <div className="mt-3 pt-2 border-t border-line-border/50 dark:border-outline-variant/50 flex justify-between items-center font-mono text-[10px] text-slate dark:text-slate-light">
                  <span>BM25 Relevance:</span>
                  <span className="text-amber-deep font-bold">
                    {(src.relevanceScore * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-10 px-4 text-slate dark:text-slate-light">
            <span className="material-symbols-outlined text-3xl text-slate-light mb-2 block">
              find_in_page
            </span>
            <p className="font-mono text-xs">No citations retrieved yet.</p>
            <p className="font-mono text-[10px] text-slate/60 mt-1">
              Ask a question to retrieve grounded textbook passages.
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}
