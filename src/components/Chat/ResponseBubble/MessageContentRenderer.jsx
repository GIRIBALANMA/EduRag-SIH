import React, { useState } from "react";
import { Lightbulb, AlertTriangle, BookOpen, Copy, Check } from "lucide-react";
import { cleanMathText } from "./mathUtils";
import { renderInlineTokens } from "./InlineTokenRenderer";

/**
 * MessageContentRenderer
 * Parses multiline assistant response into structured blocks:
 * - Paragraphs with typography styling
 * - 💡 Board Exam Marking Tip callouts
 * - ⚠️ Common Student Trap warning callouts
 * - ### Section headings
 * - $$ ... $$ Interactive Explainable Equation blocks
 * - 1. Numbered lists
 */
export default function MessageContentRenderer({
  text,
  citations = [],
  messageId,
  activeDisplayPreview = null,
  onSelectCitation = () => {},
  onSelectFormula = () => {},
  onSelectKeyword = () => {}
}) {
  const [copiedFormulaStr, setCopiedFormulaStr] = useState(null);

  const handleCopyFormula = (formulaStr) => {
    navigator.clipboard.writeText(formulaStr);
    setCopiedFormulaStr(formulaStr);
    setTimeout(() => setCopiedFormulaStr(null), 2000);
  };

  if (!text) return null;

  const lines = text.split("\n");
  const elements = [];
  let currentParagraph = [];

  const flushParagraph = (key) => {
    if (currentParagraph.length > 0) {
      const fullText = currentParagraph.join(" ");
      elements.push(
        <p key={key} className="text-[14.5px] text-slate-700 dark:text-slate-200 font-normal leading-[1.62] message-prose">
          {renderInlineTokens(
            fullText,
            citations,
            messageId,
            activeDisplayPreview,
            onSelectCitation,
            onSelectFormula,
            onSelectKeyword
          )}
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

    // Board Exam Tip Callout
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
            {renderInlineTokens(
              trimmed.replace(/^💡\s*(Board Exam Tip:\s*)?/i, ""),
              citations,
              messageId,
              activeDisplayPreview,
              onSelectCitation,
              onSelectFormula,
              onSelectKeyword
            )}
          </div>
        </div>
      );
      return;
    }

    // Warning Callout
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
            {renderInlineTokens(
              trimmed.replace(/^⚠️\s*/, ""),
              citations,
              messageId,
              activeDisplayPreview,
              onSelectCitation,
              onSelectFormula,
              onSelectKeyword
            )}
          </div>
        </div>
      );
      return;
    }

    // Heading ###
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
      const isThisFormulaCopied = copiedFormulaStr === formulaContent;

      elements.push(
        <div
          key={`formula-${lineIdx}`}
          className={`my-3.5 px-4 py-3 rounded-2xl bg-slate-100/70 dark:bg-[#252525] border-0 ${
            isFormulaSelected
              ? "ring-2 ring-indigo-500/50 shadow-sm"
              : "shadow-xs"
          } flex items-center justify-between gap-3 font-mono text-[13px] text-indigo-700 dark:text-[#A5B4FC] transition-all`}
        >
          <button
            type="button"
            onClick={() => onSelectFormula(formulaContent, messageId)}
            className="flex items-center gap-3 overflow-x-auto text-left cursor-pointer hover:opacity-90 min-w-0"
            title={`Click to explain "${formulaContent}" in side panel`}
          >
            <span className="text-[10px] font-sans font-semibold px-2.5 py-0.5 rounded-full bg-indigo-100/80 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 uppercase tracking-wider shrink-0">
              Formula
            </span>
            <span className="font-semibold tracking-[0.03em] truncate">{formulaContent}</span>
          </button>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onSelectFormula(formulaContent, messageId)}
              className="px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-white/10 hover:bg-indigo-100 dark:hover:bg-white/15 text-indigo-600 dark:text-indigo-300 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer border-0"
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
              {isThisFormulaCopied ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span className="text-[11px]">{isThisFormulaCopied ? "Copied" : "Copy"}</span>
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
          <span className="w-5 h-5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 font-mono text-[10.5px] font-bold flex items-center justify-center shrink-0 mt-0.5 border-0">
            {listMatch[1]}
          </span>
          <div className="text-[14.5px] text-slate-700 dark:text-slate-300 leading-[1.62] flex-1 font-sans message-prose">
            {renderInlineTokens(
              listMatch[2],
              citations,
              messageId,
              activeDisplayPreview,
              onSelectCitation,
              onSelectFormula,
              onSelectKeyword
            )}
          </div>
        </div>
      );
      return;
    }

    currentParagraph.push(trimmed);
  });

  flushParagraph("p-final");
  return <div className="space-y-3 font-sans leading-[1.62] message-prose">{elements}</div>;
}
