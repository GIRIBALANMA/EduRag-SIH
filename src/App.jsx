import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate, useLocation, useNavigate, useParams } from "react-router-dom";
import SideNav from "./components/Navigation/SideNav.jsx";
import SupportModal from "./components/Navigation/SupportModal.jsx";
import ChatCanvas from "./components/Chat/ChatCanvas.jsx";
import LibraryPage from "./components/Library/LibraryPage.jsx";
import ArchivePage from "./components/Library/ArchivePage.jsx";
import QuizPage from "./components/Quiz/QuizPage.jsx";
import QuizHistoryPage from "./components/Quiz/QuizHistoryPage.jsx";
import QuestionBankPage from "./components/QuestionBank/QuestionBankPage.jsx";
import PaperViewPage from "./components/QuestionBank/PaperViewPage.jsx";
import AddSubjectModal from "./components/Subject/AddSubjectModal.jsx";
import SettingsModal from "./components/Settings/SettingsModal.jsx";
import { USER_PROFILE } from "./data/mockData";
import { PAPERS_DATA } from "./data/questionBankDataset.js";
import { queryVectorStore } from "./data/ragRetriever";
import { useCourseState } from "./hooks/useCourseState.js";

/**
 * ScrollToTop
 * Resets window and view scroll position on route change.
 */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/**
 * StudyRoute
 * Synchronizes :courseId parameter with the active course state.
 */
function StudyRoute({
  courses,
  currentCourse,
  setCurrentCourseId,
  onSendMessage,
  isLoadingAi,
  thinkingStage,
  handleExplainFormula,
  selectedChapter,
  setSelectedChapter,
  activeTab,
  setActiveTab
}) {
  const { courseId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (courseId && courseId !== currentCourse?.id) {
      const match = courses.find((c) => c.id === courseId);
      if (match) {
        setCurrentCourseId(match.id);
      }
    }
  }, [courseId, courses, currentCourse, setCurrentCourseId]);

  return (
    <div className="flex-1 flex h-full w-full overflow-hidden relative">
      <ChatCanvas
        course={currentCourse}
        courses={courses}
        onSelectCourse={(c) => {
          setCurrentCourseId(c.id);
          setSelectedChapter("all");
          navigate(`/study/${c.id}`);
        }}
        sources={currentCourse?.sources}
        onSendMessage={onSendMessage}
        isLoading={isLoadingAi}
        thinkingStage={thinkingStage}
        onExplainFormula={handleExplainFormula}
        onOpenQuiz={() => navigate("/quiz")}
        selectedChapter={selectedChapter}
        onSelectChapter={setSelectedChapter}
        activeTab={activeTab}
        onNavigateTab={(tab) => setActiveTab(tab)}
      />
    </div>
  );
}

/**
 * PaperRoute
 * Directly renders a full exam paper by ID with deep-linking support.
 */
function PaperRoute({ onAskQuestionInChat }) {
  const { paperId } = useParams();
  const navigate = useNavigate();
  const paper = PAPERS_DATA.find((p) => p.id === paperId);

  if (!paper) {
    return <Navigate to="/question-bank" replace />;
  }

  return (
    <PaperViewPage
      paper={paper}
      onBack={() => navigate("/question-bank")}
      onAskQuestionInChat={onAskQuestionInChat}
    />
  );
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const [isNavOpen, setIsNavOpen] = useState(false);
  const [selectedChapter, setSelectedChapter] = useState("all");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [thinkingStage, setThinkingStage] = useState(0);

  // Modals (kept as transient overlays)
  const [isAddSubjectOpen, setIsAddSubjectOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);

  const {
    courses,
    setCourses,
    setCurrentCourseId,
    currentCourse,
    handleAddCourse
  } = useCourseState();

  // Route-driven active tab derivation
  const getActiveTab = (pathname) => {
    if (pathname.startsWith("/study")) return "active-course";
    if (pathname.startsWith("/quiz")) return "quiz";
    if (pathname.startsWith("/question-bank")) return "question-bank";
    if (pathname.startsWith("/archive")) return "archive";
    return "library";
  };

  const activeTab = getActiveTab(location.pathname);

  const TAB_TO_ROUTE = {
    library: "/",
    "active-course": "/study",
    quiz: "/quiz",
    "question-bank": "/question-bank",
    archive: "/archive"
  };

  const setActiveTab = (tab) => {
    const route = TAB_TO_ROUTE[tab] || "/";
    navigate(route);
  };

  // Dynamic document.title update on client-side route navigation
  useEffect(() => {
    const p = location.pathname;
    if (p.startsWith("/question-bank/paper/")) {
      document.title = "Exam Paper | EduRAG";
    } else if (p.startsWith("/question-bank")) {
      document.title = "Question Bank | EduRAG";
    } else if (p.startsWith("/study")) {
      document.title = `${currentCourse?.title || "Study Room"} | EduRAG`;
    } else if (p.startsWith("/quiz")) {
      document.title = "Assessment Quiz | EduRAG";
    } else if (p.startsWith("/archive")) {
      document.title = "Saved Answers & Notes | EduRAG";
    } else {
      document.title = "Material Bank | EduRAG";
    }
  }, [location.pathname, currentCourse]);

  // Dark Mode Sync
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  // Handle Chapter selection from Library and navigate to Study room
  const handleSelectChapterAndNavigate = (course, chapterTitle) => {
    setCurrentCourseId(course.id);
    setSelectedChapter(chapterTitle);
    navigate(`/study/${course.id}`);
  };

  // Formula click explanation handler
  const handleExplainFormula = (formulaObj) => {
    navigate("/study");
    const query = `Explain the formula "${formulaObj.title}" (${formulaObj.formula}) from ${formulaObj.chapter}: breakdown of each variable, standard SI units, and CBSE board exam numerical application.`;
    handleSendMessage(query);
  };

  // Question bank question explanation in chat
  const handleAskQuestionInChat = (questionText, subject) => {
    const matchedCourse = courses.find((c) => c.title.toLowerCase() === subject.toLowerCase());
    if (matchedCourse) {
      setCurrentCourseId(matchedCourse.id);
      navigate(`/study/${matchedCourse.id}`);
    } else {
      navigate("/study");
    }
    handleSendMessage(questionText);
  };

  // Handle Q&A Submission with Vector Retrieval & Progressive Thinking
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
    setThinkingStage(0);

    const stepInterval = setInterval(() => {
      setThinkingStage((prev) => {
        if (prev < 3) return prev + 1;
        clearInterval(stepInterval);
        return prev;
      });
    }, 600);

    setTimeout(() => {
      clearInterval(stepInterval);
      setIsLoadingAi(false);

      const courseSources = currentCourse?.sources || [];
      let matchedChunks = queryVectorStore(text, 3, courseSources, {
        courseId: currentCourse?.courseId
      });

      // Fallback across all indexed curriculum chunks if course-scoped search yields no hit
      if (!matchedChunks || matchedChunks.length === 0) {
        matchedChunks = queryVectorStore(text, 3, courseSources, {});
      }

      const citations = matchedChunks.map((chunk, idx) => ({
        id: idx + 1,
        sourceId: chunk.id,
        page: String(chunk.page_start || chunk.page || "1").replace(/^pg\.?\s*/i, "")
      }));

      const newSourcesToAttach = matchedChunks
        .filter((chunk) => !courseSources.some((s) => s.id === chunk.id))
        .map((chunk, idx) => ({
          id: chunk.id,
          citationNum: courseSources.length + idx + 1,
          page: chunk.page || `Page ${chunk.page_start || 1}`,
          book: chunk.textbook_source || chunk.subject || currentCourse?.textbook || "NCERT Textbook",
          chapter: chunk.chapter || chunk.sectionTitle || "Curriculum Core",
          author: "NCERT Editorial Board",
          confidence: chunk.confidence || "high",
          verified: Boolean(chunk.verified),
          similarityScore: chunk.relevanceScore || 0.92,
          excerpt: chunk.summary || chunk.answerText || chunk.text,
          fullText: chunk.text || chunk.answerText || "",
          contextHeader: chunk.context_header || chunk.fullPathDisplay || currentCourse?.title
        }));

      const groundedText = matchedChunks.length > 0
        ? `### Grounded Textbook Synthesis (${currentCourse?.title || "Syllabus"})\n` +
          matchedChunks
            .map((chunk, idx) => {
              const body = chunk.answerText || chunk.summary || chunk.text;
              const heading = chunk.sectionTitle ? `**${chunk.sectionTitle}**: ` : "";
              return `${idx + 1}. ${heading}${body} [${idx + 1}]`;
            })
            .join("\n\n") +
          `\n\n💡 Board Exam Tip: Cite exact textbook terminology and include the governing equation or definition for full step marks.`
        : `No directly verified passage matched your query in **${currentCourse?.title || "the selected textbook"}**. Try rephrasing with specific chapter terms (e.g., *Lenz's law*, *Aldol condensation*, *ILATE*, *Lac operon*, *Ohm's law*, or *Big-O*).`;

      const topConfidence = matchedChunks[0]?.confidence || "not_found";
      const isGrounded = matchedChunks.length > 0 && matchedChunks.some((c) => c.verified);

      const aiMsg = {
        id: `m-ai-${Date.now()}`,
        sender: "assistant",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        text: groundedText,
        groundedText,
        grounded: isGrounded,
        confidence: topConfidence,
        citations,
        isStrictlyGrounded: isGrounded,
        groundingScore: matchedChunks[0]?.relevanceScore || 0,
        matchedChunks,
        isVerified: isGrounded,
        hasDirectHit: matchedChunks.length > 0
      };

      setCourses((prevCourses) =>
        prevCourses.map((c) => {
          if (c.id === currentCourse.id) {
            return {
              ...c,
              sources: [...(c.sources || []), ...newSourcesToAttach],
              messages: [...c.messages, aiMsg],
            };
          }
          return c;
        })
      );
    }, 1200);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans antialiased select-none">
      <ScrollToTop />

      {/* 1. Persistent Side Navigation (Collapsible Rail / Drawer) */}
      <SideNav
        isExpanded={isNavOpen}
        onToggleExpanded={() => setIsNavOpen((prev) => !prev)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onNewChat={() => {
          if (activeTab !== "active-course") {
            setActiveTab("active-course");
          }
          setCourses((prev) =>
            prev.map((c) => (c.id === currentCourse?.id ? { ...c, messages: [] } : c))
          );
        }}
        onOpenAddSubject={() => setIsAddSubjectOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode((prev) => !prev)}
        userProfile={USER_PROFILE}
        currentCourse={currentCourse}
        courses={courses}
      />

      {/* 2. Main Workspace Frame */}
      <div className="flex-1 flex flex-col h-full overflow-hidden min-w-0">

        {/* 3. Main Dynamic Content Stage with Routes */}
        <main className="flex-1 flex h-full overflow-hidden relative">
          <Routes>
            {/* TAB 1: Material Bank (Landing Route) */}
            <Route
              path="/"
              element={
                <div className="flex-1 flex flex-col h-full w-full overflow-hidden relative">
                  <LibraryPage
                    courses={courses}
                    onSelectCourse={(c) => {
                      setCurrentCourseId(c.id);
                      navigate(`/study/${c.id}`);
                    }}
                    onSelectChapterAndNavigate={handleSelectChapterAndNavigate}
                    onNavigateToCourse={() => navigate("/study")}
                  />
                </div>
              }
            />
            <Route path="/library" element={<Navigate to="/" replace />} />

            {/* TAB 2: Study Room */}
            <Route
              path="/study"
              element={
                <StudyRoute
                  courses={courses}
                  currentCourse={currentCourse}
                  setCurrentCourseId={setCurrentCourseId}
                  onSendMessage={handleSendMessage}
                  isLoadingAi={isLoadingAi}
                  thinkingStage={thinkingStage}
                  handleExplainFormula={handleExplainFormula}
                  selectedChapter={selectedChapter}
                  setSelectedChapter={setSelectedChapter}
                  activeTab={activeTab}
                  setActiveTab={setActiveTab}
                />
              }
            />
            <Route
              path="/study/:courseId"
              element={
                <StudyRoute
                  courses={courses}
                  currentCourse={currentCourse}
                  setCurrentCourseId={setCurrentCourseId}
                  onSendMessage={handleSendMessage}
                  isLoadingAi={isLoadingAi}
                  thinkingStage={thinkingStage}
                  handleExplainFormula={handleExplainFormula}
                  selectedChapter={selectedChapter}
                  setSelectedChapter={setSelectedChapter}
                  activeTab={activeTab}
                  setActiveTab={setActiveTab}
                />
              }
            />

            {/* TAB 3: Dedicated Quiz Page */}
            <Route
              path="/quiz"
              element={
                <div className="flex-1 flex flex-col h-full w-full overflow-hidden relative">
                  <QuizPage
                    courses={courses}
                    currentCourse={currentCourse}
                    onNavigateToCourse={() => navigate("/study")}
                  />
                </div>
              }
            />

            {/* Dedicated Quiz History Archive Route */}
            <Route
              path="/quiz/history"
              element={
                <div className="flex-1 flex flex-col h-full w-full overflow-hidden relative">
                  <QuizHistoryPage />
                </div>
              }
            />

            {/* Quiz Attempt Deep-Link Route */}
            <Route
              path="/quiz/history/:attemptId"
              element={
                <div className="flex-1 flex flex-col h-full w-full overflow-hidden relative">
                  <QuizHistoryPage />
                </div>
              }
            />

            {/* TAB 4: Dedicated Question Bank Page */}
            <Route
              path="/question-bank"
              element={
                <div className="flex-1 flex flex-col h-full w-full overflow-hidden relative">
                  <QuestionBankPage
                    courses={courses}
                    currentCourse={currentCourse}
                    onNavigateToCourse={() => navigate("/study")}
                    onAskQuestionInChat={handleAskQuestionInChat}
                    onNavigateToQuiz={() => navigate("/quiz")}
                    onSaveToArchive={() => {}}
                  />
                </div>
              }
            />

            {/* Exam Paper Deep-Link Route */}
            <Route
              path="/question-bank/paper/:paperId"
              element={<PaperRoute onAskQuestionInChat={handleAskQuestionInChat} />}
            />

            {/* TAB 5: Saved Answers & Notes Archive */}
            <Route
              path="/archive"
              element={
                <div className="flex-1 flex flex-col h-full w-full overflow-hidden relative">
                  <ArchivePage
                    courses={courses}
                    onNavigateToLibrary={() => navigate("/")}
                    onNavigateToCourse={(item) => {
                      if (item && item.question) {
                        handleAskQuestionInChat(`Follow-up on: "${item.question}"`, item.subject || "Physics");
                      } else {
                        navigate("/study");
                      }
                    }}
                  />
                </div>
              }
            />

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>

      {/* Modals (Preserved as overlays) */}
      <AddSubjectModal
        isOpen={isAddSubjectOpen}
        onClose={() => setIsAddSubjectOpen(false)}
        onAddCourse={(c) => {
          handleAddCourse(c);
          navigate(`/study/${c.id}`);
        }}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      <SupportModal
        isOpen={isSupportOpen}
        onClose={() => setIsSupportOpen(false)}
      />
    </div>
  );
}
