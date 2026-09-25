import React from "react";
import MessageContentRenderer from "./MessageContentRenderer";
import CitationWhiteBoxArea from "./CitationWhiteBoxArea";
import ResponseActionButtons from "./ResponseActionButtons";

/**
 * ResponseBubble
 * The modular assistant response card.
 * Features a dual-column editorial layout:
 * - Left column: Content prose with interactive citations, formulas, and keyword tokens + ghost actions.
 * - Right column: Grounded NCERT evidence white-box area with instant variable and page citation inspectors.
 */
export default function ResponseBubble({
  msg,
  activePreview = null,
  isSpeaking = false,
  isCopied = false,
  onSpeak = () => {},
  onCopy = () => {},
  onSelectCitation = () => {},
  onSelectFormula = () => {},
  onSelectKeyword = () => {}
}) {
  if (!msg) return null;

  return (
    <div
      key={msg.id}
      data-testid={`response-bubble-${msg.id}`}
      className="w-full animate-entrance my-4"
    >
      {/* ─── Dual Column Layout: [ Extended Response Bubble ] + [ Right White Box Area ] ─── */}
      <div className="flex flex-col min-[860px]:flex-row items-start gap-3.5 lg:gap-5 w-full">
        
        {/* 1. Editorial Response Flow: seamless on canvas, zero rigid box borders */}
        <div className="flex-1 min-w-0 bg-transparent border-0 p-1 sm:p-2 transition-all duration-200">
          {/* Content with click-interactive tokens */}
          <div className="text-slate-900 dark:text-slate-100 text-sm leading-relaxed message-prose text-pretty break-words">
            <MessageContentRenderer
              text={msg.text}
              citations={msg.citations}
              messageId={msg.id}
              activeDisplayPreview={activePreview}
              onSelectCitation={onSelectCitation}
              onSelectFormula={onSelectFormula}
              onSelectKeyword={onSelectKeyword}
            />
          </div>

          {/* Inline Ghost Actions: Speaker, Copy & Timestamp */}
          <ResponseActionButtons
            messageId={msg.id}
            text={msg.text}
            timestamp={msg.timestamp}
            isSpeaking={isSpeaking}
            isCopied={isCopied}
            onSpeak={onSpeak}
            onCopy={onCopy}
          />
        </div>

        {/* 2. White Box Area: Citation and Term Grounding Panel */}
        <CitationWhiteBoxArea
          msg={msg}
          activePreview={activePreview}
          onSelectCitation={(citeId) => onSelectCitation(citeId, msg.id)}
        />

      </div>
    </div>
  );
}
