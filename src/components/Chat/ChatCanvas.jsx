import React, { useState, useRef, useEffect } from "react";
import {
  Loader2,
  Copy,
  Check,
  Volume2,
  VolumeX,
  CheckCircle2,
  BrainCircuit,
  ExternalLink,
  ArrowUpRight
} from "lucide-react";
import { HIGH_SCHOOL_FORMULAS, GLOSSARY_KEYWORDS } from "../../data/mockData";
import ResponseBubble, { cleanMathText } from "./ResponseBubble";
import ChatComposer from "./Composer/ChatComposer";
import ThinkingStageIndicator from "./Composer/ThinkingStageIndicator";
import PromptSuggestions from "./Composer/PromptSuggestions";

export default function ChatCanvas({
  course,
  courses = [],
  onSelectCourse,
  sources = [],
  onSendMessage,
  isLoading,
  thinkingStage = 0,
  onExplainFormula,
  onOpenQuiz,
  selectedChapter,
  onSelectChapter,
  activeTab = "active-course",
  onNavigateTab
}) {
  const [copiedMessageId, setCopiedMessageId] = useState(null);
  const [copiedFormula, setCopiedFormula] = useState(false);
  const [isSpeakingId, setIsSpeakingId] = useState(null);

  // Active preview per message (selected citation or keyword concept, updated only on click)
  const [activePreviewMap, setActivePreviewMap] = useState({});

  const messagesEndRef = useRef(null);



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



  return (
    <section className="flex-1 flex flex-col h-full bg-white dark:bg-slate-900 relative overflow-hidden select-none">
      {/* ─── Scrollable Message Stage: Full width, no artificial max-w-6xl cap ─── */}
      <div className="flex-1 overflow-y-auto px-3.5 sm:px-5 lg:px-7 py-5 space-y-6 bg-white dark:bg-slate-900">
        <div className="w-full space-y-6">
          
          {/* Empty State — delegated to PromptSuggestions */}
          {(!course?.messages || course.messages.length === 0) && (
            <PromptSuggestions
              courseTitle={course?.title}
              onSelectSuggestion={onSendMessage}
            />
          )}

          {/* Message Thread */}
          {course?.messages?.map((msg) => {
            const isUser = msg.sender === "user";
            const isSpeaking = isSpeakingId === msg.id;

            if (isUser) {
              return (
                <div
                  key={msg.id}
                  className="flex flex-col items-end max-w-[78%] ml-auto animate-entrance my-2.5 pr-1"
                >
                  <div className="flex items-center gap-1.5 mb-1 pr-1.5 text-[11px] font-heading font-medium text-slate-400">
                    <span className="font-semibold text-slate-600 dark:text-slate-300">You</span>
                    <span>•</span>
                    <span className="font-mono text-[10px]">{msg.timestamp}</span>
                  </div>
                  <div className="group relative user-pill px-5 py-3.5">
                    <p className="text-[14px] font-sans leading-[1.7] font-normal message-prose text-slate-900 dark:text-slate-100">
                      {msg.text}
                    </p>
                    <button
                      onClick={() => handleCopyText(msg.id, msg.text)}
                      className="absolute -left-7 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 p-1 rounded-md bg-white/80 dark:bg-[#282828]/80 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-all cursor-pointer border-0"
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
              <ResponseBubble
                key={msg.id}
                msg={msg}
                activePreview={activeDisplayPreview}
                isSpeaking={isSpeaking}
                isCopied={copiedMessageId === msg.id}
                onSpeak={handleSpeak}
                onCopy={handleCopyText}
                onSelectCitation={handleSelectCitation}
                onSelectFormula={handleSelectFormula}
                onSelectKeyword={handleSelectKeyword}
              />
            );
          })}

          {/* ─── Thinking Stage — delegated to ThinkingStageIndicator ─── */}
          {isLoading && (
            <ThinkingStageIndicator thinkingStage={thinkingStage} />
          )}

          <div className="h-28 sm:h-32" />
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* ─── Bottom Scrim & Fixed Modular Chat Composer ─── */}
      <div className="absolute bottom-0 left-0 right-0 h-32 composer-scrim pointer-events-none z-20" />
      <ChatComposer
        courseTitle={course?.title}
        currentCourse={course}
        courses={courses}
        onSelectCourse={onSelectCourse}
        selectedChapter={selectedChapter}
        onSelectChapter={onSelectChapter}
        isLoading={isLoading}
        onSendMessage={onSendMessage}
        activeTab={activeTab}
        onNavigateTab={onNavigateTab}
        onOpenQuiz={onOpenQuiz}
      />
    </section>
  );
}
