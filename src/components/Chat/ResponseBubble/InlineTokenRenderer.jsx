import React from "react";
import { ArrowUpRight } from "lucide-react";
import { cleanMathText } from "./mathUtils";
import { GLOSSARY_KEYWORDS } from "../../../data/mockData";

const defaultKnownKeywords = Object.keys(GLOSSARY_KEYWORDS).sort((a, b) => b.length - a.length);

/**
 * renderInlineTokens
 * Parses raw text into interactive chips (citations, math, glossary keywords, bold).
 */
export const renderInlineTokens = (
  rawText,
  citations = [],
  messageId,
  activeDisplayPreview = null,
  onSelectCitation = () => {},
  onSelectFormula = () => {},
  onSelectKeyword = () => {},
  knownKeywords = defaultKnownKeywords
) => {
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
          onClick={() => onSelectCitation(citeNum, messageId)}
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
          onClick={() => onSelectFormula(cleanInline, messageId)}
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
    const keywordRegexPattern = new RegExp(
      `\\b(${knownKeywords.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`,
      "gi"
    );
    const parts = innerText.split(keywordRegexPattern);

    const renderedParts = parts.map((part, pIdx) => {
      if (!part) return null;
      const matchedKey = knownKeywords.find((k) => k.toLowerCase() === part.toLowerCase());
      if (matchedKey) {
        const isKeywordSelected =
          activeDisplayPreview?.type === "keyword" &&
          activeDisplayPreview?.term?.toLowerCase() === matchedKey.toLowerCase();

        return (
          <span
            key={`kw-${segIdx}-${pIdx}`}
            role="button"
            tabIndex={0}
            onClick={() => onSelectKeyword(matchedKey, messageId)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectKeyword(matchedKey, messageId);
              }
            }}
            className={`keyword-highlight ${isKeywordSelected ? "keyword-highlight-active" : ""}`}
            title={`Term: "${matchedKey}" • Click to view definition in right white box area`}
          >
            {part}
          </span>
        );
      }
      return isBold ? (
        <strong key={`b-${segIdx}-${pIdx}`} className="font-semibold text-slate-900 dark:text-white">
          {part}
        </strong>
      ) : (
        part
      );
    });

    return <span key={`seg-${segIdx}`}>{renderedParts}</span>;
  });
};

export default function InlineTokenRenderer({
  text,
  citations,
  messageId,
  activeDisplayPreview,
  onSelectCitation,
  onSelectFormula,
  onSelectKeyword
}) {
  return (
    <>
      {renderInlineTokens(
        text,
        citations,
        messageId,
        activeDisplayPreview,
        onSelectCitation,
        onSelectFormula,
        onSelectKeyword
      )}
    </>
  );
}
