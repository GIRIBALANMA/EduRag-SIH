import React, { useState, useRef, useEffect } from "react";

export default function ChatCanvas({
  course,
  activeCitationId,
  onSelectCitation,
  onSendMessage,
  isLoading,
  onToggleSourceRail,
  isSourceRailOpen,
  onOpenFormulas,
  onOpenPyqs,
  onOpenQuiz
}) {
  const [inputText, setInputText] = useState("");
  const [copiedMessageId, setCopiedMessageId] = useState(null);
  const [selectedChapter, setSelectedChapter] = useState("all");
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

  // Inline Markdown & Citation Tokens Renderer
  const renderInlineTokens = (rawText, citations) => {
    if (!rawText) return null;

    // Split by citations [1], [2], bold **...**, italics *...*, and math $...$
    const regex = /(\[\d+\]|\*\*[^*]+\*\*|\*[^*]+\*|\$[^$]+\$)/g;
    const tokens = rawText.split(regex);

    return tokens.map((token, idx) => {
      if (!token) return null;

      // Citation [1]
      const citeMatch = token.match(/^\[(\d+)\]$/);
      if (citeMatch) {
        const citeNum = parseInt(citeMatch[1], 10);
        const citationObj = citations?.find((c) => c.id === citeNum);
        const targetId = citationObj?.sourceId || `src-${citeNum}`;
        const isFocused = activeCitationId === targetId || activeCitationId === citeNum;

        return (
          <button
            key={idx}
            type="button"
            onClick={() => onSelectCitation(targetId)}
            className={`citation-chip ${isFocused ? "citation-chip-active" : ""}`}
            title={`Inspect NCERT Page Source Evidence [${citeNum}] in Reference Rail`}
            aria-label={`Citation [${citeNum}]`}
          >
            [{citeNum}]
          </button>
        );
      }

      // Bold **text**
      if (token.startsWith("**") && token.endsWith("**")) {
        return (
          <strong key={idx} className="font-semibold text-slate-900 dark:text-slate-100">
            {token.slice(2, -2)}
          </strong>
        );
      }

      // Italic *text*
      if (token.startsWith("*") && token.endsWith("*") && token.length > 2) {
        return (
          <em key={idx} className="italic text-slate-500 dark:text-slate-400">
            {token.slice(1, -1)}
          </em>
        );
      }

      // Math $text$
      if (token.startsWith("$") && token.endsWith("$") && token.length > 2) {
        return (
          <span
            key={idx}
            className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-medium px-1 py-0.5 bg-slate-100 dark:bg-slate-800 rounded"
          >
            {token.slice(1, -1)}
          </span>
        );
      }

      return <span key={idx}>{token}</span>;
    });
  };

  // Render text with Markdown headings, lists, formulas, and citation chips
  const renderMessageContent = (text, citations) => {
    if (!text) return null;

    const lines = text.split("\n");
    const elements = [];
    let currentParagraph = [];

    const flushParagraph = (key) => {
      if (currentParagraph.length > 0) {
        const fullText = currentParagraph.join(" ");
        elements.push(
          <p key={key} className="text-sm text-slate-600 dark:text-slate-300 font-normal leading-relaxed my-1.5">
            {renderInlineTokens(fullText, citations)}
          </p>
        );
        currentParagraph = [];
      }
    };

    lines.forEach((line, lineIdx) => {
      const trimmed = line.trim();

      if (!trimmed) {
        flushParagraph(`p-${lineIdx}`);
        return;
      }

      // Heading ###
      if (trimmed.startsWith("### ")) {
        flushParagraph(`p-${lineIdx}`);
        elements.push(
          <h4
            key={`h-${lineIdx}`}
            className="font-heading font-semibold text-sm text-slate-800 dark:text-slate-100 mt-3 mb-1.5 flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
            {renderInlineTokens(trimmed.replace("### ", ""), citations)}
          </h4>
        );
        return;
      }

      // Formula block $$ ... $$
      if (trimmed.startsWith("$$") && trimmed.endsWith("$$")) {
        flushParagraph(`p-${lineIdx}`);
        elements.push(
          <div
            key={`formula-${lineIdx}`}
            className="my-2.5 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 font-mono text-xs sm:text-sm text-indigo-600 dark:text-indigo-400 font-medium tracking-wide shadow-xs overflow-x-auto"
          >
            {trimmed.slice(2, -2).trim()}
          </div>
        );
        return;
      }

      // Numbered list item: 1. , 2. , 3.
      const listMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
      if (listMatch) {
        flushParagraph(`p-${lineIdx}`);
        elements.push(
          <div key={`li-${lineIdx}`} className="flex items-start gap-2.5 my-1.5 pl-1">
            <span className="w-5 h-5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-heading text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border border-indigo-200 dark:border-indigo-800">
              {listMatch[1]}
            </span>
            <div className="text-sm text-slate-600 dark:text-slate-300 font-normal leading-relaxed flex-1">
              {renderInlineTokens(listMatch[2], citations)}
            </div>
          </div>
        );
        return;
      }

      currentParagraph.push(trimmed);
    });

    flushParagraph("p-final");

    return <div className="space-y-1 font-sans">{elements}</div>;
  };

  // High School Prompt Suggestions tailored per subject
  const getSubjectSuggestions = () => {
    const code = (course?.code || "").toLowerCase();
    if (code.includes("phy")) {
      return [
        "State Lenz's law and explain conservation of energy with NCERT citation.",
        "Derive Lens Maker's formula step-by-step with diagram reference.",
        "Explain Gauss's law application for an infinite line charge (3 Marks).",
        "What is the principle and working of a Cyclotron?"
      ];
    } else if (code.includes("chem")) {
      return [
        "Explain Aldol Condensation with reaction mechanism and conditions.",
        "Derive Nernst equation for a Daniell Cell at 298 K.",
        "State Raoult's law for volatile solutes and define ideal solutions.",
        "What is Cannizzaro reaction? Give chemical equation."
      ];
    } else if (code.includes("math")) {
      return [
        "What is Integration by Parts formula, ILATE rule, and how do we solve ∫ x · sin(x) dx?",
        "Find the shortest distance between two skew lines in 3D Space (5 Marks).",
        "Explain Bayes' Theorem with a solved Board problem.",
        "Solve homogeneous differential equation dy/dx = (x+y)/x."
      ];
    } else if (code.includes("bio")) {
      return [
        "Explain Mendel's Law of Independent Assortment with Dihybrid Cross.",
        "Describe Central Dogma of Molecular Biology with Replication and Transcription.",
        "What are the steps involved in Recombinant DNA Technology (rDNA)?",
        "Draw structure of a typical Human Antibody molecule with labels."
      ];
    } else {
      return [
        "What is binary search algorithm and what is its time complexity in Python?",
        "Explain SQL Joins with INNER JOIN and LEFT JOIN examples.",
        "Difference between Parameters and Arguments in Python functions.",
        "Explain Stack data structure operations (PUSH and POP)."
      ];
    }
  };

  const suggestions = getSubjectSuggestions();

  return (
    <section className="flex-1 flex flex-col h-full bg-[var(--surface)] relative overflow-hidden">
      {/* 8. Course Context Banner & Chapter Selector */}
      <div className="px-6 py-3 border-b border-[var(--border)] bg-[var(--surface-soft)]/60 flex items-center justify-between flex-wrap gap-3 shrink-0">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`text-[10px] font-heading font-extrabold px-2 py-0.5 rounded-md text-white uppercase tracking-wider ${
                course?.subjectColor === "physics"
                  ? "bg-sky-600"
                  : course?.subjectColor === "chemistry"
                  ? "bg-emerald-600"
                  : course?.subjectColor === "maths"
                  ? "bg-purple-600"
                  : course?.subjectColor === "biology"
                  ? "bg-rose-600"
                  : "bg-amber-600"
              }`}
            >
              {course?.gradeLabel || "Class 12th"}
            </span>

            <h2 className="font-heading font-bold text-base text-[var(--ink)]">
              {course?.code || "PHY-12"} — {course?.title || "Physics"}
            </h2>
            <span className="text-[var(--muted)] text-xs">•</span>
            <span className="font-mono text-xs text-[var(--muted)]">
              {course?.textbook || "NCERT Textbook"}
            </span>
          </div>

          <div className="flex items-center gap-3 mt-1 text-xs">
            <div className="flex items-center gap-1.5 text-[var(--ink-soft)] font-medium">
              <span className="material-symbols-outlined text-sm text-[var(--muted)]">auto_stories</span>
              <select
                value={selectedChapter}
                onChange={(e) => setSelectedChapter(e.target.value)}
                className="bg-transparent text-xs text-[var(--ink)] font-semibold focus:outline-none cursor-pointer border-b border-dashed border-[var(--border)] max-w-xs truncate"
              >
                <option value="all">All Indexed NCERT Chapters ({course?.chapters?.length || 8})</option>
                {course?.chapters?.map((ch, idx) => (
                  <option key={idx} value={ch.title}>
                    {ch.title} {ch.weightage ? `[${ch.weightage}]` : ""}
                  </option>
                ))}
              </select>
            </div>

            <span className="text-[var(--muted)]">•</span>

            <span className="inline-flex items-center gap-1 font-heading text-[11px] text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              NCERT Grounded & Verified
            </span>
          </div>
        </div>

        {/* Action buttons on banner */}
        <div className="flex items-center gap-2">
          {onOpenQuiz && (
            <button
              onClick={onOpenQuiz}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-heading font-bold hover:bg-emerald-500/20 transition-all cursor-pointer shadow-2xs"
              title="Test your understanding with 3 NCERT-grounded MCQs"
            >
              <span className="material-symbols-outlined text-sm">quiz</span>
              <span>Test Concept</span>
            </button>
          )}

          {onToggleSourceRail && (
            <button
              onClick={onToggleSourceRail}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-heading font-bold transition-all cursor-pointer shadow-2xs ${
                isSourceRailOpen
                  ? "bg-[var(--surface)] text-[var(--accent)] border-[var(--accent)]"
                  : "bg-[var(--surface-soft)] text-[var(--ink-soft)] hover:text-[var(--ink)] border-[var(--border)]"
              }`}
              title="Toggle Grounded Sources Sidebar"
            >
              <span className="material-symbols-outlined text-sm text-[var(--accent)]">
                auto_stories
              </span>
              <span>NCERT Sources ({course?.sources?.length || 0})</span>
            </button>
          )}
        </div>
      </div>

      {/* 9. Scrollable Message Thread */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
        {/* Empty State if no messages */}
        {(!course?.messages || course.messages.length === 0) && (
          <div className="max-w-xl mx-auto my-8 text-center p-8 rounded-3xl border border-dashed border-[var(--border)] bg-gradient-to-b from-[var(--surface-soft)]/50 to-transparent">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center mx-auto mb-3 shadow-lg">
              <span className="material-symbols-outlined text-3xl">school</span>
            </div>
            <h3 className="font-heading font-bold text-lg text-[var(--ink)] mb-1">
              Ask your {course?.title || "NCERT"} Doubt.
            </h3>
            <p className="text-xs text-[var(--muted)] leading-relaxed mb-5 max-w-md mx-auto">
              Get instant step-by-step explanations, formulas, derivations, and exact NCERT page citations for Class 10th-12th CBSE & State Boards.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left">
              {suggestions.map((sugg, i) => (
                <button
                  key={i}
                  onClick={() => onSendMessage(sugg)}
                  className="p-3 rounded-xl bg-[var(--surface)] hover:bg-[var(--surface-soft)] border border-[var(--border)] text-xs text-[var(--ink-soft)] font-medium transition-all cursor-pointer glow-card flex items-start gap-2"
                >
                  <span className="material-symbols-outlined text-sm text-[var(--accent)] shrink-0 mt-0.5">
                    help_outline
                  </span>
                  <span>"{sugg}"</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Message bubbles */}
        {course?.messages?.map((msg) => {
          const isUser = msg.sender === "user";
          return (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-3xl ${isUser ? "ml-auto flex-row-reverse" : "mr-auto"} animate-entrance`}
            >
              {/* Avatar */}
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${
                  isUser
                    ? "bg-indigo-600 text-white font-bold text-sm"
                    : "bg-gradient-to-br from-indigo-500 to-purple-600 text-white"
                }`}
              >
                {isUser ? (
                  "You"
                ) : (
                  <span className="material-symbols-outlined text-xl">psychology</span>
                )}
              </div>

              {/* Bubble */}
              <div
                className={`flex-1 rounded-2xl p-4 shadow-xs border ${
                  isUser
                    ? "bg-gradient-to-br from-indigo-600 to-indigo-700 text-white border-indigo-700"
                    : "bg-[var(--surface)] border-[var(--border)]"
                }`}
              >
                {/* Header info */}
                <div className="flex items-center justify-between gap-2 mb-2 pb-1.5 border-b border-black/5 dark:border-white/5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-heading font-bold text-xs ${
                        isUser ? "text-indigo-100" : "text-[var(--ink)]"
                      }`}
                    >
                      {isUser ? "Your Doubt" : "EduRAG AI Tutor"}
                    </span>

                    {!isUser && msg.grounded && (
                      <span className="inline-flex items-center gap-1 font-heading text-[10px] text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        NCERT Grounded
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1 text-[11px] opacity-70">
                    <span>{msg.timestamp}</span>
                    <button
                      onClick={() => handleCopyText(msg.id, msg.text)}
                      className="p-1 rounded hover:bg-black/10 transition-colors ml-1"
                      title="Copy message"
                    >
                      <span className="material-symbols-outlined text-xs">
                        {copiedMessageId === msg.id ? "check" : "content_copy"}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Content */}
                {isUser ? (
                  <p className="text-sm font-sans leading-relaxed text-white font-medium">
                    {msg.text}
                  </p>
                ) : (
                  <div>
                    {renderMessageContent(msg.text, msg.citations)}

                    {/* Quick Active Recall Action after AI Response */}
                    <div className="mt-4 pt-3 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={onOpenQuiz}
                          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-xs font-heading font-bold hover:bg-emerald-500/20 transition-all cursor-pointer"
                          title="Practice 3 MCQs on this concept"
                        >
                          <span className="material-symbols-outlined text-sm">quiz</span>
                          <span>Test Concept (Quiz)</span>
                        </button>

                        <button
                          onClick={onOpenFormulas}
                          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30 text-xs font-heading font-bold hover:bg-indigo-500/20 transition-all cursor-pointer"
                          title="Quick Formula Sheet"
                        >
                          <span className="material-symbols-outlined text-sm">functions</span>
                          <span>Formula Sheet</span>
                        </button>
                      </div>

                      {msg.citations && msg.citations.length > 0 && (
                        <span className="text-[11px] text-[var(--muted)] font-mono">
                          {msg.citations.length} NCERT Pages Cited
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex gap-3 max-w-xl mr-auto animate-entrance">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-xl animate-spin">
                progress_activity
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-xs flex items-center gap-3">
              <div className="flex space-x-1.5">
                <div className="w-2 h-2 rounded-full bg-[var(--accent)] animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-[var(--accent)] animate-bounce [animation-delay:0.2s]" />
                <div className="w-2 h-2 rounded-full bg-[var(--accent)] animate-bounce [animation-delay:0.4s]" />
              </div>
              <span className="text-xs font-medium text-[var(--muted)]">
                Retrieving NCERT passages & generating grounded solution...
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 10. Floating Prompt Suggestions & Chat Input Box */}
      <div className="p-4 border-t border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md">
        {/* Quick Question Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-2 scrollbar-none">
          <span className="text-[11px] font-heading font-bold text-[var(--muted)] uppercase tracking-wider shrink-0">
            Suggested:
          </span>
          {suggestions.slice(0, 3).map((sugg, idx) => (
            <button
              key={idx}
              onClick={() => onSendMessage(sugg)}
              className="px-3 py-1 rounded-xl text-xs font-medium bg-[var(--surface-soft)] hover:bg-[var(--border)] text-[var(--ink-soft)] border border-[var(--border)] transition-all shrink-0 cursor-pointer truncate max-w-xs"
            >
              {sugg}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="flex items-end gap-2 bg-[var(--surface-soft)] border border-[var(--border)] rounded-2xl p-2 focus-within:ring-2 focus-within:ring-[var(--accent)] focus-within:border-transparent transition-all shadow-inner"
        >
          <button
            type="button"
            onClick={onOpenFormulas}
            className="p-2 rounded-xl text-[var(--muted)] hover:text-indigo-600 hover:bg-[var(--surface)] transition-colors cursor-pointer"
            title="Insert Formula or Law"
          >
            <span className="material-symbols-outlined text-xl">functions</span>
          </button>

          <textarea
            ref={textareaRef}
            rows={1}
            value={inputText}
            onChange={handleTextareaChange}
            onKeyDown={handleKeyDown}
            placeholder={`Ask a ${course?.title || "NCERT"} doubt, numerical problem, derivation, or formula... (Press Enter)`}
            className="flex-1 bg-transparent border-0 focus:outline-none text-sm text-[var(--ink)] placeholder-[var(--muted)] resize-none py-1.5 px-2 max-h-36 font-sans"
          />

          <button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className="w-10 h-10 rounded-xl btn-primary flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0 transition-all shadow-md"
            title="Ask NCERT AI Tutor"
          >
            <span className="material-symbols-outlined text-xl">arrow_upward</span>
          </button>
        </form>
      </div>
    </section>
  );
}
