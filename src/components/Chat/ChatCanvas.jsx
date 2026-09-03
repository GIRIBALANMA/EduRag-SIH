import React, { useState, useRef, useEffect } from "react";

export default function ChatCanvas({
  course,
  activeCitationId,
  onSelectCitation,
  onSendMessage
}) {
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [course?.messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const renderMessageContent = (text, citations) => {
    if (!citations || citations.length === 0) {
      return <p className="whitespace-pre-line">{text}</p>;
    }

    const parts = text.split(/(\[\d+\])/g);

    return (
      <div className="whitespace-pre-line leading-relaxed">
        {parts.map((part, index) => {
          const match = part.match(/^\[(\d+)\]$/);
          if (match) {
            const citeNum = parseInt(match[1], 10);
            const citationObj = citations.find((c) => c.id === citeNum);
            const isFocused = activeCitationId === citationObj?.sourceId || activeCitationId === citeNum;

            return (
              <button
                key={index}
                onClick={() => onSelectCitation(citationObj?.sourceId || citeNum)}
                className={`inline-flex items-center justify-center bg-ivory-dim text-primary font-mono text-xs px-2 py-0.5 rounded-sm citation-chip cursor-pointer mx-1 align-baseline transition-all font-semibold ${
                  isFocused
                    ? "bg-amber-deep text-primary ring-2 ring-amber-deep shadow-sm scale-105"
                    : "hover:bg-amber-deep/20"
                }`}
                title={`Jump to Source Citation [${citeNum}] in Reference Rail`}
              >
                [{citeNum}]
              </button>
            );
          }
          return <span key={index}>{part}</span>;
        })}
      </div>
    );
  };

  const [selectedUnitFilter, setSelectedUnitFilter] = useState("");

  const extractedUnits = React.useMemo(() => {
    if (!course?.sources || !Array.isArray(course.sources) || course.sources.length === 0) {
      return [];
    }

    const unitsMap = new Map();
    course.sources.forEach((src) => {
      const rawHeader = src.contextHeader || src.book || "Extracted Section";
      // Group cleanly up to Lesson level: e.g. "Computer Science (Class 12) > Unit 2: Core Python > Lesson 5: Python - Variables and Operators"
      const parts = rawHeader.split(" > ");
      const uName = parts.length >= 3 ? parts.slice(0, 3).join(" > ") : rawHeader;

      if (unitsMap.has(uName)) {
        unitsMap.get(uName).chunkCount += 1;
      } else {
        unitsMap.set(uName, { name: uName, chunkCount: 1, pages: src.page || "extracted" });
      }
    });

    return Array.from(unitsMap.values());
  }, [course]);

  return (
    <section className="flex-grow flex flex-col relative bg-surface/80 backdrop-blur-sm border-r border-line-border h-full overflow-hidden">
      {/* Subject / Topic Header with Dynamic Real-Time Unit Selector */}
      <div className="px-8 py-5 border-b border-line-border bg-surface-container-lowest/90 backdrop-blur shrink-0 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="font-fraunces text-2xl font-semibold text-primary flex items-center gap-2">
            <span className="material-symbols-outlined text-amber-deep text-2xl">
              {course?.icon || "menu_book"}
            </span>
            {course?.title || "Academic Workspace"}
          </h2>
          <p className="font-inter text-xs text-slate mt-0.5 flex items-center gap-2">
            <span className="font-mono font-semibold text-primary/70">{course?.code}</span>
            <span>•</span>
            <span>Topic: <strong className="text-primary font-medium">{course?.topic}</strong></span>
          </p>
        </div>

        {/* Dynamic Real-Time Unit Selector (Strictly Available Dataset Chunks Only) */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-900 px-3.5 py-1.5 rounded-xl border border-amber-deep/40 shadow-sm">
            <span className="material-symbols-outlined text-amber-deep text-base">bookmarks</span>
            <span className="font-mono text-xs text-slate-300 font-bold hidden sm:inline">Active Unit:</span>
            <select
              value={selectedUnitFilter}
              onChange={(e) => setSelectedUnitFilter(e.target.value)}
              className="bg-slate-900 text-amber-deep font-mono text-xs font-bold focus:outline-none cursor-pointer max-w-[260px] truncate"
            >
              <option value="" className="bg-slate-900 text-slate-100 font-bold">
                {extractedUnits.length === 0
                  ? "No Extracted Units in Dataset"
                  : `All Extracted Units (${extractedUnits.length} Total)`}
              </option>
              {extractedUnits.map((u, idx) => (
                <option key={idx} value={u.name} className="bg-slate-900 text-slate-100 font-bold">
                  🟢 {u.name} ({u.chunkCount} Chunks)
                </option>
              ))}
            </select>
          </div>

          {/* Index Stats Badge */}
          <div className="hidden lg:flex items-center gap-3 font-mono text-[11px] text-slate bg-ivory-dim/60 px-3 py-1.5 rounded-lg border border-line-border">
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-xs text-amber-deep">menu_book</span>
              <span>{course?.pagesIndexed} pages</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-xs text-primary">grain</span>
              <span>{course?.sources?.length || 0} chunks</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Messages Stream */}
      <div className="flex-grow overflow-y-auto p-8 flex flex-col gap-8 pb-36">
        {(!course?.messages || course.messages.length === 0) ? (
          <div className="flex-grow flex flex-col items-center justify-center text-center p-8 font-inter my-auto">
            <div className="w-16 h-16 rounded-2xl bg-amber-deep/10 border border-amber-deep/30 flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-3xl text-amber-deep">auto_stories</span>
            </div>
            <h3 className="font-fraunces text-xl font-bold text-slate-900 dark:text-white mb-2">
              Ready for Dynamic Adoption
            </h3>
            <p className="font-mono text-xs text-slate-400 max-w-md leading-relaxed">
              No demo content. Use the KB Extractor Workstation to extract textbook units and run local Ollama LLM enrichment to build your dataset.
            </p>
          </div>
        ) : (
          course.messages.map((msg) => {
            const isUser = msg.sender === "user";

            return (
              <div
                key={msg.id}
                className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}
              >
                {isUser ? (
                  <div className="bg-primary text-on-primary rounded-2xl rounded-tr-sm px-6 py-4 max-w-[75%] shadow-sm">
                    <p className="font-inter text-sm leading-relaxed">{msg.text}</p>
                    <span className="block font-mono text-[10px] text-on-primary-container text-right mt-2 opacity-80">
                      {msg.timestamp}
                    </span>
                  </div>
                ) : (
                  <div className="bg-surface-high-contrast border border-line-border text-primary rounded-2xl rounded-tl-sm px-6 py-5 max-w-[88%] shadow-sm leading-relaxed relative transition-all hover:border-slate/40">
                    {msg.grounded && msg.citations && msg.citations.length > 0 && (
                      <div className="absolute -top-3.5 left-4 bg-ivory-dim border border-line-border rounded-full px-3 py-1 flex items-center gap-1.5 shadow-2xs">
                        <span className="material-symbols-outlined text-[15px] text-amber-deep">
                          verified
                        </span>
                        <span className="font-mono font-bold text-xs text-primary tracking-tight">
                          Grounded Answer
                        </span>
                      </div>
                    )}
                    {/* § 3.6 / §4.9 — not_found: explicit "not in indexed material" banner */}
                    {(!msg.citations || msg.citations.length === 0) && msg.sender === "assistant" && (
                      <div className="absolute -top-3.5 left-4 bg-red-50 border border-red-200 dark:bg-red-900/20 dark:border-red-700/40 rounded-full px-3 py-1 flex items-center gap-1.5 shadow-2xs">
                        <span className="material-symbols-outlined text-[15px] text-red-500">
                          search_off
                        </span>
                        <span className="font-mono font-bold text-xs text-red-600 dark:text-red-400 tracking-tight">
                          Not in Indexed Material
                        </span>
                      </div>
                    )}

                    <div className="mt-2 font-inter text-sm text-primary">
                      {renderMessageContent(msg.text, msg.citations)}
                    </div>

                    <div className="mt-4 pt-3 border-t border-line-border/60 flex items-center justify-between text-xs text-slate font-mono">
                      <span className="flex items-center gap-1 text-[11px]">
                        <span className="material-symbols-outlined text-xs text-amber-deep">touch_app</span>
                        Click any citation chip to highlight original source page
                      </span>
                      <span className="text-[10px]">{msg.timestamp}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-surface via-surface/95 to-transparent z-10">
        <form
          onSubmit={handleSubmit}
          className="bg-surface-high-contrast border border-line-border rounded-xl p-2 flex items-end shadow-sm focus-within:border-amber-deep transition-all duration-200"
        >
          <button
            type="button"
            onClick={() => alert("Attach academic paper / PDF notes for instant vector indexing")}
            className="p-2 text-slate hover:text-primary hover:bg-surface-container rounded-lg transition-colors"
            title="Attach Document or PDF"
          >
            <span className="material-symbols-outlined text-xl">attach_file</span>
          </button>

          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-grow bg-transparent border-none focus:ring-0 resize-none h-10 max-h-32 py-2 px-3 text-primary placeholder:text-slate font-inter text-sm focus:outline-none"
            placeholder="Ask a scholarly question about the textbook..."
            rows={1}
          />

          <button
            type="submit"
            disabled={!inputText.trim()}
            className="bg-primary text-on-primary p-2.5 rounded-lg ml-2 hover:bg-primary-container disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center justify-center shrink-0"
            title="Send Query to EduRAG Engine"
          >
            <span className="material-symbols-outlined text-xl">arrow_upward</span>
          </button>
        </form>
      </div>
    </section>
  );
}
