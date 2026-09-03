import React from "react";

export default function ExtractionLogConsole({ isRunning, progress, logs, consoleEndRef }) {
  return (
    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 font-mono text-xs text-slate-200 shadow-2xl flex flex-col h-full min-h-[450px]">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-amber-500" />
          <span className="w-3 h-3 rounded-full bg-emerald-500" />
          <span className="ml-2 text-slate-400 font-bold">EduRAG Extraction Pipeline Terminal</span>
        </div>

        {isRunning && (
          <div className="flex items-center gap-2 text-amber-deep animate-pulse font-bold">
            <span className="material-symbols-outlined text-sm">sync</span>
            <span>Pipeline Executing ({progress}%)</span>
          </div>
        )}
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden mb-4 border border-slate-800">
        <div
          className="bg-amber-deep h-full transition-all duration-300 shadow-[0_0_12px_rgba(201,131,42,0.8)]"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Terminal Log Output Stream */}
      <div className="flex-grow overflow-y-auto space-y-1.5 p-2 font-mono text-[11px] leading-relaxed text-slate-300">
        {logs.length === 0 ? (
          <div className="text-slate-600 italic">Console output stream idle. Launch extraction to inspect live logs.</div>
        ) : (
          logs.map((log, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <span className="text-slate-600 shrink-0">[{new Date().toLocaleTimeString()}]</span>
              <span className={log.includes("ERROR") ? "text-red-400 font-bold" : log.includes("SUCCESS") || log.includes("Completed") ? "text-emerald-400 font-bold" : "text-slate-200"}>
                {log}
              </span>
            </div>
          ))
        )}
        <div ref={consoleEndRef} />
      </div>
    </div>
  );
}
