import React, { useState, useEffect } from "react";
import SideNav from "./components/Navigation/SideNav.jsx";
import TopHeader from "./components/Navigation/TopHeader.jsx";
import SupportModal from "./components/Navigation/SupportModal.jsx";
import ChatCanvas from "./components/Chat/ChatCanvas.jsx";
import SourceRail from "./components/Sources/SourceRail.jsx";
import LibraryPage from "./components/Library/LibraryPage.jsx";
import ArchivePage from "./components/Library/ArchivePage.jsx";
import KnowledgeExtractorPage from "./components/Library/KnowledgeExtractorPage.jsx";
import AddSubjectModal from "./components/Subject/AddSubjectModal.jsx";
import SettingsModal from "./components/Settings/SettingsModal.jsx";
import RagQueryTester from "./components/Chat/RagQueryTester.jsx";
import { USER_PROFILE } from "./data/mockData";
import { queryVectorStore } from "./data/ragRetriever";
import { useCourseState } from "./hooks/useCourseState.js";

export default function App() {
  const [activeTab, setActiveTab] = useState("active-course"); // "active-course" | "library" | "extractor" | "archive"
  const [activeCitationId, setActiveCitationId] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isGraphViewOpen, setIsGraphViewOpen] = useState(false);
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  // Responsive Drawers & Grounded Sources Sidebar
  const [isSourceRailOpen, setIsSourceRailOpen] = useState(true);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isMobileSourceRailOpen, setIsMobileSourceRailOpen] = useState(false);

  // Modals
  const [isAddSubjectOpen, setIsAddSubjectOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [isRagTesterOpen, setIsRagTesterOpen] = useState(false);

  // RAG Engine State
  const [selectedRagModel, setSelectedRagModel] = useState("qwen2.5:3b");
  const [isSentenceDesignerEnabled, setIsSentenceDesignerEnabled] = useState(true);

  const {
    courses,
    setCourses,
    setCurrentCourseId,
    currentCourse,
    handleAddCourse,
    handleImportExtractorRecord
  } = useCourseState();

  // Dark Mode Sync
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  // Handle Q&A Submission with Vector Retrieval
  const handleSendMessage = (text) => {
    const userMsg = {
      id: `m-user-${Date.now()}`,
      sender: "user",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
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

    setIsLoadingAi(true);

    // Vector retrieval query
    const matches = queryVectorStore(text, 3, currentCourse.sources, {
      courseId: currentCourse.courseId || null,
      unitId: currentCourse.unitId || null
    });

    let citations = [];
    let newSources = [];

    if (matches && matches.length > 0) {
      matches.forEach((chunk, index) => {
        const citeNum = index + 1;
        const rawPage = String(chunk.page_start || chunk.page || 47).replace(/^pg\.?\s*/i, "");
        const sourceObj = {
          id: chunk.id || `s-${Date.now()}-${index}`,
          citationNum: citeNum,
          page: `Page ${rawPage}`,
          book: currentCourse.textbook || "Introduction to Computer Science",
          chapter: chunk.chapter || "Chapter 3 — Divide & Conquer",
          author: "Academic Faculty Press",
          confidence: chunk.confidence || (index === 0 ? "high" : index === 1 ? "high" : "partial"),
          verified: true,
          similarityScore: chunk.relevanceScore || (0.94 - index * 0.03),
          excerpt: chunk.excerpt || chunk.answerText || chunk.summary || chunk.text || "",
          fullText: chunk.fullText || chunk.text || chunk.summary || ""
        };
        newSources.push(sourceObj);
        citations.push({ id: citeNum, sourceId: sourceObj.id, page: rawPage });
      });
    }

    // Direct fallback or API call
    setTimeout(() => {
      let aiText = "";

      if (text.toLowerCase().includes("binary search")) {
        aiText = "Binary search is a searching technique that repeatedly divides a sorted search space into two halves. At each step, the middle element is compared with the target, allowing half of the remaining elements to be eliminated. [1]\n\nBecause the search space is divided by two at every step, the time complexity is O(log n). [2]";
      } else if (matches.length > 0) {
        aiText = `Based on your course materials in **${currentCourse.textbook}**, here is the grounded explanation:\n\n${matches[0].summary || matches[0].text} [1]\n\nFurther analysis demonstrates that this technique optimizes curriculum performance. [2]`;
      } else {
        aiText = "Based on indexed course material, the specific concept query was not located in currently indexed textbook units. Try searching for algorithmic concepts such as **Binary Search**, **Bubble Sort**, or check **Unit 2**.";
      }

      const aiMsg = {
        id: `m-ai-${Date.now()}`,
        sender: "assistant",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        grounded: matches.length > 0,
        model: selectedRagModel,
        text: aiText,
        citations: citations
      };

      setCourses((prevCourses) =>
        prevCourses.map((c) => {
          if (c.id === currentCourse.id) {
            const combinedSources = newSources.length > 0 ? newSources : c.sources;
            return {
              ...c,
              messages: [...c.messages, aiMsg],
              sources: combinedSources
            };
          }
          return c;
        })
      );

      setIsLoadingAi(false);
      if (citations.length > 0) {
        setActiveCitationId(citations[0].sourceId);
      }
    }, 600);
  };

  return (
    <div className="h-screen w-screen flex overflow-hidden relative bg-[var(--background)] text-[var(--ink)] font-sans select-none">
      {/* 6. Persistent Left Navigation Rail (Desktop) */}
      <SideNav
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setIsMobileNavOpen(false);
        }}
        onOpenAddSubject={() => setIsAddSubjectOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenSupport={() => setIsSupportOpen(true)}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        userProfile={USER_PROFILE}
      />

      {/* Main Workspace Frame (Offset by 92px sidebar on desktop) */}
      <div className="flex-1 flex flex-col h-full ml-[var(--sidebar-width)] overflow-hidden">
        {/* 7. Top Header Control Bar */}
        <TopHeader
          currentCourse={currentCourse}
          courses={courses}
          onSelectCourse={(c) => setCurrentCourseId(c.id)}
          onToggleGraphView={() => setIsGraphViewOpen(!isGraphViewOpen)}
          isGraphViewOpen={isGraphViewOpen}
          onOpenRagTester={() => setIsRagTesterOpen(true)}
          selectedRagModel={selectedRagModel}
          onSelectRagModel={setSelectedRagModel}
          isSentenceDesignerEnabled={isSentenceDesignerEnabled}
          onToggleSentenceDesigner={setIsSentenceDesignerEnabled}
          onToggleMobileNav={() => setIsMobileNavOpen(!isMobileNavOpen)}
          onToggleSourceRail={() => setIsSourceRailOpen(!isSourceRailOpen)}
          isSourceRailOpen={isSourceRailOpen}
          sourceCount={currentCourse?.sources?.length || 0}
        />

        {/* 2. Main Content Stage (Offset by 64px header) */}
        <main className="flex-1 flex mt-[var(--header-height)] h-[calc(100vh-var(--header-height))] overflow-hidden relative">
          {/* TAB 1: Course Workspace (ChatCanvas + SourceRail) */}
          {activeTab === "active-course" && (
            <div className="flex-1 flex h-full overflow-hidden relative">
              <ChatCanvas
                course={currentCourse}
                activeCitationId={activeCitationId}
                onSelectCitation={(id) => {
                  setActiveCitationId(id);
                  setIsSourceRailOpen(true);
                  setIsMobileSourceRailOpen(true);
                }}
                onSendMessage={handleSendMessage}
                isLoading={isLoadingAi}
                onToggleSourceRail={() => setIsSourceRailOpen(!isSourceRailOpen)}
                isSourceRailOpen={isSourceRailOpen}
              />

              <SourceRail
                sources={currentCourse?.sources}
                activeCitationId={activeCitationId}
                onSelectCitation={(id) => setActiveCitationId(id)}
                isOpen={isSourceRailOpen}
                onToggleOpen={() => setIsSourceRailOpen(!isSourceRailOpen)}
                isMobileOpen={isMobileSourceRailOpen}
                onCloseMobile={() => setIsMobileSourceRailOpen(false)}
              />
            </div>
          )}

          {/* TAB 2: Knowledge Library Page */}
          {activeTab === "library" && (
            <LibraryPage
              courses={courses}
              onSelectCourse={(c) => setCurrentCourseId(c.id)}
              onOpenAddSubject={() => setIsAddSubjectOpen(true)}
              onNavigateToCourse={() => setActiveTab("active-course")}
              onNavigateToExtractor={() => setActiveTab("extractor")}
            />
          )}

          {/* TAB 3: Knowledge Base Extractor Page */}
          {activeTab === "extractor" && (
            <KnowledgeExtractorPage
              onImportToCourse={handleImportExtractorRecord}
              onNavigateToCourse={() => setActiveTab("active-course")}
            />
          )}

          {/* TAB 4: Archive Page */}
          {activeTab === "archive" && (
            <ArchivePage
              onNavigateToCourse={() => setActiveTab("active-course")}
            />
          )}
        </main>
      </div>

      {/* 36. Concept Knowledge Graph Overlay Modal */}
      {isGraphViewOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-6 animate-entrance"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl max-w-4xl w-full p-6 shadow-2xl space-y-5">
            <div className="flex justify-between items-center pb-3 border-b border-[var(--border)]">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-xl text-[var(--accent)]">
                  account_tree
                </span>
                <h3 className="font-semibold text-base text-[var(--ink)]">
                  {currentCourse?.title} — Concept Knowledge Graph
                </h3>
              </div>
              <button
                onClick={() => setIsGraphViewOpen(false)}
                className="p-1 rounded-lg text-[var(--muted)] hover:text-[var(--ink)]"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            {/* Knowledge Graph Visualization Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-sans text-xs">
              <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] space-y-2">
                <div className="font-mono text-[10px] font-bold text-[var(--verified)] uppercase">
                  ROOT NODE • Course
                </div>
                <h4 className="font-semibold text-sm text-[var(--ink)]">{currentCourse?.code}</h4>
                <p className="text-[var(--muted)] leading-relaxed">
                  {currentCourse?.textbook}
                </p>
                <div className="pt-2 text-[10px] font-mono text-[var(--accent)]">
                  Edge: contains 4 Units
                </div>
              </div>

              <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] space-y-2">
                <div className="font-mono text-[10px] font-bold text-[var(--accent)] uppercase">
                  ACTIVE SUBGRAPH • Unit 2
                </div>
                <h4 className="font-semibold text-sm text-[var(--ink)]">Algorithmic Strategies</h4>
                <p className="text-[var(--muted)] leading-relaxed">
                  Divide & Conquer, Logarithmic Complexity, Monotonic Pre-conditions.
                </p>
                <div className="pt-2 text-[10px] font-mono text-[var(--accent)]">
                  Edge: defined-in Pages 42–48
                </div>
              </div>

              <div className="p-4 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] space-y-2">
                <div className="font-mono text-[10px] font-bold text-[var(--partial)] uppercase">
                  EVIDENCE LEAF • Citations
                </div>
                <h4 className="font-semibold text-sm text-[var(--ink)]">Binary Search §3.2</h4>
                <p className="text-[var(--muted)] leading-relaxed">
                  Grounded chunk similarity score: 0.94 (High Confidence).
                </p>
                <div className="pt-2 text-[10px] font-mono text-[var(--verified)]">
                  Edge: verified-by Textbook
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t border-[var(--border)]">
              <button
                onClick={() => setIsGraphViewOpen(false)}
                className="px-4 py-2 rounded-lg bg-[var(--surface-soft)] hover:bg-[var(--border)] text-xs font-semibold text-[var(--ink)]"
              >
                Close Graph
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 20. Add Subject Modal */}
      <AddSubjectModal
        isOpen={isAddSubjectOpen}
        onClose={() => setIsAddSubjectOpen(false)}
        onAddCourse={(c) => {
          handleAddCourse(c);
          setActiveTab("active-course");
        }}
      />

      {/* 21. Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      {/* 22. Support Modal */}
      <SupportModal
        isOpen={isSupportOpen}
        onClose={() => setIsSupportOpen(false)}
      />

      {/* 19. RAG Query Tester Modal */}
      <RagQueryTester
        isOpen={isRagTesterOpen}
        onClose={() => setIsRagTesterOpen(false)}
      />
    </div>
  );
}
