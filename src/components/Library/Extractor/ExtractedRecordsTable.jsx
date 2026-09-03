import React from "react";

export default function ExtractedRecordsTable({
  results,
  activeResultRecord,
  setActiveResultRecord,
  onImportToCourse,
  onUndoLastImport
}) {
  if (!results || results.length === 0) {
    return (
      <div className="p-8 text-center bg-surface-high-contrast dark:bg-tertiary-container rounded-2xl border border-line-border dark:border-outline-variant text-slate dark:text-slate-light">
        <span className="material-symbols-outlined text-4xl text-slate-400 mb-2">dataset</span>
        <p className="font-mono text-xs">No extracted records dataset found in memory. Run pipeline above.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface-container-low/60 dark:bg-tertiary-container/60 p-5 rounded-2xl border border-line-border dark:border-outline-variant">
        <div>
          <h3 className="font-fraunces text-xl font-bold text-primary dark:text-on-primary flex items-center gap-2">
            <span className="material-symbols-outlined text-amber-deep">task_alt</span>
            Extracted Knowledge Base Dataset ({results.length} Records)
          </h3>
          <p className="font-mono text-xs text-slate dark:text-slate-light mt-1">
            Structured textbook chunks, summary synthesis & generated Q&A benchmarks.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {onUndoLastImport && (
            <button
              onClick={() => onUndoLastImport(results.map(r => r.id))}
              className="px-3.5 py-2 bg-surface-container-high dark:bg-tertiary hover:bg-slate-700 text-slate-300 rounded-xl font-mono text-xs font-bold transition-all border border-line-border/40"
            >
              Undo Import
            </button>
          )}

          {onImportToCourse && (
            <button
              onClick={() => onImportToCourse(results)}
              className="px-4 py-2 bg-amber-deep hover:bg-amber-600 text-white rounded-xl font-mono text-xs font-bold transition-all shadow-md flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-base">download_for_offline</span>
              Import All Records to Active Course RAG
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Records List Table */}
        <div className="lg:col-span-1 bg-surface-high-contrast dark:bg-tertiary-container border border-line-border dark:border-outline-variant rounded-2xl overflow-hidden shadow-xs max-h-[600px] flex flex-col">
          <div className="p-4 border-b border-line-border dark:border-outline-variant font-mono text-xs font-bold text-slate uppercase bg-surface-container-low/40">
            Records Index
          </div>
          <div className="overflow-y-auto divide-y divide-line-border/40 dark:divide-outline-variant/40 flex-grow">
            {results.map((rec, idx) => {
              const isSelected = activeResultRecord?.id === rec.id;
              return (
                <button
                  key={rec.id || idx}
                  onClick={() => setActiveResultRecord(rec)}
                  className={`w-full text-left p-4 transition-all flex flex-col gap-1 cursor-pointer ${
                    isSelected
                      ? "bg-amber-deep/15 border-l-4 border-amber-deep font-semibold"
                      : "hover:bg-surface-container-low/40 dark:hover:bg-tertiary/40"
                  }`}
                >
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-amber-deep font-bold">Record #{idx + 1}</span>
                    <span className="text-slate">Page {rec.page_start || 1}</span>
                  </div>
                  <h4 className="font-fraunces text-sm font-bold text-primary dark:text-on-primary line-clamp-1">
                    {rec.unit_name || rec.context_header || "Extracted Section"}
                  </h4>
                  <p className="font-inter text-xs text-slate dark:text-slate-light line-clamp-2 mt-0.5">
                    {rec.summary || rec.text}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Record Detailed Viewer */}
        <div className="lg:col-span-2 bg-surface-high-contrast dark:bg-tertiary-container border border-line-border dark:border-outline-variant rounded-2xl p-6 shadow-xs space-y-5 overflow-y-auto max-h-[600px]">
          {activeResultRecord ? (
            <>
              <div className="flex items-center justify-between pb-4 border-b border-line-border dark:border-outline-variant">
                <div>
                  <span className="font-mono text-xs text-amber-deep font-bold uppercase tracking-wider">
                    {activeResultRecord.unit_name || "Unit Section Detail"}
                  </span>
                  <h3 className="font-fraunces text-xl font-bold text-primary dark:text-on-primary mt-1">
                    {activeResultRecord.context_header || "Section Extract"}
                  </h3>
                </div>
                <span className="bg-primary/10 dark:bg-primary-container text-primary dark:text-on-primary font-mono text-xs font-bold px-3 py-1 rounded-full">
                  Page {activeResultRecord.page_start || 1}
                </span>
              </div>

              <div>
                <h4 className="font-mono text-xs font-bold text-slate dark:text-slate-light uppercase tracking-wider mb-2">
                  Extracted Summary
                </h4>
                <p className="font-inter text-sm text-primary dark:text-on-primary leading-relaxed bg-surface-container-low/40 p-4 rounded-xl border border-line-border/40">
                  {activeResultRecord.summary || activeResultRecord.text}
                </p>
              </div>

              {activeResultRecord.qna_pairs && activeResultRecord.qna_pairs.length > 0 && (
                <div>
                  <h4 className="font-mono text-xs font-bold text-slate dark:text-slate-light uppercase tracking-wider mb-2">
                    Synthesized Q&A Benchmarks
                  </h4>
                  <div className="space-y-3">
                    {activeResultRecord.qna_pairs.map((qa, i) => (
                      <div key={i} className="p-4 bg-surface-container-low/40 rounded-xl border border-line-border/40 space-y-1.5">
                        <div className="font-inter font-bold text-xs text-primary dark:text-on-primary flex items-start gap-2">
                          <span className="text-amber-deep font-mono">Q:</span>
                          <span>{qa.question}</span>
                        </div>
                        <div className="font-inter text-xs text-slate dark:text-slate-light pl-5 border-l-2 border-amber-deep">
                          {qa.answer}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-12 text-slate font-inter">Select a record from the list to view detailed properties.</div>
          )}
        </div>
      </div>
    </div>
  );
}
