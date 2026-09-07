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
  const [copiedFormula, setCopiedFormula] = useState(false);
  const [savedToArchiveId, setSavedToArchiveId] = useState(null);
  const [selectedChapter, setSelectedChapter] = useState("all");
  const [aiMode, setAiMode] = useState("cbse"); // "cbse" | "competitive" | "eli10"
  const [showMathSymbols, setShowMathSymbols] = useState(false);
  const [isSpeakingId, setIsSpeakingId] = useState(null);

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const mathSymbolsRef = useRef(null);

  // Close math symbols popover on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (mathSymbolsRef.current && !mathSymbolsRef.current.contains(e.target)) {
        setShowMathSymbols(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Auto-scroll to bottom of conversation
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [course?.messages, isLoading]);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!inputText.trim() || isLoading) return;
    onSendMessage(inputText, aiMode);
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

  const handleCopyFormula = (formulaStr) => {
    navigator.clipboard.writeText(formulaStr);
    setCopiedFormula(true);
    setTimeout(() => setCopiedFormula(false), 2000);
  };

  const handleSaveToArchive = (id) => {
    setSavedToArchiveId(id);
    setTimeout(() => setSavedToArchiveId(null), 2500);
  };

  // Text to Speech for student audible learning
  const handleSpeak = (id, text) => {
    if (!("speechSynthesis" in window)) return;

    if (isSpeakingId === id) {
      window.speechSynthesis.cancel();
      setIsSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    // Clean text of markdown and citations
    const cleanText = text
      .replace(/\[\d+\]/g, "")
      .replace(/###/g, "")
      .replace(/\*\*/g, "")
      .replace(/\$\$[\s\S]*?\$\$/g, "Formula block")
      .replace(/\$/g, "");

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.onend = () => setIsSpeakingId(null);
    utterance.onerror = () => setIsSpeakingId(null);

    setIsSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  };

  const insertMathSymbol = (sym) => {
    setInputText((prev) => prev + sym);
    textareaRef.current?.focus();
  };

  // Convert raw LaTeX commands into clean, readable mathematical text notation
  const cleanMathText = (str) => {
    if (!str) return "";
    let res = str;
    // Fractions: \frac{a}{b} -> (a / b), \frac{d\Phi_B}{dt} -> (dΦ_B / dt)
    res = res.replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "($1 / $2)");
    // Standard math, physics & chemistry notation replacements
    res = res
      .replace(/\\mathcal\{E\}/g, "ℰ")
      .replace(/\\mathcal\{O\}/g, "𝒪")
      .replace(/\\Phi_B/g, "Φ_B")
      .replace(/\\Phi/g, "Φ")
      .replace(/\\varepsilon_0/g, "ε₀")
      .replace(/\\varepsilon/g, "ε")
      .replace(/\\pi/g, "π")
      .replace(/\\theta/g, "θ")
      .replace(/\\mu_0/g, "μ₀")
      .replace(/\\mu_1/g, "μ₁")
      .replace(/\\mu_2/g, "μ₂")
      .replace(/\\mu/g, "μ")
      .replace(/\\lambda/g, "λ")
      .replace(/\\Delta/g, "Δ")
      .replace(/\\delta/g, "δ")
      .replace(/\\alpha/g, "α")
      .replace(/\\beta/g, "β")
      .replace(/\\gamma/g, "γ")
      .replace(/\\sigma/g, "σ")
      .replace(/\\rho/g, "ρ")
      .replace(/\\Omega/g, "Ω")
      .replace(/\\omega/g, "ω")
      .replace(/\\vec\{([^}]+)\}/g, "$1")
      .replace(/\\mathbf\{([^}]+)\}/g, "$1")
      .replace(/\\cdot/g, "·")
      .replace(/\\times/g, "×")
      .replace(/\\pm/g, "±")
      .replace(/\\approx/g, "≈")
      .replace(/\\implies/g, "⟹")
      .replace(/\\to/g, "→")
      .replace(/\\rightarrow/g, "→")
      .replace(/\\left\(/g, "(")
      .replace(/\\right\)/g, ")")
      .replace(/\\left\[/g, "[")
      .replace(/\\right\]/g, "]")
      .replace(/\\left\|/g, "|")
      .replace(/\\right\|/g, "|")
      .replace(/\\left\\{/g, "{")
      .replace(/\\right\\}/g, "}")
      .replace(/\\int/g, "∫")
      .replace(/\\sum/g, "Σ")
      .replace(/\\sqrt\{([^}]+)\}/g, "√($1)")
      .replace(/\\sqrt/g, "√")
      .replace(/\\text\{([^}]+)\}/g, "$1")
      .replace(/\\circ/g, "°")
      .replace(/\\perp/g, "⊥")
      .replace(/\\parallel/g, "∥")
      .replace(/\\quad/g, " ")
      .replace(/\\qquad/g, "  ")
      .replace(/\\;/g, " ")
      .replace(/\\,/g, " ")
      .replace(/\\!/g, "")
      .replace(/\\log_\{10\}/g, "log₁₀")
      .replace(/\\log_10/g, "log₁₀")
      .replace(/\\log/g, "log")
      .replace(/\\ln/g, "ln")
      .replace(/\\sin/g, "sin")
      .replace(/\\cos/g, "cos")
      .replace(/\\tan/g, "tan")
      .replace(/\\sec/g, "sec")
      .replace(/\\csc/g, "csc")
      .replace(/\\cot/g, "cot")
      .replace(/\\xrightarrow\[(.*?)\]\{(.*?)\}/g, " ──[$2]──> ")
      .replace(/\\xrightarrow\{(.*?)\}/g, " ──[$1]──> ")
      .replace(/\\/g, ""); // remove any leftover backslashes

    // Clean double-parens: ((a / b)) -> (a / b)
    res = res.replace(/\(\(([^\)]+)\)\)/g, "($1)");
    return res;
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

      // Math $text$ -> clean math notation
      if (token.startsWith("$") && token.endsWith("$") && token.length > 2) {
        const cleanInline = cleanMathText(token.slice(1, -1));
        return (
          <span
            key={idx}
            className="font-mono text-xs text-indigo-600 dark:text-indigo-400 font-semibold px-1.5 py-0.5 bg-indigo-50/90 dark:bg-indigo-950/90 border border-indigo-200/80 dark:border-indigo-800/80 rounded-md shadow-2xs"
          >
            {cleanInline}
          </span>
        );
      }

      return <span key={idx}>{token}</span>;
    });
  };

  // Render text with Markdown headings, lists, formulas, callout boxes, and citations
  const renderMessageContent = (text, citations) => {
    if (!text) return null;

    const lines = text.split("\n");
    const elements = [];
    let currentParagraph = [];

    const flushParagraph = (key) => {
      if (currentParagraph.length > 0) {
        const fullText = currentParagraph.join(" ");
        elements.push(
          <p key={key} className="text-sm text-slate-700 dark:text-slate-200 font-normal leading-relaxed my-2">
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

      // Golden Board Exam Tip Callout: 💡 Board Exam Tip: ...
      if (trimmed.startsWith("💡") || trimmed.toLowerCase().includes("board exam tip:") || trimmed.toLowerCase().includes("marking tip:")) {
        flushParagraph(`p-${lineIdx}`);
        elements.push(
          <div
            key={`tip-${lineIdx}`}
            className="my-3.5 p-3.5 rounded-2xl bg-amber-500/10 dark:bg-amber-950/40 border-2 border-amber-400/70 text-amber-900 dark:text-amber-200 flex items-start gap-3 shadow-xs animate-entrance"
          >
            <div className="w-7 h-7 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-xs font-bold text-sm">
              💡
            </div>
            <div className="flex-1 text-xs sm:text-sm font-sans leading-relaxed">
              <span className="font-heading font-extrabold uppercase tracking-wide text-amber-800 dark:text-amber-300 block mb-0.5 text-xs">
                Board Exam Marking Scheme Tip
              </span>
              {renderInlineTokens(trimmed.replace(/^💡\s*(Board Exam Tip:\s*)?/i, ""), citations)}
            </div>
          </div>
        );
        return;
      }

      // Warning / Common Trap Callout: ⚠️ ...
      if (trimmed.startsWith("⚠️") || trimmed.toLowerCase().includes("common mistake:")) {
        flushParagraph(`p-${lineIdx}`);
        elements.push(
          <div
            key={`warn-${lineIdx}`}
            className="my-3.5 p-3.5 rounded-2xl bg-rose-500/10 dark:bg-rose-950/40 border-2 border-rose-400/70 text-rose-900 dark:text-rose-200 flex items-start gap-3 shadow-xs animate-entrance"
          >
            <div className="w-7 h-7 rounded-xl bg-rose-500 text-white flex items-center justify-center shrink-0 shadow-xs font-bold text-sm">
              ⚠️
            </div>
            <div className="flex-1 text-xs sm:text-sm font-sans leading-relaxed">
              <span className="font-heading font-extrabold uppercase tracking-wide text-rose-800 dark:text-rose-300 block mb-0.5 text-xs">
                Common Student Exam Trap
              </span>
              {renderInlineTokens(trimmed.replace(/^⚠️\s*/, ""), citations)}
            </div>
          </div>
        );
        return;
      }

      // Heading ###
      if (trimmed.startsWith("### ")) {
        flushParagraph(`p-${lineIdx}`);
        elements.push(
          <h4
            key={`h-${lineIdx}`}
            className="font-heading font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100 mt-4 mb-2 flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-indigo-500 shadow-xs" />
            {renderInlineTokens(trimmed.replace("### ", ""), citations)}
          </h4>
        );
        return;
      }

      // Formula block $$ ... $$
      if (trimmed.startsWith("$$") && trimmed.endsWith("$$")) {
        flushParagraph(`p-${lineIdx}`);
        const formulaContent = cleanMathText(trimmed.slice(2, -2).trim());
        elements.push(
          <div
            key={`formula-${lineIdx}`}
            className="group relative my-3 p-4 rounded-2xl bg-indigo-50/60 dark:bg-slate-900 border-2 border-indigo-200 dark:border-slate-700 font-mono text-xs sm:text-sm text-indigo-700 dark:text-indigo-300 font-semibold tracking-wide shadow-xs overflow-x-auto flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-heading font-extrabold px-2 py-0.5 rounded-md bg-indigo-600 text-white uppercase tracking-wider">
                Formula
              </span>
              <span>{formulaContent}</span>
            </div>
            <button
              onClick={() => handleCopyFormula(formulaContent)}
              className="opacity-80 group-hover:opacity-100 px-2 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-heading font-bold flex items-center gap-1 transition-all cursor-pointer shrink-0 shadow-xs"
              title="Copy Formula Text"
            >
              <span className="material-symbols-outlined text-xs">
                {copiedFormula ? "check" : "content_copy"}
              </span>
              <span>{copiedFormula ? "Copied" : "Copy"}</span>
            </button>
          </div>
        );
        return;
      }

      // Numbered list item: 1. , 2. , 3.
      const listMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
      if (listMatch) {
        flushParagraph(`p-${lineIdx}`);
        elements.push(
          <div key={`li-${lineIdx}`} className="flex items-start gap-3 my-2 pl-1">
            <span className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-heading text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5 border border-indigo-300 dark:border-indigo-700 shadow-2xs">
              {listMatch[1]}
            </span>
            <div className="text-sm text-slate-700 dark:text-slate-200 font-normal leading-relaxed flex-1">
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
        { label: "📐 High-Yield Formula Sheet", query: "Provide all high-yield NCERT formulas, equations, and laws for Physics", badge: "Formula Sheet" },
        { label: "⚡ Lenz's Law & Energy", query: "State Lenz's law and explain conservation of energy with NCERT citation.", badge: "3 Marks Board" },
        { label: "📐 Lens Maker's Formula", query: "Derive Lens Maker's formula step-by-step with diagram reference.", badge: "5 Marks Derivation" },
        { label: "⭐ Gauss's Law Wire", query: "Explain Gauss's law application for an infinite line charge.", badge: "High Yield" }
      ];
    } else if (code.includes("chem")) {
      return [
        { label: "🧪 High-Yield Formula Sheet", query: "Provide all high-yield NCERT formulas, equations, and laws for Chemistry", badge: "Formula Sheet" },
        { label: "⚡ Nernst Equation", query: "Derive Nernst equation for a Daniell Cell at 298 K.", badge: "5 Marks Numerical" },
        { label: "🧪 Aldol Condensation", query: "Explain Aldol Condensation with reaction mechanism and conditions.", badge: "Name Reaction" },
        { label: "⭐ Raoult's Law", query: "State Raoult's law for volatile solutes and define ideal solutions.", badge: "High Yield" }
      ];
    } else if (code.includes("math")) {
      return [
        { label: "📐 High-Yield Formula Sheet", query: "Provide all high-yield NCERT formulas, equations, and laws for Mathematics", badge: "Formula Sheet" },
        { label: "📐 Integration by Parts", query: "What is Integration by Parts formula, ILATE rule, and solve ∫ x · sin(x) dx?", badge: "4 Marks Calculus" },
        { label: "⭐ Shortest 3D Distance", query: "Find the shortest distance between two skew lines in 3D Space.", badge: "Guaranteed 5M" },
        { label: "🎯 Bayes' Theorem", query: "Explain Bayes' Theorem with a solved Board problem.", badge: "Section D" }
      ];
    } else if (code.includes("bio")) {
      return [
        { label: "🧬 High-Yield Formula Sheet", query: "Provide all high-yield NCERT formulas, equations, and laws for Biology", badge: "Formula Sheet" },
        { label: "🧬 Mendel's Dihybrid Cross", query: "Explain Mendel's Law of Independent Assortment with Dihybrid Cross.", badge: "5 Marks Genetics" },
        { label: "⭐ Central Dogma", query: "Describe Central Dogma of Molecular Biology with Replication.", badge: "Top NEET" },
        { label: "⚡ rDNA Technology", query: "What are the steps involved in Recombinant DNA Technology (rDNA)?", badge: "High Yield" }
      ];
    } else {
      return [
        { label: "📐 High-Yield Formula Sheet", query: "Provide all high-yield NCERT formulas, equations, and laws for this course", badge: "Formula Sheet" },
        { label: "💻 Binary Search Algorithm", query: "What is binary search algorithm and what is its time complexity in Python?", badge: "Algorithm" },
        { label: "⭐ SQL Table Joins", query: "Explain SQL Joins with INNER JOIN and LEFT JOIN examples.", badge: "5 Marks SQL" },
        { label: "🎯 Stack PUSH / POP", query: "Explain Stack data structure operations (PUSH and POP).", badge: "Python DS" }
      ];
    }
  };

  const suggestions = getSubjectSuggestions();
  const mathSymbols = ["π", "θ", "∫", "Σ", "Δ", "α", "β", "λ", "μ", "Ω", "√", "→", "⇌", "ℰ", "Φ_B", "x²", "±", "≈"];

  return (
    <section className="flex-1 flex flex-col h-full bg-slate-50/50 dark:bg-[#0B1120] relative overflow-hidden">
      {/* 8. Course Context Banner, AI Mode Switcher & Chapter Selector */}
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

          <span className="hidden sm:inline text-slate-300 dark:text-slate-700">•</span>

          {/* Chapter Selector Pill */}
          <div className="hidden sm:flex items-center relative">
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-heading text-[var(--ink)] shadow-2xs hover:border-indigo-300 transition-colors">
              <span className="material-symbols-outlined text-xs text-emerald-500">auto_stories</span>
              <select
                value={selectedChapter}
                onChange={(e) => setSelectedChapter(e.target.value)}
                className="bg-transparent text-xs text-[var(--ink)] font-semibold focus:outline-none cursor-pointer pr-4 max-w-[200px] truncate"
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
              <span>Concept Quiz</span>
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
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-6">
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
                  onClick={() => onSendMessage(sugg.query, aiMode)}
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
          const isSpeaking = isSpeakingId === msg.id;
          const isSaved = savedToArchiveId === msg.id;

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

                  <div className="flex items-center gap-1.5 text-[11px] opacity-80">
                    {!isUser && (
                      <button
                        onClick={() => handleSpeak(msg.id, msg.text)}
                        className={`p-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1 ${
                          isSpeaking ? "bg-indigo-600 text-white" : "hover:bg-black/10 text-slate-500"
                        }`}
                        title={isSpeaking ? "Stop Voice Reader" : "Listen to Explanation (Audio)"}
                      >
                        <span className="material-symbols-outlined text-xs">
                          {isSpeaking ? "volume_off" : "volume_up"}
                        </span>
                      </button>
                    )}

                    <button
                      onClick={() => handleCopyText(msg.id, msg.text)}
                      className="p-1.5 rounded-lg hover:bg-black/10 transition-colors cursor-pointer"
                      title="Copy full text"
                    >
                      <span className="material-symbols-outlined text-xs">
                        {copiedMessageId === msg.id ? "check" : "content_copy"}
                      </span>
                    </button>

                    <span>{msg.timestamp}</span>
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
                Retrieving NCERT passages & applying 4-Step Pedagogical Framework...
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 10. Floating High-Yield Prompt Suggestions & Chat Input Box */}
      <div className="p-4 border-t border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md relative">
        {/* Math & Science Symbols Popover */}
        {showMathSymbols && (
          <div
            ref={mathSymbolsRef}
            className="absolute bottom-24 left-4 p-3 rounded-2xl bg-[var(--surface)] border-2 border-indigo-400/80 shadow-2xl z-50 animate-entrance max-w-sm"
          >
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-[var(--border)]">
              <span className="font-heading font-extrabold text-xs text-[var(--ink)]">
                Math & Science Symbols
              </span>
              <button
                onClick={() => setShowMathSymbols(false)}
                className="text-slate-400 hover:text-[var(--ink)] cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </div>
            <div className="grid grid-cols-6 gap-1.5">
              {mathSymbols.map((sym, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => insertMathSymbol(sym)}
                  className="h-9 rounded-xl bg-[var(--surface-soft)] hover:bg-indigo-600 hover:text-white border border-[var(--border)] font-mono text-sm font-bold flex items-center justify-center transition-all cursor-pointer shadow-2xs"
                >
                  {sym}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          className="flex items-end gap-2 bg-[var(--surface-soft)] border border-[var(--border)] rounded-2xl p-2 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-transparent transition-all shadow-inner"
        >
          {/* Math Symbols Palette Popover Trigger */}
          <button
            type="button"
            onClick={() => setShowMathSymbols(!showMathSymbols)}
            className="p-2 rounded-xl text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 transition-colors cursor-pointer"
            title="Insert Math / Science Symbols (π, θ, ∫, Σ, Δ, λ...)"
          >
            <span className="material-symbols-outlined text-xl">calculate</span>
          </button>

          {/* Direct In-Stream Formula Sheet Generator Trigger */}
          <button
            type="button"
            onClick={onOpenFormulas}
            className="p-2 rounded-xl text-cyan-600 dark:text-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-950/60 transition-colors cursor-pointer"
            title="Post High-Yield Formulas in Study Room Chat"
          >
            <span className="material-symbols-outlined text-xl font-bold">functions</span>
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
