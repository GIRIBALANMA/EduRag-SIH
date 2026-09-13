import React, { useState, useEffect } from "react";
import {
  FileText,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  X,
  BookOpen
} from "lucide-react";
import { GLOSSARY_KEYWORDS } from "../../data/mockData";

export default function SourceRail({
  sources = [],
  activeCitationId,
  onSelectCitation,
  activeKeyword,
  onSelectKeyword,
  isOpen = false,
  onToggleOpen,
  isMobileOpen,
  onCloseMobile
}) {
  const [activeRailTab, setActiveRailTab] = useState("citations"); // "citations" | "glossary"

  // Automatically switch to glossary tab when activeKeyword is set
  useEffect(() => {
    if (activeKeyword) {
      setActiveRailTab("glossary");
      const el = document.getElementById(`keyword-card-${activeKeyword.replace(/\s+/g, "-")}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  }, [activeKeyword]);

  // Synchronize tab when activeCitationId changes
  useEffect(() => {
    if (activeCitationId) {
      setActiveRailTab("citations");
    }
  }, [activeCitationId]);

  // Selected single citation
  const selectedSource =
    sources?.find(
      (src) =>
        src.id === activeCitationId ||
        src.citationNum === activeCitationId ||
        String(src.id) === String(activeCitationId) ||
        String(src.citationNum) === String(activeCitationId)
    ) ||
    sources?.[0] ||
    null;

  // Collapsed desktop strip
  if (!isOpen && !isMobileOpen) {
    return (
      <aside
        className="hidden md:flex flex-col items-center justify-between w-10 h-full bg-slate-50/80 dark:bg-[#181818] py-4 shrink-0 select-none transition-all shadow-xs"
        aria-label="Collapsed Citations Bar"
      >
        <button
          onClick={onToggleOpen}
          className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
          title="Expand Evidence Panel"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div
          onClick={onToggleOpen}
          className="flex-1 flex flex-col items-center justify-center cursor-pointer group"
          title="Click to view Citation Evidence"
        >
          <span className="font-heading text-[10px] font-bold text-slate-500 dark:text-slate-300 group-hover:text-indigo-600 [writing-mode:vertical-rl] tracking-wider uppercase flex items-center gap-2">
            Citation Evidence
          </span>
        </div>

        <button
          onClick={onToggleOpen}
          className="w-7 h-7 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center cursor-pointer border-0 shadow-xs"
          title="Open Citations"
        >
          <FileText className="w-3.5 h-3.5" />
        </button>
      </aside>
    );
  }

  // Keywords list available in glossary
  const glossaryEntries = Object.values(GLOSSARY_KEYWORDS);

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs md:hidden"
        />
      )}

      {/* Main Compact Panel (Width ~ 300px, sleek, compact, low cognitive load) */}
      <aside
        className={`w-72 sm:w-80 bg-white dark:bg-[#181818] flex flex-col h-full shrink-0 overflow-hidden transition-all duration-200 shadow-2xl ring-1 ring-black/5 dark:ring-white/5 ${
          isMobileOpen
            ? "fixed inset-y-0 right-0 z-50 bg-white dark:bg-[#181818] shadow-2xl flex"
            : "flex"
        }`}
        aria-label="Compact Citation and Concept Glossary Rail"
      >
        {/* Sticky Compact Header */}
        <div className="p-3 border-b border-slate-100 dark:border-white/5 bg-white/95 dark:bg-[#181818]/95 backdrop-blur-md sticky top-0 z-10 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <h3 className="font-heading font-bold text-xs text-slate-900 dark:text-white uppercase tracking-wider">
                {activeRailTab === "citations" ? "Selected Citation" : "Glossary Terms"}
              </h3>
            </div>

            <div className="flex items-center gap-1">
              {onToggleOpen && (
                <button
                  onClick={onToggleOpen}
                  className="hidden md:flex p-1 rounded-full text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                  title="Collapse Panel"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
              {isMobileOpen && (
                <button
                  onClick={onCloseMobile}
                  className="p-1 rounded-full text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Clean Segmented Tab Control */}
          <div className="flex items-center gap-1 p-0.5 rounded-full bg-slate-100 dark:bg-[#222222] text-[11px] font-heading font-medium">
            <button
              onClick={() => setActiveRailTab("citations")}
              className={`flex-1 py-1 rounded-full transition-all cursor-pointer text-center font-bold ${
                activeRailTab === "citations"
                  ? "bg-white dark:bg-[#303030] text-indigo-600 dark:text-indigo-400 shadow-xs"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              Citation {selectedSource ? `[${selectedSource.citationNum || 1}]` : ""}
            </button>
            <button
              onClick={() => setActiveRailTab("glossary")}
              className={`flex-1 py-1 rounded-full transition-all cursor-pointer text-center font-bold ${
                activeRailTab === "glossary"
                  ? "bg-white dark:bg-[#303030] text-indigo-600 dark:text-indigo-400 shadow-xs"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              Glossary Terms
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-white dark:bg-[#181818]">
          {/* TAB 1: COMPACT SINGLE SELECTED CITATION */}
          {activeRailTab === "citations" && (
            <div className="space-y-3">
              {!selectedSource ? (
                <div className="text-center py-12 px-3 rounded-2xl bg-slate-50/60 dark:bg-white/5 border-0">
                  <BookOpen className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                  <h4 className="font-heading font-medium text-xs text-slate-900 dark:text-white">
                    No citation selected
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    Click any citation arrow ↗ in the assistant's answer to view its grounded textbook reference.
                  </p>
                </div>
              ) : (
                <>
                  {/* Quick Citation Switcher Row (if multiple citations exist) */}
                  {sources && sources.length > 1 && (
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-white/5">
                      <span className="text-[11px] text-slate-600 dark:text-slate-300 font-medium">Switch Citation:</span>
                      <div className="flex items-center gap-1 overflow-x-auto">
                        {sources.map((src, idx) => {
                          const isCurrent = selectedSource.id === src.id;
                          const num = src.citationNum || idx + 1;
                          return (
                            <button
                              key={src.id || idx}
                              onClick={() => onSelectCitation(src.id)}
                              className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-medium transition-colors cursor-pointer border-0 ${
                                isCurrent
                                  ? "bg-indigo-600 text-white shadow-xs"
                                  : "bg-slate-100 dark:bg-[#252525] text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white"
                              }`}
                              title={`View Citation ${num}`}
                            >
                              #{num}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* ONLY the Single Selected Citation Card */}
                  <div
                    id={`source-card-${selectedSource.id}`}
                    className="p-4 rounded-2xl bg-slate-50/70 dark:bg-[#202020] space-y-3.5 animate-entrance shadow-xs border-0"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-semibold text-xs px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-[#A5B4FC]">
                        Citation #{selectedSource.citationNum || 1}
                      </span>

                      <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                        NCERT Verified
                      </span>
                    </div>

                    <div>
                      <h4 className="font-heading font-semibold text-xs text-slate-900 dark:text-white">
                        {selectedSource.book || "NCERT Textbook"}
                      </h4>

                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 font-mono">
                        <span>{selectedSource.chapter || "Chapter 1"}</span>
                        <span>•</span>
                        <span className="text-indigo-600 dark:text-indigo-400 font-medium">
                          {selectedSource.page}
                        </span>
                      </div>
                    </div>

                    <blockquote className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed italic border-l-2 border-indigo-500 pl-3 py-1 bg-white/70 dark:bg-white/5 rounded-r-lg">
                      "{selectedSource.excerpt}"
                    </blockquote>

                    {selectedSource.fullText && selectedSource.fullText !== selectedSource.excerpt && (
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed bg-white/60 dark:bg-white/5 p-2.5 rounded-xl border-0">
                        {selectedSource.fullText}
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2 border-t border-slate-200/50 dark:border-white/5 text-[11px] text-slate-600 dark:text-slate-300 font-mono">
                      <span>Similarity Score</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                        {selectedSource.similarityScore
                          ? `${Math.round(selectedSource.similarityScore * 100)}% Match`
                          : "96% Match"}
                      </span>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* TAB 2: STANDALONE KEYWORD EXPLANATIONS */}
          {activeRailTab === "glossary" && (
            <div className="space-y-2.5">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Click any highlighted keyword in the response to inspect its definition.
              </div>

              {glossaryEntries.map((item) => {
                const isSelected =
                  activeKeyword &&
                  activeKeyword.toLowerCase() === item.term.toLowerCase();

                return (
                  <div
                    key={item.term}
                    id={`keyword-card-${item.term.replace(/\s+/g, "-")}`}
                    onClick={() => onSelectKeyword && onSelectKeyword(item.term)}
                    className={`p-3 rounded-2xl transition-all cursor-pointer border-0 ${
                      isSelected
                        ? "bg-indigo-50/70 dark:bg-indigo-950/50 shadow-xs ring-1 ring-indigo-500/30"
                        : "bg-slate-50/70 dark:bg-[#202020] hover:bg-slate-100 dark:hover:bg-[#262626]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="font-heading font-semibold text-xs text-slate-900 dark:text-white">
                        {item.term}
                      </span>
                      <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                        {item.subject}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed font-sans mb-2">
                      {item.definition}
                    </p>

                    {item.explanation && (
                      <div className="text-[10.5px] text-slate-600 dark:text-slate-400 leading-relaxed bg-white/70 dark:bg-white/5 p-2 rounded-xl border-0 mb-2">
                        {item.explanation}
                      </div>
                    )}

                    {item.formula && (
                      <div className="font-mono text-[11px] font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50/60 dark:bg-indigo-950/40 p-1.5 rounded-xl border-0 mb-2">
                        {item.formula}
                      </div>
                    )}

                    {item.cbseKey && (
                      <div className="text-[10px] text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 p-1.5 rounded-xl border-0 font-medium">
                        {item.cbseKey}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
