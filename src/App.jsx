import React, { useState, useEffect } from "react";
import SideNav from "./components/Navigation/SideNav.jsx";
import TopHeader from "./components/Navigation/TopHeader.jsx";
import ChatCanvas from "./components/Chat/ChatCanvas.jsx";
import SourceRail from "./components/Sources/SourceRail.jsx";
import LibraryPage from "./components/Library/LibraryPage.jsx";
import KnowledgeExtractorPage from "./components/Library/KnowledgeExtractorPage.jsx";
import ArchivePage from "./components/Library/ArchivePage.jsx";
import AddSubjectModal from "./components/Subject/AddSubjectModal.jsx";
import SettingsModal from "./components/Settings/SettingsModal.jsx";
import SupportModal from "./components/Navigation/SupportModal.jsx";
import RagQueryTester from "./components/Chat/RagQueryTester.jsx";
import { USER_PROFILE } from "./data/mockData";
import { queryVectorStore } from "./data/ragRetriever";
import { beautifyRagText } from "./utils/textFormatter.js";
import { useCourseState } from "./hooks/useCourseState.js";

export default function App() {
  const [activeTab, setActiveTab] = useState("active-course"); // "active-course" | "library" | "extractor" | "archive"
  const [activeCitationId, setActiveCitationId] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const {
    courses,
    setCourses,
    setCurrentCourseId,
    currentCourse,
    handleAddCourse,
    handleImportExtractorRecord,
    handleUndoLastImport
  } = useCourseState();

  // Modal states for dialog tools
  const [isAddSubjectOpen, setIsAddSubjectOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [isGraphViewOpen, setIsGraphViewOpen] = useState(false);
  const [isRagTesterOpen, setIsRagTesterOpen] = useState(false);

  // Synchronize dark mode class on html root
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const [selectedRagModel, setSelectedRagModel] = useState("qwen2.5:3b");
  const [isSentenceDesignerEnabled, setIsSentenceDesignerEnabled] = useState(true);

  const handleSendMessage = (text) => {
    const userMsg = {
      id: `m-user-${Date.now()}`,
      sender: "user",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: text,
    };

    setCourses((prevCourses) =>
      prevCourses.map((c) => {
        if (c.id === currentCourse.id) {
          return { ...c, messages: [...c.messages, userMsg] };
        }
        return c;
      })
    );

    // § Stage 1 InputPayload — courseId/unitId for pre-filter (§3.1)
    const inputPayload = {
      courseId: currentCourse.courseId || null,
      unitId: currentCourse.unitId || null,
    };
    const matches = queryVectorStore(text, 3, currentCourse.sources, inputPayload);

    let citations = [];
    let newSources = [];

    if (matches.length > 0) {
      matches.forEach((chunk, index) => {
        const citNum = index + 1;
        const rawPage = String(chunk.page_start || chunk.page || 1).replace(/^pg\.?\s*/i, '');
        const sourceObj = {
          id: chunk.id || `s-${Date.now()}-${index}`,
          citationNum: citNum,
          page: chunk.page || `pg. ${rawPage}`,
          book: currentCourse.textbook,
          author: "Tamil Nadu State Board Textbook",
          // § 4.7 — use extracted answerText as excerpt, not raw chunk text
          excerpt: chunk.answerText || chunk.summary || chunk.text || "",
          fullText: chunk.text || "",
          relevanceScore: chunk.relevanceScore || 0.95,
          contextHeader: chunk.context_header || chunk.section,
          // § 4.7 — new response shape fields
          confidence: chunk.confidence || "partial",
          verified: chunk.verified !== undefined ? chunk.verified : true,
          sectionTitle: chunk.sectionTitle || chunk.section || "",
          fullPathDisplay: chunk.fullPathDisplay || chunk.full_path_display || chunk.context_header || "",
        };
        newSources.push(sourceObj);
        citations.push({ id: citNum, sourceId: sourceObj.id, page: rawPage });
      });
    }

      const updateCourseStateWithSources = (aiMsg) => {
        setCourses((prevCourses) =>
          prevCourses.map((c) => {
            if (c.id === currentCourse.id) {
              const activeIds = newSources.map(s => s.id);
              const remaining = (c.sources || [])
                .filter(s => !activeIds.includes(s.id))
                .map((s, idx) => ({ ...s, citationNum: newSources.length + idx + 1 }));

              const combined = newSources.length ? [...newSources, ...remaining] : c.sources;

              return {
                ...c,
                messages: [...c.messages, aiMsg],
                sources: combined
              };
            }
            return c;
          })
        );
      };

      const extractTargetedConcept = (fullText, userQuery) => {
        if (!fullText) return "";
        const queryClean = userQuery.toLowerCase().trim();
        const coreTerm = queryClean.replace(/what\s+is|define|meaning\s+of|explain|the|a|an/gi, "").trim();
        const termStem = coreTerm.endsWith("s") ? coreTerm.slice(0, -1) : coreTerm;

        if (!termStem || termStem.length < 2) return fullText.slice(0, 180);

        const sentences = fullText.split(/(?<=[.!?])\s+|\b\s*\n\s*\n\s*/);
        const matchedSentence = sentences.find(s => {
          const sLower = s.toLowerCase();
          return sLower.includes(termStem) && /(is|are|refer|refers|mean|means|defined)/i.test(sLower);
        }) || sentences.find(s => s.toLowerCase().includes(termStem));

        if (matchedSentence) {
          let clean = matchedSentence.replace(/^\d+(\.\d+)*\s*/, "").replace(/^(1\.2\.2\s*)?parameters\s+and\s+arguments\s*/i, "").replace(/\s+/g, ' ').trim();
          if (clean.length > 20) {
            return clean.charAt(0).toUpperCase() + clean.slice(1);
          }
        }

        return fullText.slice(0, 180).replace(/\s+/g, ' ').trim();
      };

      if (!isSentenceDesignerEnabled) {
        let directText = "";
        if (matches.length > 0) {
          const primaryMatches = (matches[0].relevanceScore >= 0.90 || (matches[0].rawScore && matches[0].rawScore >= 20))
            ? matches.slice(0, 1)
            : matches.slice(0, 2);

          directText = `**Grounded Textbook Output (${primaryMatches.length} Primary Passage)**:\n\n` +
            primaryMatches.map((m, idx) => {
              const rawP = String(m.page_start || m.page || 1).replace(/^pg\.?\s*/i, '');
              const targetedDef = extractTargetedConcept(m.text || m.summary, text);
              const rawTextClean = (m.text || "").replace(/\s+/g, ' ').trim();
              const cleanExcerpt = rawTextClean ? (rawTextClean.length > 220 ? `${rawTextClean.slice(0, 220)}...` : rawTextClean) : (m.summary || "");

              return `**Passage [${idx + 1}]** (Page pg. ${rawP}):\n> **Core Concept**: ${targetedDef}\n> **Verbatim Excerpt**: "${cleanExcerpt}"`;
            }).join("\n\n");
        } else {
          // § 3.6 / §4.9 — not_found: explicit signal, never a best-effort guess
          directText = "Not found in indexed material. The textbook chunks currently indexed do not contain a passage that answers this query. Try rephrasing or checking a different unit.";
        }

        const aiMsg = {
          id: `m-ai-${Date.now()}`,
          sender: "assistant",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          grounded: true,
          text: directText,
          citations: citations
        };

        updateCourseStateWithSources(aiMsg);
        return;
      }

      fetch("/api/rag/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: text,
          retrievedChunks: matches,
          model: selectedRagModel
        })
      })
        .then((res) => res.json())
        .then((data) => {
          const aiMsg = {
            id: `m-ai-${Date.now()}`,
            sender: "assistant",
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            grounded: true,
            text: beautifyRagText(data.text || "Generated RAG answer."),
            citations: citations
          };

          updateCourseStateWithSources(aiMsg);
        })
      .catch(() => {
        const fallbackText = matches.length > 0
          ? `**Exact RAG Retrieval Output**:\n\n` + matches.map((m, i) => `[${i+1}] ${m.text || m.summary}`).join("\n\n")
          : "Based on textbook index, no matching concepts were retrieved.";

        const aiMsg = {
          id: `m-ai-${Date.now()}`,
          sender: "assistant",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          grounded: matches.length > 0,
          text: fallbackText,
          citations: citations
        };

        setCourses((prevCourses) =>
          prevCourses.map((c) => {
            if (c.id === currentCourse.id) {
              return {
                ...c,
                messages: [...c.messages, aiMsg]
              };
            }
            return c;
          })
        );
      });
  };

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden relative dot-grid bg-surface dark:bg-tertiary">
      <SideNav
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onOpenAddSubject={() => setIsAddSubjectOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenSupport={() => setIsSupportOpen(true)}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        userProfile={USER_PROFILE}
      />

      <TopHeader
        currentCourse={currentCourse}
        courses={courses}
        onSelectCourse={(course) => setCurrentCourseId(course.id)}
        onToggleGraphView={() => setIsGraphViewOpen(!isGraphViewOpen)}
        isGraphViewOpen={isGraphViewOpen}
        onOpenRagTester={() => setIsRagTesterOpen(true)}
        selectedRagModel={selectedRagModel}
        onSelectRagModel={setSelectedRagModel}
        isSentenceDesignerEnabled={isSentenceDesignerEnabled}
        onToggleSentenceDesigner={(val) => setIsSentenceDesignerEnabled(val)}
      />

      <main className="flex-grow ml-sidebar-w mt-16 flex h-[calc(100vh-64px)] w-[calc(100%-96px)] overflow-hidden relative">
        {/* PAGE 1: Active Course Chat & Citation View */}
        {activeTab === "active-course" && (
          <>
            <ChatCanvas
              course={currentCourse}
              activeCitationId={activeCitationId}
              onSelectCitation={(citationId) => setActiveCitationId(citationId)}
              onSendMessage={handleSendMessage}
            />

            <SourceRail
              sources={currentCourse?.sources}
              activeCitationId={activeCitationId}
              onSelectCitation={(citationId) => setActiveCitationId(citationId)}
            />

            {isGraphViewOpen && (
              <div className="absolute inset-0 bg-primary/80 dark:bg-tertiary/90 backdrop-blur-md z-30 flex flex-col p-8 animate-in fade-in duration-200">
                <div className="flex justify-between items-center pb-4 border-b border-line-border/30 text-on-primary">
                  <div>
                    <h3 className="font-fraunces text-2xl font-semibold flex items-center gap-2">
                      <span className="material-symbols-outlined text-amber-deep">account_tree</span>
                      {currentCourse?.title} - Concept Knowledge Graph
                    </h3>
                    <p className="font-mono text-xs text-on-primary-container mt-1">
                      Semantic Entity Graph & Inter-Topic Citations
                    </p>
                  </div>
                  <button
                    onClick={() => setIsGraphViewOpen(false)}
                    className="p-2 bg-surface-container-lowest/10 hover:bg-surface-container-lowest/20 text-on-primary rounded-lg transition-colors"
                  >
                    <span className="material-symbols-outlined text-xl">close</span>
                  </button>
                </div>

                <div className="flex-grow flex items-center justify-center relative p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
                    <div className="bg-surface-high-contrast dark:bg-tertiary-container text-primary dark:text-on-primary p-5 rounded-xl border border-line-border dark:border-outline-variant shadow-lg">
                      <div className="flex items-center gap-2 mb-2 text-amber-deep font-mono text-xs font-bold">
                        <span className="material-symbols-outlined text-sm">hub</span>
                        ROOT CONCEPT
                      </div>
                      <h4 className="font-fraunces text-lg font-bold">Algorithmic Strategies</h4>
                      <p className="font-inter text-xs text-slate dark:text-slate-light mt-2">
                        Unit 1 Problem Solving Techniques: Searching, Sorting, and Dynamic Programming.
                      </p>
                    </div>

                    <div className="bg-surface-high-contrast dark:bg-tertiary-container text-primary dark:text-on-primary p-5 rounded-xl border border-line-border dark:border-outline-variant shadow-lg">
                      <div className="flex items-center gap-2 mb-2 text-primary dark:text-on-primary font-mono text-xs font-bold">
                        <span className="material-symbols-outlined text-sm">share</span>
                        SEARCHING & SORTING
                      </div>
                      <h4 className="font-fraunces text-lg font-bold">Binary Search & Bubble Sort</h4>
                      <p className="font-inter text-xs text-slate dark:text-slate-light mt-2">
                        O(log n) divide and conquer search & O(n²) adjacent swap sorting.
                      </p>
                    </div>

                    <div className="bg-surface-high-contrast dark:bg-tertiary-container text-primary dark:text-on-primary p-5 rounded-xl border border-line-border dark:border-outline-variant shadow-lg">
                      <div className="flex items-center gap-2 mb-2 text-secondary font-mono text-xs font-bold">
                        <span className="material-symbols-outlined text-sm">assignment_turned_in</span>
                        TEXTBOOK SOURCE
                      </div>
                      <h4 className="font-fraunces text-lg font-bold">Class 12 CS Chapter 4</h4>
                      <p className="font-inter text-xs text-slate dark:text-slate-light mt-2">
                        Govt. of Tamil Nadu Textbook, Pages 31-45 (PDF Pages 37-52).
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* PAGE 2: Library Page */}
        {activeTab === "library" && (
          <LibraryPage
            courses={courses}
            onNavigateToExtractor={() => setActiveTab("extractor")}
          />
        )}

        {/* PAGE 3: KB Extractor Page */}
        {activeTab === "extractor" && (
          <KnowledgeExtractorPage
            onImportToCourse={handleImportExtractorRecord}
            onUndoLastImport={handleUndoLastImport}
            onNavigateToCourse={() => setActiveTab("active-course")}
          />
        )}

        {/* PAGE 4: Archive Page */}
        {activeTab === "archive" && (
          <ArchivePage
            onNavigateToCourse={() => setActiveTab("active-course")}
          />
        )}
      </main>

      <AddSubjectModal
        isOpen={isAddSubjectOpen}
        onClose={() => setIsAddSubjectOpen(false)}
        onAddCourse={handleAddCourse}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        userProfile={USER_PROFILE}
      />

      <SupportModal
        isOpen={isSupportOpen}
        onClose={() => setIsSupportOpen(false)}
      />

      <RagQueryTester
        isOpen={isRagTesterOpen}
        onClose={() => setIsRagTesterOpen(false)}
      />
    </div>
  );
}
