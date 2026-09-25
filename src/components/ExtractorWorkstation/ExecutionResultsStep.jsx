import React, { useState, useEffect, useRef } from "react";
import {
  Terminal,
  CheckCircle2,
  Download,
  Copy,
  Check,
  RotateCcw,
  BookOpen,
  Sparkles,
  Layers,
  HelpCircle,
  FileText,
  Clock
} from "lucide-react";

export default function ExecutionResultsStep({
  isRunning,
  progress,
  logs,
  records,
  onResetToStep1
}) {
  const [selectedRecordId, setSelectedRecordId] = useState(records[0]?.id || null);
  const [copiedToast, setCopiedToast] = useState(false);
  const consoleEndRef = useRef(null);

  // Auto-scroll console
  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  useEffect(() => {
    if (records.length > 0 && !selectedRecordId) {
      setSelectedRecordId(records[0].id);
    }
  }, [records, selectedRecordId]);

  const selectedRecord = records.find((r) => r.id === selectedRecordId) || records[0];

  // Export JSON handler
  const handleExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(records, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `edurag_extracted_kb_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Copy to clipboard
  const handleCopyClipboard = () => {
    navigator.clipboard.writeText(JSON.stringify(records, null, 2));
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 2000);
  };

  return (
    <div className="space-y-6 animate-entrance">
      {/* ─── Top Status Banner & Actions ─── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-heading font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <span>Extracted Knowledge Base Dataset</span>
            </h2>
            <span className="text-xs font-mono font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 px-2.5 py-0.5 rounded-full">
              {records.length} Records
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Structured textbook concepts, Bloom's taxonomic definitions & synthesized Q&A pairs.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleCopyClipboard}
            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {copiedToast ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            <span>{copiedToast ? "Copied!" : "Copy JSON"}</span>
          </button>

          <button
            onClick={handleExportJson}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download JSON</span>
          </button>

          <button
            onClick={onResetToStep1}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-medium transition-colors cursor-pointer"
          >
            Extract Another Range
          </button>
        </div>
      </div>

      {/* ─── Live Terminal Execution Console ─── */}
      <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 font-mono text-xs text-slate-200 shadow-md flex flex-col">
        {/* Terminal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="ml-2 text-slate-400 font-semibold text-[11px]">
              EduRAG Pipeline Execution Console
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px]">
            {isRunning ? (
              <span className="text-amber-400 flex items-center gap-1.5 animate-pulse font-semibold">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                Pipeline Running ({progress}%)
              </span>
            ) : (
              <span className="text-emerald-400 flex items-center gap-1.5 font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Job Finished (100%)
              </span>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden mb-3 border border-slate-800/80">
          <div
            className="bg-amber-500 h-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Console Log Stream */}
        <div className="overflow-y-auto max-h-44 space-y-1 p-1 text-[11px] leading-relaxed text-slate-300">
          {logs.map((l, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="text-slate-600 shrink-0 font-mono">[{l.time || "LOG"}]</span>
              <span
                className={
                  l.type === "success"
                    ? "text-emerald-400 font-medium"
                    : l.type === "step"
                    ? "text-amber-300 font-medium"
                    : l.type === "system"
                    ? "text-indigo-300 font-semibold"
                    : "text-slate-300"
                }
              >
                {l.message}
              </span>
            </div>
          ))}
          <div ref={consoleEndRef} />
        </div>
      </div>

      {/* ─── Records Table & Detailed Record Inspector ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Records Sidebar (4 Cols) */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-xs flex flex-col max-h-[580px]">
          <div className="p-3.5 border-b border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider bg-slate-50/60 dark:bg-slate-900/40">
            Extracted Entities ({records.length})
          </div>

          <div className="overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700/60 flex-1">
            {records.map((rec, idx) => {
              const isSelected = rec.id === selectedRecordId;

              return (
                <div
                  key={rec.id}
                  onClick={() => setSelectedRecordId(rec.id)}
                  className={`p-4 transition-all cursor-pointer text-left space-y-1.5 ${
                    isSelected
                      ? "bg-amber-50/60 dark:bg-amber-950/30 border-l-4 border-amber-500"
                      : "hover:bg-slate-50 dark:hover:bg-slate-750"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-amber-600 dark:text-amber-400 font-semibold">
                      Record #{idx + 1}
                    </span>
                    <span className="text-slate-400">
                      pp. {rec.page_start}–{rec.page_end || rec.page_start}
                    </span>
                  </div>

                  <h4 className="font-heading font-semibold text-sm text-slate-900 dark:text-white leading-snug line-clamp-1">
                    {rec.concept}
                  </h4>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {rec.summary}
                  </p>

                  <div className="flex items-center gap-1.5 pt-1">
                    <span className="text-[10px] font-medium bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded text-slate-600 dark:text-slate-300">
                      {rec.category}
                    </span>
                    <span className="text-[10px] font-medium bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 px-2 py-0.5 rounded">
                      Bloom: {rec.bloom_level}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Selected Record Detailed Inspector (8 Cols) */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-xs space-y-5 overflow-y-auto max-h-[580px]">
          {selectedRecord ? (
            <div className="space-y-5">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-700/60">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-semibold text-amber-600 dark:text-amber-400">
                      {selectedRecord.category}
                    </span>
                    <span>•</span>
                    <span className="text-xs font-medium text-slate-500">
                      Bloom's Level: <strong className="text-indigo-600 dark:text-indigo-400">{selectedRecord.bloom_level}</strong>
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white">
                    {selectedRecord.concept}
                  </h3>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-mono font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 px-2.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
                    Confidence: {(selectedRecord.confidenceScore * 100).toFixed(0)}%
                  </span>
                  <span className="text-[11px] text-slate-400 block mt-1 font-mono">
                    Pages {selectedRecord.page_start}–{selectedRecord.page_end || selectedRecord.page_start}
                  </span>
                </div>
              </div>

              {/* Definition / Pedagogical Summary */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Extracted Pedagogical Summary
                </h4>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-700 text-sm leading-relaxed text-slate-800 dark:text-slate-200 font-sans">
                  {selectedRecord.summary}
                </div>
              </div>

              {/* Key Concept Points */}
              {selectedRecord.keyPoints && selectedRecord.keyPoints.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Key Concept Attributes & Invariants
                  </h4>
                  <ul className="space-y-1.5 pl-5 list-disc text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {selectedRecord.keyPoints.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Synthesized Q&A Benchmarks */}
              {selectedRecord.qna_pairs && selectedRecord.qna_pairs.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Synthesized CBSE Exam Q&A Benchmark Pairs</span>
                  </h4>

                  <div className="space-y-3">
                    {selectedRecord.qna_pairs.map((qa, i) => (
                      <div
                        key={i}
                        className="bg-slate-50 dark:bg-slate-900/60 rounded-xl p-4 border border-slate-200/80 dark:border-slate-700/80 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2 text-xs font-semibold text-slate-900 dark:text-white">
                          <div className="flex items-start gap-1.5">
                            <span className="font-mono text-amber-600 dark:text-amber-400">Q{i + 1}:</span>
                            <span>{qa.question}</span>
                          </div>
                          {qa.marks && (
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 shrink-0">
                              {qa.marks} Mark{qa.marks > 1 ? "s" : ""}
                            </span>
                          )}
                        </div>

                        <div className="text-xs text-slate-600 dark:text-slate-300 pl-5 border-l-2 border-amber-500 leading-relaxed">
                          {qa.answer}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-16 text-slate-400 text-xs">
              Select a record from the list to view its complete extracted properties.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
