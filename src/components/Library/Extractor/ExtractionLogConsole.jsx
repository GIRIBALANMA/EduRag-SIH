import React, { useRef, useEffect } from "react";

export default function ExtractionLogConsole({ logs = [], isRunning }) {
  const consoleEndRef = useRef(null);

  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  return (
    <div className="bg-[#0f172a] text-[#f8fafc] border border-[#334155] rounded-2xl overflow-hidden font-mono text-xs shadow-lg max-w-3xl mx-auto">
      {/* 17. Terminal Header */}
      <div className="px-4 py-2.5 bg-[#1e293b] border-b border-[#334155] flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]" />
          <span className="ml-2 font-bold text-slate-300">Extraction Console</span>
        </div>

        <div className="flex items-center gap-1.5 text-[11px]">
          <span
            className={`w-2 h-2 rounded-full ${
              isRunning ? "bg-[var(--verified)] animate-pulse" : "bg-slate-500"
            }`}
          />
          <span className={isRunning ? "text-[var(--verified)] font-bold" : "text-slate-400"}>
            {isRunning ? "● Running" : "● Idle"}
          </span>
        </div>
      </div>

      {/* Terminal Log Output */}
      <div className="p-4 space-y-1.5 min-h-[220px] max-h-[320px] overflow-y-auto font-mono text-[11.5px] leading-relaxed">
        {logs.map((log, index) => (
          <div key={index} className="flex gap-2 text-slate-300">
            <span className="text-slate-500 select-none">
              [{log.time || "14:32:08"}]
            </span>
            <span
              className={
                log.type === "success"
                  ? "text-emerald-400"
                  : log.type === "highlight"
                  ? "text-amber-300"
                  : "text-slate-200"
              }
            >
              {log.message}
            </span>
          </div>
        ))}
        <div ref={consoleEndRef} />
      </div>
    </div>
  );
}
