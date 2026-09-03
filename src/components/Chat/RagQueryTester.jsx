import React, { useState } from "react";
import { queryVectorStore, debugParseQuery } from "../../data/ragRetriever";
import { GOLDEN_CASES, runGoldenSuite } from "../../data/goldenTestSuite";

// § 7.4 — Confidence tier colours for result display
const CONF_CLASS = {
  high: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
  partial: "text-amber-400 bg-amber-500/10 border-amber-500/30",
  not_found: "text-red-400 bg-red-500/10 border-red-500/30",
};

export default function RagQueryTester({ isOpen, onClose }) {
  const [query, setQuery] = useState("Binary Search time complexity");
  const [topK, setTopK] = useState(3);
  const [results, setResults] = useState(() => queryVectorStore("Binary Search time complexity", 3));
  const [parsedQuery, setParsedQuery] = useState(null);
  const [showParsed, setShowParsed] = useState(false);
  const [activeTab, setActiveTab] = useState("query"); // "query" | "golden"
  const [suiteResults, setSuiteResults] = useState(null);
  const [suiteRunning, setSuiteRunning] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const matches = queryVectorStore(query, topK);
    setResults(matches);
    const parsed = debugParseQuery(query);
    setParsedQuery(parsed);
    setShowParsed(true);
  };

  const handleRunGoldenSuite = () => {
    setSuiteRunning(true);
    // Run async to avoid blocking UI
    setTimeout(() => {
      const report = runGoldenSuite(queryVectorStore, [], {});
      setSuiteResults(report);
      setSuiteRunning(false);
    }, 50);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-surface-high-contrast border border-line-border/40 rounded-2xl max-w-5xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">

        {/* Modal Header */}
        <div className="p-6 border-b border-line-border/30 flex justify-between items-center bg-primary/20">
          <div>
            <div className="flex items-center gap-2 text-amber-deep font-mono text-xs font-bold uppercase tracking-wider">
              <span className="material-symbols-outlined text-base">manage_search</span>
              RAG Pipeline Benchmarking — Version 2
            </div>
            <h3 className="font-fraunces text-2xl font-bold text-on-primary mt-1">
              BM25 Query Tester & Golden Suite
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-on-primary/70 hover:text-on-primary hover:bg-surface-container-lowest/20 rounded-xl transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        {/* Tab Bar */}
        <div className="flex border-b border-line-border/30 bg-slate-950/80">
          <button
            onClick={() => setActiveTab("query")}
            className={`px-6 py-3 font-mono text-xs font-bold transition-colors ${
              activeTab === "query"
                ? "text-amber-deep border-b-2 border-amber-deep"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <span className="material-symbols-outlined text-sm align-middle mr-1">search</span>
            Manual Query
          </button>
          <button
            onClick={() => setActiveTab("golden")}
            className={`px-6 py-3 font-mono text-xs font-bold transition-colors ${
              activeTab === "golden"
                ? "text-amber-deep border-b-2 border-amber-deep"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <span className="material-symbols-outlined text-sm align-middle mr-1">verified</span>
            Golden Suite §7.4
            {suiteResults && (
              <span className="ml-2 bg-amber-deep/20 text-amber-deep px-2 py-0.5 rounded-full text-[10px]">
                {suiteResults.recall}% recall
              </span>
            )}
          </button>
        </div>

        {/* ── Manual Query Tab ── */}
        {activeTab === "query" && (
          <>
            {/* Search Input Bar */}
            <form onSubmit={handleSearch} className="p-6 border-b border-line-border/30 bg-slate-950/80 flex gap-3 items-center">
              <div className="relative flex-grow">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-amber-deep text-xl">search</span>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Enter test query (e.g. Binary Search, O(log n), dynamic programming)..."
                  className="w-full bg-slate-900 border border-line-border/60 text-slate-100 placeholder:text-slate-400 font-bold text-sm rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:ring-1 focus:ring-amber-deep transition-colors"
                />
              </div>

              <div className="flex items-center gap-2">
                <label className="text-xs text-slate-300 font-mono font-bold uppercase">Top K:</label>
                <select
                  value={topK}
                  onChange={(e) => setTopK(Number(e.target.value))}
                  className="bg-slate-900 border border-line-border/60 text-slate-100 font-bold text-xs rounded-xl px-3 py-3 focus:outline-none focus:ring-1 focus:ring-amber-deep"
                >
                  <option value={3} className="bg-slate-900 text-slate-100 font-bold">Top 3</option>
                  <option value={5} className="bg-slate-900 text-slate-100 font-bold">Top 5</option>
                  <option value={8} className="bg-slate-900 text-slate-100 font-bold">Top 8</option>
                </select>
              </div>

              <button
                type="submit"
                className="bg-amber-deep hover:bg-amber-600 text-white font-bold text-sm px-6 py-3 rounded-xl transition-colors shadow-lg flex items-center gap-2 shrink-0 active:scale-95"
              >
                <span className="material-symbols-outlined text-lg">bolt</span>
                Execute
              </button>
            </form>

            {/* § 2 — Query parse diagnostic */}
            {showParsed && parsedQuery && (
              <div className="px-6 py-3 bg-slate-900/60 border-b border-line-border/20 text-[11px] font-mono">
                <div className="flex flex-wrap gap-3">
                  <span className="text-slate-400">Intent: <span className="text-amber-deep font-bold">{parsedQuery.intent}</span></span>
                  <span className="text-slate-400">Tokens: <span className="text-slate-200">{parsedQuery.tokens.join(", ") || "none"}</span></span>
                  <span className="text-slate-400">Phrases: <span className="text-emerald-400">{parsedQuery.phrases.join(", ") || "none"}</span></span>
                  {parsedQuery.bigoNotations.length > 0 && (
                    <span className="text-slate-400">Big-O: <span className="text-blue-400">{parsedQuery.bigoNotations.join(", ")}</span></span>
                  )}
                  <span className="text-slate-400">Synonyms expanded: <span className="text-slate-300">{parsedQuery.expandedTerms.length}</span></span>
                </div>
              </div>
            )}

            {/* Results Container */}
            <div className="p-6 overflow-y-auto flex-grow space-y-4">
              <div className="flex justify-between items-center text-xs font-mono text-slate">
                <span>Retrieved Grounded Chunks ({results.length} matches)</span>
                <span>Index: edurag_cs_lesson4 · BM25 + Phrase + Intent scoring</span>
              </div>

              {results.length === 0 ? (
                <div className="p-12 text-center text-slate font-inter">
                  <span className="material-symbols-outlined text-4xl text-slate/40 mb-2 block">search_off</span>
                  <p className="font-mono text-sm text-slate-300">Not found in indexed material.</p>
                  <p className="font-mono text-xs text-slate/60 mt-1">
                    No chunks cleared the dynamic threshold for: "{query}"
                  </p>
                </div>
              ) : (
                results.map((chunk, idx) => {
                  const confKey = chunk.confidence || "partial";
                  const confClass = CONF_CLASS[confKey] || CONF_CLASS.partial;
                  return (
                    <div key={chunk.id} className="bg-surface-container-lowest/10 border border-line-border/40 rounded-xl p-5 hover:border-amber-deep/40 transition-colors">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            <span className="bg-amber-deep/20 text-amber-deep font-mono text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                              Rank #{idx + 1}
                            </span>
                            <span className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-full border ${confClass}`}>
                              {confKey}
                            </span>
                            {chunk.verified && (
                              <span className="text-emerald-400 font-mono text-[10px] flex items-center gap-0.5">
                                <span className="material-symbols-outlined text-[10px]">verified</span> verified
                              </span>
                            )}
                            <span className="text-slate font-mono text-[10px]">
                              BM25: {chunk.rawScore?.toFixed(2)} · score: {chunk.relevanceScore}
                            </span>
                          </div>
                          <h4 className="font-fraunces text-base font-bold text-on-primary">
                            {chunk.topic}
                          </h4>
                          {chunk.fullPathDisplay && (
                            <p className="font-mono text-[9px] text-slate/60 mt-0.5">{chunk.fullPathDisplay}</p>
                          )}
                        </div>
                        <span className="text-xs font-mono text-amber-deep font-semibold bg-amber-deep/10 px-3 py-1 rounded-lg shrink-0">
                          {chunk.page || `pg. ${chunk.page_start}`}
                        </span>
                      </div>

                      <div className="text-xs font-mono text-slate/80 bg-surface-container-lowest/20 p-2 rounded-lg mb-3">
                        {chunk.context_header}
                      </div>

                      {/* § 4.4 — Show extracted answerText (not full chunk text) */}
                      {chunk.answerText && chunk.answerText !== chunk.text && (
                        <div className="mb-3">
                          <p className="font-mono text-[10px] text-amber-deep mb-1 uppercase font-bold">Extracted Answer Span:</p>
                          <p className="font-inter text-sm text-on-primary-container leading-relaxed bg-amber-deep/5 border-l-2 border-amber-deep pl-3 py-1 rounded-r-md whitespace-pre-line">
                            "{chunk.answerText}"
                          </p>
                        </div>
                      )}

                      <p className="font-inter text-xs text-on-primary-container/70 leading-relaxed whitespace-pre-line mb-3">
                        {chunk.text}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-line-border/20">
                        {chunk.content_type && (
                          <span className="text-[10px] font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                            {chunk.content_type}
                          </span>
                        )}
                        {(chunk.keywords || []).map((kw, i) => (
                          <span key={i} className="text-[10px] font-mono text-slate bg-surface-container-lowest/10 px-2 py-0.5 rounded">
                            #{kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </>
        )}

        {/* ── Golden Suite Tab ── */}
        {activeTab === "golden" && (
          <div className="flex flex-col flex-grow overflow-hidden">
            {/* Run button + summary */}
            <div className="p-6 border-b border-line-border/30 bg-slate-950/80 flex items-center gap-4">
              <button
                onClick={handleRunGoldenSuite}
                disabled={suiteRunning}
                className="bg-amber-deep hover:bg-amber-600 text-white font-bold text-sm px-6 py-3 rounded-xl transition-colors shadow-lg flex items-center gap-2 disabled:opacity-60 active:scale-95"
              >
                <span className="material-symbols-outlined text-lg">{suiteRunning ? "hourglass_empty" : "play_arrow"}</span>
                {suiteRunning ? "Running..." : `Run Golden Suite (${GOLDEN_CASES.length} cases)`}
              </button>

              {suiteResults && (
                <div className="flex gap-6 font-mono text-xs">
                  <div className="text-center">
                    <div className={`text-2xl font-bold ${suiteResults.recall >= 80 ? "text-emerald-400" : "text-red-400"}`}>
                      {suiteResults.recall}%
                    </div>
                    <div className="text-slate-400">Recall</div>
                  </div>
                  <div className="text-center">
                    <div className={`text-2xl font-bold ${suiteResults.precision >= 95 ? "text-emerald-400" : "text-amber-400"}`}>
                      {suiteResults.precision}%
                    </div>
                    <div className="text-slate-400">Precision</div>
                  </div>
                  <div className="text-center">
                    <div className={`text-2xl font-bold ${suiteResults.abstentionCorrectness >= 90 ? "text-emerald-400" : "text-amber-400"}`}>
                      {suiteResults.abstentionCorrectness}%
                    </div>
                    <div className="text-slate-400">Abstention</div>
                  </div>
                </div>
              )}

              {!suiteResults && (
                <p className="font-mono text-xs text-slate-400">
                  § 7.4 — {GOLDEN_CASES.length} cases: obvious phrasing, paraphrases, short queries, typos, abstention tests.
                </p>
              )}
            </div>

            {/* Golden results table */}
            <div className="overflow-y-auto flex-grow p-6 space-y-2">
              {(suiteResults ? suiteResults.results : GOLDEN_CASES).map((tc) => {
                const hasResult = suiteResults !== null;
                const passed = hasResult
                  ? (tc.expectNotFound ? tc.abstentionCorrect : tc.recalled)
                  : null;

                return (
                  <div
                    key={tc.id}
                    className={`flex items-start gap-3 p-3 rounded-lg border text-xs font-mono ${
                      !hasResult
                        ? "border-line-border/20 bg-surface-container-lowest/5"
                        : passed
                        ? "border-emerald-500/20 bg-emerald-500/5"
                        : "border-red-500/30 bg-red-500/10"
                    }`}
                  >
                    <span className={`text-base shrink-0 ${!hasResult ? "text-slate-500" : passed ? "text-emerald-400" : "text-red-400"}`}>
                      {!hasResult ? "○" : passed ? "✓" : "✗"}
                    </span>
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-slate-400">[{tc.id}]</span>
                        <span className="text-amber-deep">{tc.category}</span>
                        {tc.expectNotFound && (
                          <span className="text-red-400 text-[10px] bg-red-500/10 border border-red-500/20 px-1.5 rounded">abstention test</span>
                        )}
                      </div>
                      <p className="text-slate-200 mt-0.5 truncate">"{tc.query}"</p>
                      {hasResult && !passed && (
                        <p className="text-red-400 text-[10px] mt-0.5">
                          {tc.expectNotFound ? "Expected not_found but got results" : "Expected results but got empty"}
                        </p>
                      )}
                    </div>
                    <div className="shrink-0 font-mono text-[10px] text-right text-slate-400">
                      intent: {tc.expectedIntent}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
