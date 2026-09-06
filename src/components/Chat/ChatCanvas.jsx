import React, { useState, useRef, useEffect } from "react";

export default function ChatCanvas({
  course,
  activeCitationId,
  onSelectCitation,
  onSendMessage,
  isLoading,
  onToggleSourceRail,
  isSourceRailOpen
}) {
  const [inputText, setInputText] = useState("");
  const [copiedMessageId, setCopiedMessageId] = useState(null);
  const [selectedUnit, setSelectedUnit] = useState("all");
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  // Auto-scroll to bottom of conversation
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [course?.messages, isLoading]);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!inputText.trim() || isLoading) return;
    onSendMessage(inputText);
    setInputText("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleTextareaChange = (e) => {
    setInputText(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = `${Math.min(e.target.scrollHeight, 160)}px`;
  };

  const handleCopyText = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedMessageId(id);
    setTimeout(() => setCopiedMessageId(null), 2000);
  };

  // Render text with interactive citation chips [1], [2]
  const renderMessageContent = (text, citations) => {
    if (!text) return null;
    const parts = text.split(/(\[\d+\])/g);

    return (
      <div className="space-y-2.5 text-sm leading-relaxed text-[var(--ink)] font-sans">
        {parts.map((part, index) => {
          const match = part.match(/^\[(\d+)\]$/);
          if (match) {
            const citeNum = parseInt(match[1], 10);
            const citationObj = citations?.find((c) => c.id === citeNum);
            const targetId = citationObj?.sourceId || `src-${citeNum}`;
            const isFocused = activeCitationId === targetId || activeCitationId === citeNum;

            return (
              <button
                key={index}
                type="button"
                onClick={() => onSelectCitation(targetId)}
                className={`citation-chip ${isFocused ? "citation-chip-active" : ""}`}
                title={`Inspect Source Evidence [${citeNum}] in Reference Rail`}
                aria-label={`Citation [${citeNum}]`}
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

  const promptSuggestions = [
    "What is binary search and what is its time complexity?",
    "Compare Linear search with Binary search efficiency.",
    "Summarize Key Concepts in Chapter 3.",
    "Generate 3 practice questions with answers."
  ];

  return (
    <section className="flex-1 flex flex-col h-full bg-[var(--surface)] relative overflow-hidden">
      {/* 8. Course Context Banner & Unit Selector */}
      <div className="px-8 py-3.5 border-b border-[var(--border)] bg-[var(--surface-soft)]/60 flex items-center justify-between flex-wrap gap-3 shrink-0">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-sans font-semibold text-base text-[var(--ink)]">
              {course?.code || "CS101"} — {course?.title || "Computer Science"}
            </h2>
            <span className="text-[var(--muted)] text-xs">•</span>
            <span className="font-mono text-xs text-[var(--muted)]">
              {course?.textbook || "Introduction to Computer Science"}
            </span>
          </div>

          <div className="flex items-center gap-3 mt-1 text-xs">
            <div className="flex items-center gap-1.5 text-[var(--ink-soft)] font-medium">
              <span className="material-symbols-outlined text-sm text-[var(--muted)]">layers</span>
              <select
                value={selectedUnit}
                onChange={(e) => setSelectedUnit(e.target.value)}
                className="bg-transparent text-xs text-[var(--ink)] font-medium focus:outline-none cursor-pointer border-b border-dashed border-[var(--border)]"
              >
                <option value="all">All Units & Chapters</option>
                <option value="u1">Unit 1 — Introduction to Computing</option>
                <option value="u2">Unit 2 — Algorithms & Complexity</option>
                <option value="u3">Unit 3 — Data Structures</option>
                <option value="u4">Unit 4 — Operating Systems</option>
              </select>
            </div>

            <span className="text-[var(--muted)]">•</span>

            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--verified)] bg-[var(--verified-soft)] px-2 py-0.5 rounded font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--verified)]" />
              12 / 48 lessons indexed
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {onToggleSourceRail && (
            <button
              onClick={onToggleSourceRail}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-semibold transition-all cursor-pointer shadow-2xs ${
                isSourceRailOpen
                  ? "bg-[var(--surface)] text-[var(--verified)] border-[var(--verified)]"
                  : "bg-[var(--surface-soft)] text-[var(--ink-soft)] hover:text-[var(--ink)] border-[var(--border)]"
              }`}
              title="Toggle Grounded Sources Sidebar"
            >
              <span className="material-symbols-outlined text-sm text-[var(--verified)]">
                article
              </span>
              <span>Grounded Sources ({course?.sources?.length || 0})</span>
            </button>
          )}

          <span className="hidden sm:inline font-mono text-xs text-[var(--muted)]">
            {course?.chunkCount || 3842} Chunks
          </span>
        </div>
      </div>

      {/* 9. Scrollable Message Thread */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
        {/* Empty State if no messages */}
        {(!course?.messages || course.messages.length === 0) && (
          <div className="max-w-md mx-auto my-12 text-center p-8 rounded-2xl border border-dashed border-[var(--border)] bg-[var(--surface-soft)]/50">
            <div className="w-12 h-12 rounded-xl bg-[var(--verified-soft)] text-[var(--verified)] flex items-center justify-center mx-auto mb-3">
              <span className="material-symbols-outlined text-2xl">menu_book</span>
            </div>
            <h3 className="font-sans font-semibold text-base text-[var(--ink)] mb-1">
              Ask your textbook anything.
            </h3>
            <p className="text-xs text-[var(--muted)] leading-relaxed mb-4">
              Your answers will be strictly grounded in the indexed course material and cited with exact page references.
            </p>
            <div className="space-y-1.5">
              {promptSuggestions.slice(0, 2).map((sugg, i) => (
                <button
                  key={i}
                  onClick={() => onSendMessage(sugg)}
                  className="w-full text-left p-2.5 rounded-lg bg-[var(--surface)] hover:bg-[var(--border)] border border-[var(--border)] text-xs text-[var(--ink-soft)] transition-colors cursor-pointer"
                >
                  "{sugg}"
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Message Bubble List */}
        {course?.messages?.map((msg) => {
          const isUser = msg.sender === "user";
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? "items-end" : "items-start"} max-w-3xl ${
                isUser ? "ml-auto" : "mr-auto"
              }`}
            >
              <div className="flex items-center gap-2 mb-1.5 px-1 text-xs text-[var(--muted)] font-mono">
                <span>{isUser ? "You" : "EduRAG Grounded Assistant"}</span>
                <span>•</span>
                <span>{msg.timestamp || "Just now"}</span>
                {!isUser && msg.grounded && (
                  <span className="inline-flex items-center gap-1 text-[var(--verified)] font-semibold">
                    <span className="material-symbols-outlined text-xs">verified</span>
                    Grounded
                  </span>
                )}
              </div>

              <div
                className={`p-5 rounded-2xl border transition-all duration-200 ${
                  isUser
                    ? "bg-[var(--surface-soft)] text-[var(--ink)] border-[var(--border)] shadow-2xs"
                    : "bg-[var(--surface)] text-[var(--ink)] border-[var(--border)] shadow-xs"
                }`}
              >
                {isUser ? (
                  <p className="text-sm leading-relaxed text-[var(--ink)] font-sans">
                    {msg.text}
                  </p>
                ) : (
                  <>
                    {renderMessageContent(msg.text, msg.citations)}

                    {/* Metadata & Actions Bar */}
                    <div className="flex items-center justify-between pt-3 mt-3 border-t border-[var(--border)] text-xs text-[var(--muted)]">
                      <div className="flex items-center gap-2 font-mono text-[11px]">
                        <span className="bg-[var(--surface-soft)] px-2 py-0.5 rounded border border-[var(--border)]">
                          {msg.model || "qwen2.5:3b"}
                        </span>
                        {msg.citations && msg.citations.length > 0 && (
                          <span className="text-[var(--accent)] font-semibold">
                            {msg.citations.length} cited passage{msg.citations.length > 1 ? "s" : ""}
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => handleCopyText(msg.id, msg.text)}
                        className="flex items-center gap-1 hover:text-[var(--ink)] transition-colors cursor-pointer"
                        title="Copy answer"
                      >
                        <span className="material-symbols-outlined text-sm">
                          {copiedMessageId === msg.id ? "check" : "content_copy"}
                        </span>
                        <span className="font-mono text-[11px]">
                          {copiedMessageId === msg.id ? "Copied" : "Copy"}
                        </span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}

        {/* 30. Loading State / Progressive Search */}
        {isLoading && (
          <div className="flex flex-col items-start max-w-3xl mr-auto animate-pulse">
            <div className="flex items-center gap-2 mb-1.5 px-1 text-xs text-[var(--muted)] font-mono">
              <span>EduRAG Grounded Assistant</span>
              <span>•</span>
              <span className="text-[var(--verified)]">Generating...</span>
            </div>
            <div className="p-5 rounded-2xl bg-[var(--surface)] border border-[var(--border)] w-full max-w-lg space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent)]">
                <span className="material-symbols-outlined text-base animate-spin">sync</span>
                <span>Searching course knowledge & retrieving passages...</span>
              </div>
              <div className="h-2.5 bg-[var(--surface-soft)] rounded-full w-4/5" />
              <div className="h-2.5 bg-[var(--surface-soft)] rounded-full w-full" />
              <div className="h-2.5 bg-[var(--surface-soft)] rounded-full w-2/3" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 10. Large Modern Prompt Composer (Sticky at bottom) */}
      <div className="p-6 pt-2 bg-gradient-to-t from-[var(--surface)] via-[var(--surface)] to-transparent border-t border-[var(--border)]/60">
        {/* Suggestion Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2.5 scrollbar-none">
          <span className="text-[11px] font-mono text-[var(--muted)] shrink-0">Try:</span>
          {promptSuggestions.map((sugg, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setInputText(sugg);
                textareaRef.current?.focus();
              }}
              className="text-xs font-sans text-[var(--ink-soft)] hover:text-[var(--ink)] bg-[var(--surface-soft)] hover:bg-[var(--border)] border border-[var(--border)] px-3 py-1 rounded-full whitespace-nowrap transition-colors cursor-pointer shrink-0"
            >
              {sugg}
            </button>
          ))}
        </div>

        {/* Composer Box */}
        <form
          onSubmit={handleSubmit}
          className="relative bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--muted)] focus-within:border-[var(--accent)] focus-within:ring-2 focus-within:ring-[var(--verified-soft)] rounded-2xl shadow-xs transition-all duration-200 p-3"
        >
          <div className="flex items-start gap-2">
            <button
              type="button"
              className="p-2 rounded-xl text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)] transition-colors cursor-pointer"
              title="Attach document or note"
            >
              <span className="material-symbols-outlined text-xl">attach_file</span>
            </button>

            <textarea
              ref={textareaRef}
              rows={1}
              value={inputText}
              onChange={handleTextareaChange}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything about this course..."
              className="flex-1 bg-transparent border-0 outline-none resize-none text-sm text-[var(--ink)] placeholder:text-[var(--muted)] font-sans py-2 px-1 max-h-40 min-h-[44px]"
            />

            <div className="flex items-center gap-1.5 self-end">
              <button
                type="button"
                className="p-2 rounded-xl text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)] transition-colors cursor-pointer"
                title="Use Microphone"
              >
                <span className="material-symbols-outlined text-xl">mic</span>
              </button>

              <button
                type="submit"
                disabled={!inputText.trim() || isLoading}
                className="w-10 h-10 rounded-xl bg-[var(--ink)] text-white hover:bg-[var(--ink-soft)] disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-all cursor-pointer shadow-xs"
                title="Send Message"
                aria-label="Send Message"
              >
                <span className="material-symbols-outlined text-lg">arrow_upward</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 mt-1 px-1 border-t border-[var(--border)]/40 text-[11px] font-mono text-[var(--muted)]">
            <span className="flex items-center gap-1 text-[var(--accent)] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--verified)]" />
              Grounded Index: {course?.code} (Unit 2)
            </span>
            <span>Enter to send • Shift + Enter for new line</span>
          </div>
        </form>
      </div>
    </section>
  );
}
