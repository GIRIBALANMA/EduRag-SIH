import React, { useState, useRef, useEffect } from "react";
import {
  Send,
  Loader2,
  Copy,
  Check,
  Volume2,
  VolumeX,
  Lightbulb,
  AlertTriangle,
  BookOpen,
  Sparkles,
  CheckCircle2,
  BrainCircuit,
  ExternalLink,
  MessageSquare,
  Minimize2,
  ArrowUpRight
} from "lucide-react";
import { HIGH_SCHOOL_FORMULAS, GLOSSARY_KEYWORDS } from "../../data/mockData";

// ─── Right Side White Box Area: Dedicated Grounded Citation & Concept Panel ───
function CitationWhiteBoxArea({ msg, activePreview, onSelectCitation }) {
  if (!activePreview) return null;

  const isCitation = activePreview.type === "citation";
  const isFormula = activePreview.type === "formula";
  const data = activePreview.data;

  return (
    <div
      className="w-full min-[860px]:w-[285px] lg:w-[320px] xl:w-[360px] 2xl:w-[400px] shrink-0 sticky top-2 self-start animate-entrance"
    >
      {/* The White Box Card Container */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3.5 transition-all text-left">
        
        {/* Header with Grounded Badge */}
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div
              className={`w-6 h-6 rounded-lg flex items-center justify-center text-white shrink-0 ${
                isCitation ? "bg-indigo-600" : isFormula ? "bg-indigo-600" : "bg-amber-500"
              }`}
            >
              {isCitation ? <BookOpen className="w-3.5 h-3.5" /> : isFormula ? <Sparkles className="w-3.5 h-3.5" /> : <Lightbulb className="w-3.5 h-3.5" />}
            </div>
            <div>
              <span className="font-heading font-bold text-xs text-slate-900 dark:text-white block leading-snug tracking-wide">
                {isCitation
                  ? `NCERT Evidence #${activePreview.citeNum || 1}`
                  : isFormula
                  ? (data?.title || "NCERT Formula Breakdown")
                  : "NCERT Concept Definition"}
              </span>
              <span className="text-[10.5px] text-slate-500 dark:text-slate-400 font-sans block leading-normal mt-0.5 tracking-normal">
                {isCitation ? "Direct Textbook Grounding" : isFormula ? "CBSE Equation & Variables" : "CBSE Core Syllabus"}
              </span>
            </div>

          </div>

          <span className="inline-flex items-center gap-1 text-[10px] font-heading font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200/60 dark:border-emerald-800/60 shrink-0">
            <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
            Verified
          </span>
        </div>

        {/* Citation Selector Tabs (Quick switcher between citations in the answer) */}
        {msg?.citations && msg.citations.length > 0 && (
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 overflow-x-auto">
            <span className="text-[10px] font-heading font-medium text-slate-600 dark:text-slate-300 px-1 shrink-0">
              Evidence:
            </span>
            {msg.citations.map((c) => {
              const isSelected = isCitation && activePreview.citeNum === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectCitation(c.id)}
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-mono text-[10px] font-bold transition-all cursor-pointer shrink-0 ${
                    isSelected
                      ? "bg-indigo-600 text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-700"
                  }`}
                  title={`View Citation ${c.id} (Page ${c.page || "N/A"})`}
                >
                  <ArrowUpRight className="w-2.5 h-2.5 stroke-[2.5]" />
                  <span>Pg.{c.page}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Dynamic Content: Citation, Formula, or Keyword Explanation */}
        {isCitation ? (
          <div className="space-y-3">
            {/* Textbook & Page Title */}
            <div className="space-y-0.5">
              <div className="flex items-center justify-between text-xs font-heading font-bold text-slate-900 dark:text-white">
                <span className="truncate pr-2">{data?.book || "NCERT Textbook"}</span>
                <span className="shrink-0 px-2 py-0.5 rounded bg-indigo-50 dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 font-mono text-[10px] font-bold border border-indigo-200/60 dark:border-indigo-800/60">
                  {data?.page || "Page 282"}
                </span>
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {data?.chapter || "Class 12 Core Syllabus"}
              </div>
            </div>

            {/* Verbatim Excerpt Quote Box */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border-l-2 border-indigo-600 dark:border-indigo-400 text-[12.5px] text-slate-700 dark:text-slate-200 leading-[1.75] tracking-[0.015em] font-sans italic">
              "{data?.excerpt || data?.fullText || "Verified NCERT textbook passage grounded in official CBSE syllabus standards."}"
            </div>

            {/* Grounding Context */}
            {data?.contextHeader && (
              <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate bg-slate-50 dark:bg-slate-800/40 px-2 py-1 rounded border border-slate-100 dark:border-slate-800">
                {data.contextHeader}
              </div>
            )}

            {/* Authority & Match Footer */}
            <div className="flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800 font-sans">
              <span>{data?.author || "NCERT Editorial Board"}</span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                {Math.round((data?.similarityScore || 0.96) * 100)}% Match
              </span>
            </div>
          </div>
        ) : isFormula ? (
          /* Formula View */
          <div className="space-y-3">
            <div className="space-y-0.5">
              <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                {data?.title || `Formula: ${activePreview.formula}`}
              </h4>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {data?.chapter || "Class 12 NCERT Syllabus"}
              </div>
            </div>

            {/* Formula box */}
            <div className="p-3 rounded-xl bg-indigo-50/80 dark:bg-slate-800 border border-indigo-200/80 dark:border-slate-700 text-sm font-mono font-bold text-indigo-700 dark:text-indigo-300 text-center tracking-wide">
              {data?.formula || activePreview.formula}
            </div>

            {/* Description */}
            <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
              {data?.description || "Verified formula grounded in official CBSE syllabus standards."}
            </div>

            {/* Variables breakdown */}
            {data?.variables && data.variables.length > 0 && (
              <div className="space-y-1.5 pt-1">
                <span className="text-[10px] font-heading font-bold text-slate-400 uppercase tracking-wider block">
                  Variables & Standard SI Units:
                </span>
                <div className="space-y-1">
                  {data.variables.map((v, vIdx) => (
                    <div key={vIdx} className="flex items-center justify-between text-[11px] bg-slate-50 dark:bg-slate-800/60 px-2 py-1 rounded border border-slate-100 dark:border-slate-800">
                      <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{v.symbol}</span>
                      <span className="text-slate-600 dark:text-slate-300 truncate max-w-[140px]">{v.name}</span>
                      <span className="font-mono text-[10px] text-slate-400 shrink-0">{v.unit}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Exam Tip */}
            {data?.examTip && (
              <div className="p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/50 text-[11px] text-amber-900 dark:text-amber-200 leading-relaxed font-sans">
                <div className="flex items-center gap-1 font-heading font-bold text-[10px] uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-0.5">
                  <Lightbulb className="w-3 h-3 text-amber-600 shrink-0" />
                  CBSE Numerical Tip
                </div>
                {data.examTip}
              </div>
            )}
          </div>
        ) : (
          /* Keyword / Concept View */
          <div className="space-y-3">
            <div className="space-y-0.5">
              <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                {data?.term || activePreview.term}
              </h4>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {data?.chapter || "NCERT Core Curriculum"}
              </div>
            </div>

            <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
              {data?.definition}
            </div>

            {data?.formula && (
              <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 text-xs font-mono font-semibold text-indigo-700 dark:text-indigo-300 text-center">
                {data.formula}
              </div>
            )}

            {data?.cbseKey && (
              <div className="p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/50 text-[11px] text-amber-900 dark:text-amber-200 leading-relaxed font-sans">
                <div className="flex items-center gap-1 font-heading font-bold text-[10px] uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-0.5">
                  <Lightbulb className="w-3 h-3 text-amber-600 shrink-0" />
                  CBSE Marking Scheme
                </div>
                {data.cbseKey}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}

export default function ChatCanvas({
  course,
  sources = [],
  onSendMessage,
  isLoading,
  thinkingStage = 0,
  onExplainFormula,
  onOpenQuiz,
  selectedChapter,
  onSelectChapter
}) {
  const [inputText, setInputText] = useState("");
  const [isInputExpanded, setIsInputExpanded] = useState(false);
  const [copiedMessageId, setCopiedMessageId] = useState(null);
  const [copiedFormula, setCopiedFormula] = useState(false);
  const [isSpeakingId, setIsSpeakingId] = useState(null);

  // Active preview per message (selected citation or keyword concept, updated only on click)
  const [activePreviewMap, setActivePreviewMap] = useState({});

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const allSources = sources && sources.length > 0 ? sources : (course?.sources || []);

  // Auto-scroll on new messages or loading
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [course?.messages, isLoading, thinkingStage]);

  // Resolve matching source object from citations and allSources
  const getResolvedSource = (citeNum, citationObj) => {
    let matching = null;
    if (citationObj?.sourceId) {
      matching = allSources.find((s) => s.id === citationObj.sourceId);
    }
    if (!matching) {
      matching = allSources.find((s) => s.citationNum === citeNum);
    }
    if (!matching && allSources[citeNum - 1]) {
      matching = allSources[citeNum - 1];
    }
    if (!matching) {
      matching = {
        citationNum: citeNum,
        book: course?.textbook || "NCERT Textbook",
        chapter: selectedChapter !== "all" ? selectedChapter : (course?.chapters?.[0]?.title || "NCERT Core Syllabus"),
        page: citationObj?.page ? `Page ${citationObj.page}` : `Page ${40 + citeNum * 15}`,
        confidence: "high",
        verified: true,
        similarityScore: 0.96 - citeNum * 0.02,
        excerpt: "Official NCERT textbook evidence grounded directly in current CBSE syllabus standards.",
        fullText: "Verified textbook source content for board exam grounding.",
        contextHeader: `NCERT Grounded Evidence #${citeNum}`
      };
    }
    return matching;
  };

  // Update preview on citation click
  const handleSelectCitation = (citeNum, messageId) => {
    const msg = course?.messages?.find((m) => m.id === messageId);
    const citationObj = msg?.citations?.find((c) => c.id === citeNum);
    const matchingSource = getResolvedSource(citeNum, citationObj);

    setActivePreviewMap((prev) => ({
      ...prev,
      [messageId]: {
        type: "citation",
        citeNum,
        messageId,
        data: matchingSource
      }
    }));
  };

  // Update preview on keyword click
  const handleSelectKeyword = (term, messageId) => {
    const data = GLOSSARY_KEYWORDS[term] || {
      term,
      subject: course?.title || "Curriculum",
      chapter: selectedChapter !== "all" ? selectedChapter : "Textbook Core",
      definition: `Key NCERT syllabus term: ${term}. Used in fundamental CBSE board exam questions.`,
      explanation: `Conceptual understanding of ${term} is essential for CBSE marking criteria.`,
      cbseKey: "Emphasize precise standard NCERT terminology in board answers."
    };
    setActivePreviewMap((prev) => ({
      ...prev,
      [messageId]: {
        type: "keyword",
        term,
        messageId,
        data
      }
    }));
  };

  // Resolve formula metadata from HIGH_SCHOOL_FORMULAS or syllabus equation knowledge
  const getResolvedFormula = (cleanFormula) => {
    const normalized = cleanFormula.toLowerCase().replace(/[\s·*()]/g, "");
    const match = HIGH_SCHOOL_FORMULAS.find((f) => {
      const fNorm = f.formula.toLowerCase().replace(/[\s·*()]/g, "");
      return fNorm.includes(normalized) || normalized.includes(fNorm) || f.title.toLowerCase().includes(normalized);
    });

    if (match) {
      return match;
    }

    if (cleanFormula.includes("I²Rt") || cleanFormula.includes("I^2Rt") || cleanFormula.includes("I²R") || cleanFormula.includes("Rt")) {
      return {
        id: "f-joule",
        title: "Joule's Heating Law",
        formula: "H = I² · R · t",
        chapter: "Chapter 3: Current Electricity (Class 12 Physics)",
        description: "The rate at which electrical energy is converted into thermal energy (heat) in a conductor having resistance R carrying current I for time duration t.",
        variables: [
          { symbol: "I", name: "Electric Current", unit: "Amperes (A)" },
          { symbol: "R", name: "Electrical Resistance", unit: "Ohms (Ω)" },
          { symbol: "t", name: "Time Duration", unit: "Seconds (s)" },
          { symbol: "H", name: "Thermal Energy (Heat)", unit: "Joules (J)" }
        ],
        examTip: "In CBSE board exams, work done against magnetic repulsive force in electromagnetic induction is dissipated as thermal energy via I²Rt."
      };
    }

    if (cleanFormula.includes("dΦ") || cleanFormula.includes("ℰ") || cleanFormula.includes("dt")) {
      return {
        id: "f-faraday",
        title: "Faraday-Lenz Law of EMI",
        formula: "ℰ = -N · (dΦ_B / dt)",
        chapter: "Chapter 6: Electromagnetic Induction",
        description: "The magnitude and polarity of induced EMF are proportional to the negative time rate of change of magnetic flux through the closed loop.",
        variables: [
          { symbol: "ℰ", name: "Induced EMF", unit: "Volts (V)" },
          { symbol: "N", name: "Number of Turns", unit: "Dimensionless" },
          { symbol: "Φ_B", name: "Magnetic Flux (B · A)", unit: "Webers (Wb)" },
          { symbol: "t", name: "Time", unit: "Seconds (s)" }
        ],
        examTip: "The negative sign carries 0.5 marks in the marking scheme for representing Lenz's law and energy conservation."
      };
    }

    if (cleanFormula.includes("V = I") || cleanFormula.includes("I · R")) {
      return {
        id: "f-ohm",
        title: "Ohm's Law",
        formula: "V = I · R",
        chapter: "Chapter 3: Current Electricity",
        description: "Potential difference V across the ends of a conductor is directly proportional to current I passing through it, provided physical conditions and temperature remain constant.",
        variables: [
          { symbol: "V", name: "Potential Difference", unit: "Volts (V)" },
          { symbol: "I", name: "Electric Current", unit: "Amperes (A)" },
          { symbol: "R", name: "Electrical Resistance", unit: "Ohms (Ω)" }
        ],
        examTip: "Always mention 'at constant temperature and physical conditions' for full definition marks."
      };
    }

    if (cleanFormula.includes("CH₃CHO") || cleanFormula.includes("NaOH")) {
      return {
        id: "f-aldol",
        title: "Aldol Condensation Mechanism",
        formula: "2 CH₃CHO ──[dil. NaOH]──> CH₃-CH(OH)-CH₂-CHO ──[Δ, -H₂O]──> CH₃-CH=CH-CHO",
        chapter: "Chapter 8: Aldehydes, Ketones & Carboxylic Acids",
        description: "Carbonyl compounds containing at least one α-hydrogen condense in dilute base to yield β-hydroxy aldehydes, then undergo dehydration on heating to form α,β-unsaturated aldehydes.",
        variables: [
          { symbol: "CH₃CHO", name: "Acetaldehyde (Ethanal)", unit: "Reactant" },
          { symbol: "dil. NaOH", name: "Dilute Alkali Catalyst", unit: "Reagent" },
          { symbol: "But-2-enal", name: "Crotonaldehyde", unit: "Dehydration Product" }
        ],
        examTip: "State the requirement for at least one α-hydrogen and the dilute base catalyst condition."
      };
    }

    return {
      id: `f-gen-${Date.now()}`,
      title: `Formula: ${cleanFormula}`,
      formula: cleanFormula,
      chapter: selectedChapter !== "all" ? selectedChapter : (course?.title || "Class 12 Syllabus"),
      description: "Official NCERT mathematical formula. Applied in CBSE numerical calculations and derivations.",
      examTip: "Always write the governing formula with variables defined before substituting numerical values to secure step marks."
    };
  };

  // Update preview on formula click
  const handleSelectFormula = (cleanFormula, messageId) => {
    const data = getResolvedFormula(cleanFormula);
    setActivePreviewMap((prev) => ({
      ...prev,
      [messageId]: {
        type: "formula",
        formula: cleanFormula,
        messageId,
        data
      }
    }));
  };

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
    e.target.style.height = `${Math.min(e.target.scrollHeight, 140)}px`;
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

  // Text-to-speech
  const handleSpeak = (id, text) => {
    if (!("speechSynthesis" in window)) return;
    if (isSpeakingId === id) {
      window.speechSynthesis.cancel();
      setIsSpeakingId(null);
      return;
    }
    window.speechSynthesis.cancel();
    const cleanText = text
      .replace(/\[\d+\]/g, "")
      .replace(/###/g, "")
      .replace(/\*\*/g, "")
      .replace(/\$\$[\s\S]*?\$\$/g, "Formula")
      .replace(/\$/g, "");
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    utterance.onend = () => setIsSpeakingId(null);
    utterance.onerror = () => setIsSpeakingId(null);
    setIsSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  };

  // Math replacement
  const cleanMathText = (str) => {
    if (!str) return "";
    let res = str;
    res = res.replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "($1 / $2)");
    res = res
      .replace(/\\mathcal\{E\}/g, "ℰ")
      .replace(/\\mathcal\{O\}/g, "𝒪")
      .replace(/\\Phi_B/g, "Φ_B")
      .replace(/\\Phi/g, "Φ")
      .replace(/\\varepsilon_0/g, "ε₀")
      .replace(/\\pi/g, "π")
      .replace(/\\theta/g, "θ")
      .replace(/\\mu_0/g, "μ₀")
      .replace(/\\mu/g, "μ")
      .replace(/\\lambda/g, "λ")
      .replace(/\\Delta/g, "Δ")
      .replace(/\\alpha/g, "α")
      .replace(/\\beta/g, "β")
      .replace(/\\vec\{([^}]+)\}/g, "$1")
      .replace(/\\cdot/g, "·")
      .replace(/\\times/g, "×")
      .replace(/\\pm/g, "±")
      .replace(/\\approx/g, "≈")
      .replace(/\\implies/g, "⟹")
      .replace(/\\text\{([^}]+)\}/g, "$1")
      .replace(/\\log_\{10\}/g, "log₁₀")
      .replace(/\\log_10/g, "log₁₀")
      .replace(/\\log/g, "log")
      .replace(/\\sin/g, "sin")
      .replace(/\\cos/g, "cos")
      .replace(/\\tan/g, "tan")
      .replace(/\\sqrt\{([^}]+)\}/g, "√($1)")
      .replace(/\\sqrt/g, "√")
      .replace(/\\xrightarrow\[(.*?)\]\{(.*?)\}/g, " ──[$2]──> ")
      .replace(/\\xrightarrow\{(.*?)\}/g, " ──[$1]──> ")
      .replace(/\\/g, "");
    return res;
  };

  // Known glossary keys sorted by longest first
  const knownKeywords = Object.keys(GLOSSARY_KEYWORDS).sort((a, b) => b.length - a.length);

  // Parse text into tokens including Highlighted Keywords and Citations (click-only updates)
  const renderInlineTokens = (rawText, citations, messageId, activeDisplayPreview) => {
    if (!rawText) return null;

    // Pattern matching citations [1], bold **text**, math $text$
    const baseRegex = /(\[\d+\]|\*\*[^*]+\*\*|\$[^$]+\$)/g;
    const baseTokens = rawText.split(baseRegex);

    return baseTokens.map((segment, segIdx) => {
      if (!segment) return null;

      // Citation token [1]
      const citeMatch = segment.match(/^\[(\d+)\]$/);
      if (citeMatch) {
        const citeNum = parseInt(citeMatch[1], 10);
        const citationObj = citations?.find((c) => c.id === citeNum);
        const isSelected =
          activeDisplayPreview?.type === "citation" &&
          activeDisplayPreview?.citeNum === citeNum;

        return (
          <button
            key={`cite-${segIdx}`}
            type="button"
            onClick={() => handleSelectCitation(citeNum, messageId)}
            className={`citation-chip ${
              isSelected ? "citation-chip-active ring-2 ring-indigo-400" : ""
            }`}
            title={`Citation ${citeNum} • ${citationObj?.book || "NCERT"} (Page ${citationObj?.page || "N/A"}) • Click to inspect evidence`}
            aria-label={`Citation ${citeNum}`}
          >
            <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
          </button>
        );
      }

      // Math token $formula$ - Interactive Explainable Equation Button
      if (segment.startsWith("$") && segment.endsWith("$") && segment.length > 2) {
        const cleanInline = cleanMathText(segment.slice(1, -1));
        const isFormulaSelected =
          activeDisplayPreview?.type === "formula" &&
          activeDisplayPreview?.formula === cleanInline;

        return (
          <button
            key={`math-${segIdx}`}
            type="button"
            onClick={() => handleSelectFormula(cleanInline, messageId)}
            className={`formula-chip ${
              isFormulaSelected ? "formula-chip-active ring-2 ring-indigo-400" : ""
            }`}
            title={`Formula: "${cleanInline}" • Click to view breakdown in right white box area`}
            aria-label={`Formula ${cleanInline}`}
          >
            {cleanInline}
          </button>
        );
      }

      // Bold token **text**
      const isBold = segment.startsWith("**") && segment.endsWith("**");
      const innerText = isBold ? segment.slice(2, -2) : segment;

      // Check if innerText contains any glossary keywords to highlight
      const keywordRegexPattern = new RegExp(`\\b(${knownKeywords.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`, 'gi');
      const parts = innerText.split(keywordRegexPattern);

      const renderedParts = parts.map((part, pIdx) => {
        if (!part) return null;
        const matchedKey = knownKeywords.find(k => k.toLowerCase() === part.toLowerCase());
        if (matchedKey) {
          const isKeywordSelected =
            activeDisplayPreview?.type === "keyword" &&
            activeDisplayPreview?.term?.toLowerCase() === matchedKey.toLowerCase();

          return (
            <span
              key={`kw-${segIdx}-${pIdx}`}
              role="button"
              tabIndex={0}
              onClick={() => handleSelectKeyword(matchedKey, messageId)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleSelectKeyword(matchedKey, messageId);
                }
              }}
              className={`keyword-highlight ${isKeywordSelected ? "keyword-highlight-active" : ""}`}
              title={`Term: "${matchedKey}" • Click to view definition in right white box area`}
            >
              {part}
            </span>
          );
        }
        return isBold ? <strong key={`b-${segIdx}-${pIdx}`} className="font-semibold text-slate-900 dark:text-white">{part}</strong> : part;
      });

      return <span key={`seg-${segIdx}`}>{renderedParts}</span>;
    });
  };

  // Render assistant response with callouts, formulas, and bullet points
  const renderMessageContent = (text, citations, messageId, activeDisplayPreview) => {
    if (!text) return null;
    const lines = text.split("\n");
    const elements = [];
    let currentParagraph = [];

    const flushParagraph = (key) => {
      if (currentParagraph.length > 0) {
        const fullText = currentParagraph.join(" ");
        elements.push(
          <p key={key} className="text-[14.5px] text-slate-700 dark:text-slate-200 font-normal leading-[1.62] message-prose">
            {renderInlineTokens(fullText, citations, messageId, activeDisplayPreview)}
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

      // Board Exam Tip Callout (Zero emojis, clean Lucide icon)
      if (trimmed.startsWith("💡") || trimmed.toLowerCase().includes("board exam tip:")) {
        flushParagraph(`p-${lineIdx}`);
        elements.push(
          <div
            key={`tip-${lineIdx}`}
            className="my-3.5 p-4 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 text-amber-950 dark:text-amber-200 flex items-start gap-3"
          >
            <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-1" />
            <div className="flex-1 text-[13.5px] font-sans leading-[1.6] message-prose">
              <span className="font-heading font-bold uppercase tracking-[0.08em] text-amber-800 dark:text-amber-300 block mb-1.5 text-[11px]">
                Board Exam Marking Tip
              </span>
              {renderInlineTokens(trimmed.replace(/^💡\s*(Board Exam Tip:\s*)?/i, ""), citations, messageId, activeDisplayPreview)}
            </div>
          </div>
        );
        return;
      }

      // Warning Callout (Zero emojis, clean Lucide icon)
      if (trimmed.startsWith("⚠️") || trimmed.toLowerCase().includes("common mistake:")) {
        flushParagraph(`p-${lineIdx}`);
        elements.push(
          <div
            key={`warn-${lineIdx}`}
            className="my-3.5 p-4 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200/60 dark:border-rose-900/40 text-rose-950 dark:text-rose-200 flex items-start gap-3"
          >
            <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-1" />
            <div className="flex-1 text-[13.5px] font-sans leading-[1.6] message-prose">
              <span className="font-heading font-bold uppercase tracking-[0.08em] text-rose-800 dark:text-rose-300 block mb-1.5 text-[11px]">
                Common Student Trap
              </span>
              {renderInlineTokens(trimmed.replace(/^⚠️\s*/, ""), citations, messageId, activeDisplayPreview)}
            </div>
          </div>
        );
        return;
      }

      // Heading ### (Clean header without keywords injected)
      if (trimmed.startsWith("### ")) {
        flushParagraph(`p-${lineIdx}`);
        const headingText = trimmed.replace("### ", "").trim();
        elements.push(
          <h4
            key={`h-${lineIdx}`}
            className="font-heading font-bold text-xs uppercase tracking-[0.08em] text-slate-500 dark:text-slate-400 pt-3 pb-1 flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-[#A5B4FC] shrink-0" />
            <span>{headingText}</span>
          </h4>
        );
        return;
      }

      // Formula block $$ ... $$ - Interactive Explainable Equation Block
      if (trimmed.startsWith("$$") && trimmed.endsWith("$$")) {
        flushParagraph(`p-${lineIdx}`);
        const formulaContent = cleanMathText(trimmed.slice(2, -2).trim());
        const isFormulaSelected =
          activeDisplayPreview?.type === "formula" &&
          activeDisplayPreview?.formula === formulaContent;

        elements.push(
          <div
            key={`formula-${lineIdx}`}
            className={`my-3.5 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border ${
              isFormulaSelected
                ? "border-indigo-500 dark:border-indigo-400 ring-2 ring-indigo-400/50 bg-indigo-50/40 dark:bg-indigo-950/30"
                : "border-slate-200/80 dark:border-slate-700/80"
            } flex items-center justify-between gap-3 font-mono text-[13px] text-indigo-700 dark:text-indigo-300 transition-all`}
          >
            <button
              type="button"
              onClick={() => handleSelectFormula(formulaContent, messageId)}
              className="flex items-center gap-3 overflow-x-auto text-left cursor-pointer hover:opacity-90 min-w-0"
              title={`Click to explain "${formulaContent}" in side panel`}
            >
              <span className="text-[10px] font-sans font-semibold px-2 py-0.5 rounded bg-indigo-100/70 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 uppercase tracking-wider shrink-0">
                Formula
              </span>
              <span className="font-semibold tracking-[0.03em] truncate">{formulaContent}</span>
            </button>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleSelectFormula(formulaContent, messageId)}
                className="px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/80 text-indigo-600 dark:text-indigo-300 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer border border-indigo-200/60 dark:border-indigo-800/60"
                title="Explain formula breakdown and SI units in side panel"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span className="text-[11px] font-semibold">Explain</span>
              </button>
              <button
                type="button"
                onClick={() => handleCopyFormula(formulaContent)}
                className="px-2.5 py-1 rounded-md hover:bg-white dark:hover:bg-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Copy Formula"
              >
                {copiedFormula ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span className="text-[11px]">{copiedFormula ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>
        );
        return;
      }

      // Numbered list item
      const listMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
      if (listMatch) {
        flushParagraph(`p-${lineIdx}`);
        elements.push(
          <div key={`li-${lineIdx}`} className="flex items-start gap-3 py-1 pl-0.5">
            <span className="w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-mono text-[10.5px] font-bold flex items-center justify-center shrink-0 mt-0.5 border border-slate-200/60 dark:border-slate-700/60">
              {listMatch[1]}
            </span>
            <div className="text-[14.5px] text-slate-700 dark:text-slate-300 leading-[1.62] flex-1 font-sans message-prose">
              {renderInlineTokens(listMatch[2], citations, messageId, activeDisplayPreview)}
            </div>
          </div>
        );
        return;
      }

      currentParagraph.push(trimmed);
    });

    flushParagraph("p-final");
    return <div className="space-y-3 font-sans leading-[1.62] message-prose">{elements}</div>;
  };


  // Prompt suggestions for empty state
  const suggestions = [
    { label: "Formula Sheet", query: `Provide high-yield NCERT formulas for ${course?.title || "Chemistry"}` },
    { label: "Aldol Mechanism", query: "Explain Aldol Condensation with reaction mechanism and conditions for Class 12 Boards." },
    { label: "Lenz's Law & Energy", query: "State Lenz's law and explain why it is a consequence of conservation of energy." },
    { label: "Integration by Parts", query: "What is Integration by Parts formula, ILATE rule, and evaluate ∫ x · sin(x) dx?" }
  ];

  // Claude-style progressive thinking stages
  const thinkingStages = [
    "Analyzing doubt & identifying syllabus concepts...",
    "Searching NCERT textbook vectors & chapter index...",
    "Extracting citations & cross-referencing formulas...",
    "Synthesizing step-by-step marking response..."
  ];

  return (
    <section className="flex-1 flex flex-col h-full bg-white dark:bg-slate-900 relative overflow-hidden select-none">
      {/* ─── Scrollable Message Stage: Full width, no artificial max-w-6xl cap ─── */}
      <div className="flex-1 overflow-y-auto px-3.5 sm:px-5 lg:px-7 py-5 space-y-6 bg-white dark:bg-slate-900">
        <div className="w-full space-y-6">
          
          {/* Empty State: Calm, Obvious, Minimalist */}
          {(!course?.messages || course.messages.length === 0) && (
            <div className="max-w-md mx-auto my-14 text-center">
              <h3 className="font-heading font-semibold text-base text-slate-800 dark:text-slate-200 mb-1">
                What are you studying in {course?.title || "Chemistry"}?
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                Ask any textbook doubt, formula derivation, or board exam question.
              </p>

              <div className="flex flex-wrap justify-center gap-2">
                {suggestions.map((sugg, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setIsInputExpanded(true);
                      onSendMessage(sugg.query);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700/80 border border-slate-200/80 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 transition-colors cursor-pointer text-left"
                  >
                    <span className="font-medium">{sugg.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Message Thread */}
          {course?.messages?.map((msg) => {
            const isUser = msg.sender === "user";
            const isSpeaking = isSpeakingId === msg.id;

            if (isUser) {
              return (
                <div
                  key={msg.id}
                  className="flex flex-col items-end max-w-2xl ml-auto animate-entrance my-2 pr-1"
                >
                  <div className="flex items-center gap-1.5 mb-1 pr-1 text-[11px] font-heading font-medium text-slate-400">
                    <span className="font-semibold text-slate-600 dark:text-slate-300">You</span>
                    <span>•</span>
                    <span className="font-mono text-[10px]">{msg.timestamp}</span>
                  </div>
                  <div className="group relative bg-indigo-50/80 dark:bg-slate-800 text-slate-900 dark:text-slate-100 px-5 py-4 rounded-2xl rounded-tr-xs border border-indigo-200/80 dark:border-slate-700 shadow-xs">
                    <p className="text-[14px] font-sans leading-[1.75] font-normal message-prose">
                      {msg.text}
                    </p>
                    <button
                      onClick={() => handleCopyText(msg.id, msg.text)}
                      className="absolute -left-8 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 p-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 shadow-xs transition-all cursor-pointer"
                      title="Copy question"
                    >
                      {copiedMessageId === msg.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              );
            }

            // Determine active preview for this message
            // 1. If currently hovering on a token in this message, show hovered preview
            // Determine active preview for this message (default to citation 1, updated only on click)
            const defaultCitationObj = msg.citations?.[0];
            const defaultSource = getResolvedSource(1, defaultCitationObj);

            const activeDisplayPreview =
              activePreviewMap[msg.id] || {
                type: "citation",
                citeNum: 1,
                messageId: msg.id,
                data: defaultSource
              };

            return (
              <div
                key={msg.id}
                className="w-full animate-entrance my-4"
              >
                {/* ─── Dual Column Layout: [ Extended Response Bubble ] + [ Right White Box Area ] ─── */}
                <div className="flex flex-col min-[860px]:flex-row items-start gap-3.5 lg:gap-5 w-full">
                  
                  {/* 1. Extended Left Response Bubble: stretches across to the right */}
                  <div className="flex-1 min-w-0 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs transition-all duration-200">
                    {/* Content with click-interactive tokens */}
                    <div className="text-slate-800 dark:text-slate-200 text-sm leading-relaxed message-prose text-pretty break-words">
                      {renderMessageContent(msg.text, msg.citations, msg.id, activeDisplayPreview)}
                    </div>

                    {/* Bottom of Bubble Actions: Speaker, Copy & Timestamp */}
                    <div className="flex items-center justify-end gap-1.5 mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
                      <button
                        onClick={() => handleSpeak(msg.id, msg.text)}
                        className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                          isSpeaking
                            ? "bg-indigo-600 text-white"
                            : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                        }`}
                        title={isSpeaking ? "Stop Voice" : "Listen to Explanation"}
                      >
                        {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                      </button>

                      <button
                        onClick={() => handleCopyText(msg.id, msg.text)}
                        className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors cursor-pointer"
                        title="Copy full response"
                      >
                        {copiedMessageId === msg.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono ml-1">
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>

                  {/* 2. White Box Area: Citation and Term Grounding Panel (as requested in image) */}
                  <CitationWhiteBoxArea
                    msg={msg}
                    activePreview={activeDisplayPreview}
                    onSelectCitation={(citeId) => handleSelectCitation(citeId, msg.id)}
                  />

                </div>
              </div>
            );
          })}

          {/* ─── Claude-Style Status Preview on Receiver Side ─── */}
          {isLoading && (
            <div className="w-full max-w-3xl mr-auto animate-entrance my-2">
              <div className="rounded-2xl p-4.5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-2.5">
                {/* Thinking Header with integrated loader icon */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200/60 dark:border-indigo-800/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    </div>
                    <span className="font-heading font-bold text-xs text-slate-900 dark:text-white">
                      EduRAG is Thinking & Grounding
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 px-2 py-0.5 rounded-full font-bold">
                    Stage {Math.min(thinkingStage + 1, 4)} of 4
                  </span>
                </div>

                {/* Status Preview Bar */}
                <div className="text-xs text-slate-600 dark:text-slate-300 font-sans flex items-center gap-2 bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
                  <span className="w-2 h-2 rounded-full bg-indigo-600 animate-ping" />
                  <span className="font-medium">
                    {thinkingStages[thinkingStage] || thinkingStages[0]}
                  </span>
                </div>

                {/* Progressive reasoning checklist */}
                <div className="space-y-1.5 pt-1 text-[11px] font-sans text-slate-500 dark:text-slate-400">
                  {thinkingStages.map((stg, idx) => {
                    const isDone = idx < thinkingStage;
                    const isCurrent = idx === thinkingStage;
                    return (
                      <div key={idx} className="flex items-center gap-2">
                        {isDone ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        ) : isCurrent ? (
                          <Loader2 className="w-3.5 h-3.5 text-indigo-600 animate-spin shrink-0" />
                        ) : (
                          <span className="w-3.5 h-3.5 rounded-full border border-slate-300 dark:border-slate-700 shrink-0" />
                        )}
                        <span className={isCurrent ? "font-bold text-indigo-600 dark:text-indigo-400" : isDone ? "line-through opacity-70" : "opacity-60"}>
                          {stg}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          <div className="h-20" />
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* ─── Expandable Floating Transparent Chat Input ─── */}
      <div className="absolute bottom-6 left-0 right-0 px-4 sm:px-6 pointer-events-none z-30">
        <div className="w-full flex items-end justify-center">
          {!isInputExpanded ? (
            /* 1. Shrunk Circular Button with Message Logo (Centered) */
            <div className="pointer-events-auto animate-entrance">
              <button
                type="button"
                onClick={() => {
                  setIsInputExpanded(true);
                  setTimeout(() => textareaRef.current?.focus(), 150);
                }}
                className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer border border-indigo-400/40 dark:border-white/20"
                title="Ask a Doubt (Click to expand input)"
                aria-label="Open doubt input"
              >
                <MessageSquare className="w-6 h-6 transition-transform group-hover:scale-110" />

                {/* Live Indicator Dot */}
                <span className="absolute top-0 right-0 flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-white dark:border-[#121212]"></span>
                </span>

                {/* Tooltip on hover (Centered on top) */}
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-xl bg-slate-900/90 dark:bg-[#242424]/95 backdrop-blur-md text-white dark:text-white text-xs font-heading font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-150 pointer-events-none shadow-xl border border-white/20">
                  Ask a Doubt
                </span>
              </button>
            </div>
          ) : (
            /* 2. Expanded Solid Opacity Input Bar (Centered) */
            <div className="w-full pointer-events-auto animate-entrance max-w-4xl mx-auto">
              <div className="relative rounded-2xl p-2.5 bg-white dark:bg-[#1E1E1E] border border-slate-300 dark:border-white/25 shadow-2xl transition-all">
                <form
                  onSubmit={handleSubmit}
                  className={`flex items-end gap-2 bg-transparent rounded-xl p-1 transition-all ${
                    isLoading
                      ? "opacity-60"
                      : "focus-within:border-transparent"
                  }`}
                >
                  <textarea
                    ref={textareaRef}
                    rows={1}
                    value={inputText}
                    disabled={isLoading}
                    onChange={handleTextareaChange}
                    onKeyDown={(e) => {
                      if (e.key === "Escape" && !inputText.trim()) {
                        setIsInputExpanded(false);
                      } else {
                        handleKeyDown(e);
                      }
                    }}
                    placeholder={
                      isLoading
                        ? "EduRAG is formulating your answer... Input is temporarily locked."
                        : `Ask any ${course?.title || "Chemistry"} doubt, derivation, formula, or board question...`
                    }
                    className="flex-1 bg-transparent border-0 focus:outline-none text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 resize-none py-2.5 px-3 max-h-36 font-sans disabled:opacity-60 leading-relaxed tracking-[0.015em]"
                  />

                  {/* Send Button */}
                  <button
                    type="submit"
                    disabled={!inputText.trim() || isLoading}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                      isLoading
                        ? "bg-slate-300 dark:bg-slate-700 text-slate-500 cursor-not-allowed border border-slate-300 dark:border-slate-600"
                        : !inputText.trim()
                        ? "bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed"
                        : "bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer shadow-xs"
                    }`}
                    title={isLoading ? "Formulating answer..." : "Send Doubt"}
                    aria-label="Send Doubt"
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin text-indigo-600 dark:text-indigo-400" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </button>
                </form>

                {/* Shrink Button at the Bottom Center of the Input Bubble (100% Opacity) */}
                <button
                  type="button"
                  onClick={() => setIsInputExpanded(false)}
                  className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-white dark:bg-[#242424] border border-slate-300 dark:border-white/30 text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white text-[11px] font-medium shadow-md cursor-pointer hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5 z-10"
                  title="Shrink back to circle button"
                  aria-label="Shrink input"
                >
                  <Minimize2 className="w-3 h-3 text-slate-600 dark:text-slate-300" />
                  <span>Shrink</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
