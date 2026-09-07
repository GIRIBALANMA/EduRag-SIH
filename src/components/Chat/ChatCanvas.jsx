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
            title={`Inspect NCERT Page Evidence [${citeNum}]`}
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
            className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-medium px-1.5 py-0.5 bg-indigo-50/70 dark:bg-indigo-950/70 border border-indigo-200/50 dark:border-indigo-800/50 rounded-md"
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
            className="font-heading font-bold text-sm text-slate-800 dark:text-slate-100 mt-3 mb-1.5 flex items-center gap-2"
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
            className="my-2.5 p-3.5 rounded-xl bg-indigo-50/40 dark:bg-slate-900 border border-indigo-100 dark:border-slate-800 font-mono text-xs sm:text-sm text-indigo-700 dark:text-indigo-300 font-semibold tracking-wide shadow-xs overflow-x-auto"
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
          <div key={`li-${lineIdx}`} className="flex items-start gap-2.5 my-2 pl-1">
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

  // High School Prompt Suggestions tailored per subject with marks badges
  const getSubjectSuggestions = () => {
    const code = (course?.code || "").toLowerCase();
    if (code.includes("phy")) {
      return [
        { label: "⚡ Lenz's Law & Energy", query: "State Lenz's law and explain conservation of energy with NCERT citation.", badge: "3 Marks Board" },
        { label: "📐 Lens Maker's Formula", query: "Derive Lens Maker's formula step-by-step with diagram reference.", badge: "5 Marks Derivation" },
        { label: "⭐ Gauss's Law Wire", query: "Explain Gauss's law application for an infinite line charge.", badge: "High Yield" },
        { label: "🎯 Cyclotron Working", query: "What is the principle and working of a Cyclotron?", badge: "CBSE Frequent" }
      ];
    } else if (code.includes("chem")) {
      return [
        { label: "🧪 Aldol Condensation", query: "Explain Aldol Condensation with reaction mechanism and conditions.", badge: "Name Reaction" },
        { label: "⚡ Nernst Equation", query: "Derive Nernst equation for a Daniell Cell at 298 K.", badge: "5 Marks Numerical" },
        { label: "⭐ Raoult's Law", query: "State Raoult's law for volatile solutes and define ideal solutions.", badge: "High Yield" },
        { label: "🎯 Cannizzaro Reaction", query: "What is Cannizzaro reaction? Give chemical equation.", badge: "Board Frequent" }
      ];
    } else if (code.includes("math")) {
      return [
        { label: "📐 Integration by Parts", query: "What is Integration by Parts formula, ILATE rule, and solve ∫ x · sin(x) dx?", badge: "4 Marks Calculus" },
        { label: "⭐ Shortest 3D Distance", query: "Find the shortest distance between two skew lines in 3D Space.", badge: "Guaranteed 5M" },
        { label: "🎯 Bayes' Theorem", query: "Explain Bayes' Theorem with a solved Board problem.", badge: "Section D" },
        { label: "⚡ Homogeneous Diff Eq", query: "Solve homogeneous differential equation dy/dx = (x+y)/x.", badge: "High Yield" }
      ];
    } else if (code.includes("bio")) {
      return [
        { label: "🧬 Mendel's Dihybrid Cross", query: "Explain Mendel's Law of Independent Assortment with Dihybrid Cross.", badge: "5 Marks Genetics" },
        { label: "⭐ Central Dogma", query: "Describe Central Dogma of Molecular Biology with Replication.", badge: "Top NEET" },
        { label: "⚡ rDNA Technology", query: "What are the steps involved in Recombinant DNA Technology (rDNA)?", badge: "High Yield" },
        { label: "🎯 Antibody Structure", query: "Draw structure of a typical Human Antibody molecule with labels.", badge: "3 Marks Diagram" }
      ];
    } else {
      return [
        { label: "💻 Binary Search Algorithm", query: "What is binary search algorithm and what is its time complexity in Python?", badge: "Algorithm" },
        { label: "⭐ SQL Table Joins", query: "Explain SQL Joins with INNER JOIN and LEFT JOIN examples.", badge: "5 Marks SQL" },
        { label: "⚡ Function Parameters", query: "Difference between Parameters and Arguments in Python functions.", badge: "High Yield" },
        { label: "🎯 Stack PUSH / POP", query: "Explain Stack data structure operations (PUSH and POP).", badge: "Python DS" }
      ];
    }
  };

  const suggestions = getSubjectSuggestions();

  return (
    <section className="flex-1 flex flex-col h-full bg-slate-50/50 dark:bg-[#0B1120] relative overflow-hidden">
      {/* 8. Course Context Banner & Chapter Selector */}
      <div className="px-6 py-2.5 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md flex items-center justify-between flex-wrap gap-3 shrink-0 shadow-2xs">
        <div className="flex items-center gap-3 flex-wrap">
          {/* Subject Badge & Info */}
          <div className="flex items-center gap-2">
            <div
              className={`w-7 h-7 rounded-xl flex items-center justify-center text-white font-bold shadow-xs shrink-0 ${
                course?.subjectColor === "physics"
                  ? "bg-sky-600 shadow-sky-500/20"
                  : course?.subjectColor === "chemistry"
                  ? "bg-emerald-600 shadow-emerald-500/20"
                  : course?.subjectColor === "maths"
                  ? "bg-purple-600 shadow-purple-500/20"
                  : course?.subjectColor === "biology"
                  ? "bg-rose-600 shadow-rose-500/20"
                  : "bg-amber-600 shadow-amber-500/20"
              }`}
            >
              <span className="material-symbols-outlined text-base">
                {course?.icon || "school"}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="font-heading font-extrabold text-xs text-[var(--ink)] tracking-tight">
                {course?.code || "PHY-12"} • {course?.title || "Physics"}
              </span>
              <span className="text-[10px] font-heading font-bold px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/60">
                {course?.gradeLabel || "Class 12th"}
              </span>
            </div>
          </div>

          <span className="hidden md:inline text-slate-300 dark:text-slate-700">•</span>

          {/* Textbook Badge */}
          <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[var(--surface-soft)] text-slate-600 dark:text-slate-300 border border-[var(--border)] text-xs font-heading font-medium">
            <span className="material-symbols-outlined text-xs text-indigo-500">menu_book</span>
            <span className="truncate max-w-[200px]">{course?.textbook || "NCERT Textbook"}</span>
          </div>

          <span className="hidden sm:inline text-slate-300 dark:text-slate-700">•</span>

          {/* Chapter Selector Pill */}
          <div className="flex items-center relative">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-heading text-[var(--ink)] shadow-2xs hover:border-indigo-300 transition-colors">
              <span className="material-symbols-outlined text-xs text-emerald-500">auto_stories</span>
              <select
                value={selectedChapter}
                onChange={(e) => setSelectedChapter(e.target.value)}
                className="bg-transparent text-xs text-[var(--ink)] font-semibold focus:outline-none cursor-pointer pr-4 max-w-[240px] truncate"
                aria-label="Select NCERT Chapter"
              >
                <option value="all">All NCERT Chapters ({course?.chapters?.length || 8})</option>
                {course?.chapters?.map((ch, idx) => (
                  <option key={idx} value={ch.title}>
                    {ch.title} {ch.weightage ? `[${ch.weightage}]` : ""}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Action buttons on banner */}
        <div className="flex items-center gap-2">
          {onOpenQuiz && (
            <button
              onClick={onOpenQuiz}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-emerald-500/30 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-heading font-bold hover:scale-102 transition-all cursor-pointer shadow-xs"
              title="Test your understanding with 3 NCERT-grounded MCQs"
            >
              <span className="material-symbols-outlined text-sm text-emerald-500">quiz</span>
              <span>Test Concept</span>
            </button>
          )}

          {onToggleSourceRail && (
            <button
              onClick={onToggleSourceRail}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-heading font-bold transition-all cursor-pointer shadow-xs ${
                isSourceRailOpen
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-indigo-500/20"
                  : "bg-[var(--surface-soft)] text-[var(--ink)] hover:bg-[var(--surface)] border-[var(--border)]"
              }`}
              title="Toggle Grounded Sources Sidebar"
            >
              <span className="material-symbols-outlined text-sm">
                auto_stories
              </span>
              <span>Sources ({course?.sources?.length || 0})</span>
            </button>
          )}
        </div>
      </div>

      {/* 9. Scrollable Message Thread */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
        {/* Empty State Hero */}
        {(!course?.messages || course.messages.length === 0) && (
          <div className="max-w-2xl mx-auto my-6 text-center p-8 rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-sm animate-entrance">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center mx-auto mb-3 shadow-lg shadow-indigo-500/25">
              <span className="material-symbols-outlined text-3xl">school</span>
            </div>
            <h3 className="font-heading font-extrabold text-xl text-[var(--ink)] mb-1">
              Ask your {course?.title || "NCERT"} Doubt
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6 max-w-md mx-auto">
              Get step-by-step solutions, derivations, formulas, and exact NCERT page citations for Class 10th–12th Boards.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              {suggestions.map((sugg, i) => (
                <button
                  key={i}
                  onClick={() => onSendMessage(sugg.query)}
                  className="p-3.5 rounded-2xl bg-[var(--surface-soft)] hover:bg-indigo-50 dark:hover:bg-indigo-950/40 border border-[var(--border)] hover:border-indigo-300 dark:hover:border-indigo-800 text-xs text-[var(--ink)] font-medium transition-all cursor-pointer glow-card flex flex-col justify-between gap-2"
                >
                  <div className="flex items-start gap-2">
                    <span className="font-heading font-bold text-xs text-indigo-600 dark:text-indigo-400">
                      {sugg.label}
                    </span>
                  </div>
                  <span className="text-[10px] font-heading font-bold text-slate-500 self-start px-2 py-0.5 rounded-md bg-[var(--surface)] border border-[var(--border)]">
                    {sugg.badge}
                  </span>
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
              className={`flex gap-3.5 max-w-3xl ${isUser ? "ml-auto flex-row-reverse" : "mr-auto"} animate-entrance`}
            >
              {/* Avatar */}
              <div
                className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                  isUser
                    ? "bg-indigo-600 text-white font-heading font-bold text-xs"
                    : "bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 text-white shadow-indigo-500/20"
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
                className={`flex-1 rounded-2xl p-5 shadow-xs border ${
                  isUser
                    ? "bg-gradient-to-r from-indigo-600 to-indigo-700 text-white border-indigo-700 rounded-tr-sm"
                    : "bg-[var(--surface)] border-[var(--border)] rounded-tl-sm"
                }`}
              >
                {/* Header info */}
                <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b border-black/5 dark:border-white/5">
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
                        NCERT Verified
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1 text-[11px] opacity-70">
                    <span>{msg.timestamp}</span>
                    <button
                      onClick={() => handleCopyText(msg.id, msg.text)}
                      className="p-1 rounded hover:bg-black/10 transition-colors ml-1 cursor-pointer"
                      title="Copy text"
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
                      <div className="flex items-center gap-2">
                        <button
                          onClick={onOpenQuiz}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 text-xs font-heading font-bold hover:scale-102 transition-all cursor-pointer shadow-xs"
                          title="Practice 3 MCQs on this concept"
                        >
                          <span className="material-symbols-outlined text-sm text-emerald-500">quiz</span>
                          <span>Test Concept (Quiz)</span>
                        </button>

                        <button
                          onClick={onOpenFormulas}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs font-heading font-bold hover:scale-102 transition-all cursor-pointer shadow-xs"
                          title="Quick Formula Sheet"
                        >
                          <span className="material-symbols-outlined text-sm text-indigo-500">functions</span>
                          <span>Formula Sheet</span>
                        </button>
                      </div>

                      {msg.citations && msg.citations.length > 0 && (
                        <span className="text-[11px] text-slate-500 font-mono">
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
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center shrink-0 shadow-sm">
              <span className="material-symbols-outlined text-xl animate-spin">
                progress_activity
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-xs flex items-center gap-3">
              <div className="flex space-x-1.5">
                <div className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce [animation-delay:0.2s]" />
                <div className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce [animation-delay:0.4s]" />
              </div>
              <span className="text-xs font-medium text-slate-500">
                Retrieving NCERT passages & preparing grounded explanation...
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 10. Floating Prompt Suggestions & Chat Input Box */}
      <div className="p-4 border-t border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md">
        {/* Quick Question Chips */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2.5 mb-2 scrollbar-none">
          <span className="text-[11px] font-heading font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 shrink-0">
            <span className="material-symbols-outlined text-xs">auto_awesome</span>
            High-Yield:
          </span>
          {suggestions.map((sugg, idx) => (
            <button
              key={idx}
              onClick={() => onSendMessage(sugg.query)}
              className="px-3 py-1.5 rounded-xl text-xs font-heading font-semibold bg-[var(--surface-soft)] hover:bg-indigo-50 dark:hover:bg-indigo-950/60 text-slate-700 dark:text-slate-200 border border-[var(--border)] hover:border-indigo-300 transition-all shrink-0 cursor-pointer flex items-center gap-1.5 shadow-2xs hover:scale-102"
              title={sugg.query}
            >
              <span>{sugg.label}</span>
              <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-md bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/60">
                {sugg.badge}
              </span>
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="flex items-end gap-2 bg-[var(--surface-soft)] border border-[var(--border)] rounded-2xl p-2 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-transparent transition-all shadow-inner"
        >
          <button
            type="button"
            onClick={onOpenFormulas}
            className="p-2 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-[var(--surface)] transition-colors cursor-pointer"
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
            placeholder={`Ask any ${course?.title || "NCERT"} doubt, numerical, derivation, or formula... (Press Enter)`}
            className="flex-1 bg-transparent border-0 focus:outline-none text-sm text-[var(--ink)] placeholder:text-slate-400 resize-none py-1.5 px-2 max-h-36 font-sans font-normal"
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
