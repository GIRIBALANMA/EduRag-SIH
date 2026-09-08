import React, { useState, useEffect } from "react";
import SideNav from "./components/Navigation/SideNav.jsx";
import TopHeader from "./components/Navigation/TopHeader.jsx";
import SupportModal from "./components/Navigation/SupportModal.jsx";
import ChatCanvas from "./components/Chat/ChatCanvas.jsx";
import LibraryPage from "./components/Library/LibraryPage.jsx";
import ArchivePage from "./components/Library/ArchivePage.jsx";
import QuizPage from "./components/Quiz/QuizPage.jsx";
import QuestionBankPage from "./components/QuestionBank/QuestionBankPage.jsx";
import AddSubjectModal from "./components/Subject/AddSubjectModal.jsx";
import SettingsModal from "./components/Settings/SettingsModal.jsx";
import { USER_PROFILE } from "./data/mockData";
import { queryVectorStore } from "./data/ragRetriever";
import { useCourseState } from "./hooks/useCourseState.js";

export default function App() {
  // Navigation Flow: Landing page is "library" (Material Bank) as requested
  const [activeTab, setActiveTab] = useState("library"); // "library" | "active-course" | "quiz" | "question-bank" | "archive"
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [selectedChapter, setSelectedChapter] = useState("all");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [thinkingStage, setThinkingStage] = useState(0);

  // Modals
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

  // Dark Mode Sync
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  // Step 2 -> Step 3: Direct chapter selection navigates to Chat Interface
  const handleSelectChapterAndNavigate = (course, chapterTitle) => {
    setCurrentCourseId(course.id);
    setSelectedChapter(chapterTitle);
    setActiveTab("active-course");
  };

  // Formula click explanation handler
  const handleExplainFormula = (formulaObj) => {
    setActiveTab("active-course");
    const query = `Explain the formula "${formulaObj.title}" (${formulaObj.formula}) from ${formulaObj.chapter}: breakdown of each variable, standard SI units, and CBSE board exam numerical application.`;
    handleSendMessage(query);
  };

  // Question bank question explanation in chat
  const handleAskQuestionInChat = (questionText, subject) => {
    const matchedCourse = courses.find((c) => c.title.toLowerCase() === subject.toLowerCase());
    if (matchedCourse) {
      setCurrentCourseId(matchedCourse.id);
    }
    setActiveTab("active-course");
    handleSendMessage(questionText);
  };

  // Handle Q&A Submission with Vector Retrieval & Claude-Style Progressive Thinking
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
          book: currentCourse.textbook || "NCERT Textbook",
          chapter: chunk.chapter || "Chapter 1",
          author: "NCERT Editorial Board",
          confidence: chunk.confidence || "high",
          verified: true,
          similarityScore: chunk.relevanceScore || (0.96 - index * 0.03),
          excerpt: chunk.excerpt || chunk.answerText || chunk.summary || chunk.text || "",
          fullText: chunk.fullText || chunk.text || chunk.summary || ""
        };
        newSources.push(sourceObj);
        citations.push({ id: citeNum, sourceId: sourceObj.id, page: rawPage });
      });
    }

    // Progressive Thinking Stages Simulation (Claude-Style status preview)
    const stage1 = setTimeout(() => setThinkingStage(1), 350);
    const stage2 = setTimeout(() => setThinkingStage(2), 700);
    const stage3 = setTimeout(() => setThinkingStage(3), 1050);

    setTimeout(() => {
      let aiText = "";
      const queryLower = text.toLowerCase();

      // Case 0: Formula query
      if (
        queryLower.includes("formula") ||
        queryLower.includes("formulas") ||
        queryLower.includes("equation")
      ) {
        if (currentCourse.code.includes("PHY") || queryLower.includes("physics")) {
          aiText = `### High-Yield NCERT Formulas: Physics (Class 12th)\nHere is the curated formula sheet grounded in **NCERT Physics Class XII**: [1]\n\n1. **Coulomb's Law**:\n$$F = (1 / 4πε₀) · (|q₁ · q₂| / r²)$$\nElectrostatic force between stationary point charges in vacuum ($k = 8.99 × 10⁹\\text{ N·m²/C²}$). [1]\n\n2. **Faraday-Lenz Law of EMI**:\n$$ℰ = -N · (dΦ_B / dt) = -N · \\frac{d(B · A · \\cos θ)}{dt}$$\nInduced electromotive force opposing the change in magnetic flux. Negative sign embodies **Lenz's Law** and **Conservation of Energy**. [2]\n\n3. **Lens Maker's Formula (Ray Optics)**:\n$$1/f = (μ - 1) · (1/R₁ - 1/R₂)$$\nRelates focal length $f$ with refractive index $μ$ and radii of curvature $R₁, R₂$. [3]\n\n💡 Board Exam Tip: In CBSE numericals, strictly convert all distances to standard SI units (meters) and follow Cartesian sign conventions for focal length!`;
          citations = [
            { id: 1, sourceId: "phy-src-1", page: "10" },
            { id: 2, sourceId: "phy-src-2", page: "208" },
            { id: 3, sourceId: "phy-src-3", page: "326" }
          ];
        } else if (currentCourse.code.includes("CHEM") || queryLower.includes("chem")) {
          aiText = `### High-Yield NCERT Formulas: Chemistry (Class 12th)\nHere is the curated formula sheet grounded in **NCERT Chemistry Class XII**: [1]\n\n1. **Nernst Equation (at 298 K)**:\n$$E_{\\text{cell}} = E°_{\\text{cell}} - \\frac{0.0591}{n} \\log_{10}\\left( \\frac{[\\text{Anode}]}{[\\text{Cathode}]} \\right)$$\nCalculates non-standard electrode potential. [1]\n\n2. **Arrhenius Rate Equation**:\n$$\\log_{10}\\left(\\frac{k₂}{k₁}\\right) = \\frac{E_a}{2.303R} \\left( \\frac{T₂ - T₁}{T₁ · T₂} \\right)$$\nActivation energy and temperature relation for reaction rate constants. [2]\n\n💡 Board Exam Tip: Pure solid electrode elements $[M(s)] = 1$ are omitted from reaction quotients in Nernst equation calculations!`;
          citations = [
            { id: 1, sourceId: "chem-src-1", page: "70" },
            { id: 2, sourceId: "chem-src-2", page: "112" }
          ];
        } else if (currentCourse.code.includes("MATH") || queryLower.includes("math")) {
          aiText = `### High-Yield NCERT Formulas: Mathematics (Class 12th)\nHere is the formula summary grounded in **NCERT Mathematics Class XII**: [1]\n\n1. **Integration by Parts (ILATE rule)**:\n$$∫ u · v \\, dx = u · ∫ v \\, dx - ∫ [ (du/dx) · ∫ v \\, dx ] \\, dx$$\nFollows **ILATE rule**: Inverse Trig > Logarithmic > Algebraic > Trigonometric > Exponential. [1]\n\n2. **Shortest Distance Between Skew Lines**:\n$$d = \\frac{| (\\vec{a}₂ - \\vec{a}₁) · (\\vec{b}₁ \\times \\vec{b}₂) |}{| \\vec{b}₁ \\times \\vec{b}₂ |}$$\nGuaranteed 5-Mark question for skew lines in 3D Space. [2]\n\n💡 Board Exam Tip: Always write the integration constant $+ C$ for indefinite integrals for full step marks!`;
          citations = [
            { id: 1, sourceId: "math-src-1", page: "330" },
            { id: 2, sourceId: "math-src-2", page: "475" }
          ];
        } else {
          aiText = `### NCERT Formulas & Equations: ${currentCourse.title}\nHere are the syllabus formulas grounded in **${currentCourse.textbook}**: [1]\n\n1. **Fundamental Governing Relationship**:\n$$V = I · R$$\nGoverned by **Ohm's Law** at constant temperature. [1]\n\n💡 Board Exam Tip: Always write the formula first before substituting numerical values!`;
          citations = [{ id: 1, sourceId: "gen-src-1", page: "200" }];
        }
      }
      // Case 1: Lenz's law
      else if (queryLower.includes("lenz") || queryLower.includes("electromagnetic")) {
        aiText = "### Lenz's Law Statement\nAccording to **Lenz's Law**, the polarity of the induced electromotive force (emf) is such that it produces a current whose magnetic field opposes the change in **magnetic flux** that produces it. [1]\n\n$$ℰ = -(dΦ_B / dt)$$\n\n### Conservation of Energy Breakdown:\n1. When the North pole of a bar magnet moves towards a closed coil, the induced current flows in an anticlockwise direction, making that face a **North pole** to repel the approaching magnet. [2]\n2. Mechanical work must be done against this repulsive force to move the magnet.\n3. This mechanical work is converted into electrical energy (induced current) and subsequently into thermal energy ($I²Rt$).\n4. If the induced polarity attracted the magnet instead, the magnet would accelerate without any external work, creating energy from nothing and violating the **First Law of Thermodynamics**. Hence, Lenz's law is a direct consequence of the **Conservation of Energy**. [3]\n\n💡 Board Exam Tip: In CBSE 3-Mark questions, always draw the magnetic dipole direction and state that work done against repulsive magnetic force equals electrical energy.";
        citations = [
          { id: 1, sourceId: "phy-src-1", page: "210" },
          { id: 2, sourceId: "phy-src-2", page: "211" },
          { id: 3, sourceId: "phy-src-3", page: "212" }
        ];
      }
      // Case 2: Aldol condensation
      else if (queryLower.includes("aldol")) {
        aiText = "### Aldol Condensation Reaction\nAldehydes and ketones having **at least one α-hydrogen** undergo a reaction in the presence of dilute alkali (dilute NaOH) to form β-hydroxy aldehydes (aldol) or β-hydroxy ketones (ketol). [1]\n\n$$2 CH₃CHO ──[dil. NaOH]──> CH₃-CH(OH)-CH₂-CHO ──[Δ, -H₂O]──> CH₃-CH=CH-CHO$$\n*(Ethanal → 3-Hydroxybutanal (Aldol) → **But-2-enal**)*\n\n### Step-by-Step Mechanism:\n1. **Enolate Ion Formation**: The base (OH⁻) removes an acidic α-hydrogen from acetaldehyde to form a resonance-stabilized **enolate ion** (:CH₂CHO). [2]\n2. **Nucleophilic Attack**: The enolate ion attacks the electrophilic carbonyl carbon of a second acetaldehyde molecule.\n3. **Protonation**: The alkoxide ion captures a proton from water to form 3-hydroxybutanal (Aldol).\n4. **Dehydration on Heating**: On heating with acid or base, it undergoes elimination of water to yield an α,β-unsaturated aldehyde (**But-2-enal**). [3]\n\n💡 Board Exam Tip: In CBSE exams, always state the reagent condition 'dilute NaOH' and the presence of at least one α-hydrogen.";
        citations = [
          { id: 1, sourceId: "chem-src-1", page: "365" },
          { id: 2, sourceId: "chem-src-2", page: "366" },
          { id: 3, sourceId: "chem-src-3", page: "367" }
        ];
      }
      // Case 3: Integration by parts
      else if (queryLower.includes("parts") || queryLower.includes("ilate")) {
        aiText = "### Integration by Parts & ILATE Rule\nThe integral of the product of two differentiable functions $u(x)$ and $v(x)$ is evaluated using **Integration by Parts**: [1]\n\n$$∫ u · v \\, dx = u · ∫ v \\, dx - ∫ [ (du/dx) · ∫ v \\, dx ] \\, dx$$\n\n### Step-by-Step for $∫ x · \\sin(x) \\, dx$:\n1. Choose $u = x$ (Algebraic) and $v = \\sin(x)$ (Trigonometric) according to the **ILATE rule**.\n2. Differentiating $u$: $u' = 1$, and integrating $v$: $∫ \\sin(x) \\, dx = -\\cos(x)$.\n3. Applying formula: [2]\n$$∫ x · \\sin(x) \\, dx = -x · \\cos(x) + ∫ \\cos(x) \\, dx = -x · \\cos(x) + \\sin(x) + C$$\n\n💡 Board Exam Tip: In CBSE 4-Mark Calculus questions, always specify the ILATE priority order and never forget the integration constant $+ C$!";
        citations = [
          { id: 1, sourceId: "math-src-1", page: "330" },
          { id: 2, sourceId: "math-src-2", page: "331" }
        ];
      } else if (matches.length > 0) {
        aiText = `### Grounded NCERT Explanation\nBased on your course materials in **${currentCourse.textbook}**:\n\n${matches[0].summary || matches[0].text} [1]\n\n### Key Board Exam Points:\n1. **Core Law**: Matches direct syllabus requirements for Class 10-12.\n2. **Application**: Essential for conceptual 3-Mark and 5-Mark board questions. [2]\n\n💡 Board Exam Tip: Always underline standard NCERT terminology for full step marks in board evaluation.`;
      } else {
        aiText = `### Concept Summary: ${currentCourse.title}\nBased on indexed material in **${currentCourse.textbook}**, this topic is grounded in your board syllabus. You can review formulas or practice board questions using the Question Bank and Quiz tabs.\n\n💡 Board Exam Tip: Review NCERT Exemplar numericals for complete step-wise marks distribution.`;
      }

      const aiMsg = {
        id: `m-ai-${Date.now()}`,
        sender: "assistant",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        grounded: true,
        model: "qwen2.5:3b (NCERT Grounded)",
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
      setThinkingStage(0);

      if (citations.length > 0) {
        setActiveCitationId(citations[0].sourceId);
      }
    }, 1400);
  };

  return (
    <div className="h-screen w-screen flex overflow-hidden relative bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 font-sans select-none">
      {/* 1. Toggleable Left Navigation Drawer */}
      <SideNav
        isOpen={isNavOpen}
        onClose={() => setIsNavOpen(false)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAddSubject={() => setIsAddSubjectOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        userProfile={USER_PROFILE}
      />

      {/* 2. Main Workspace Frame */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top Header Control Bar (Subject & Chapter switcher + Formula dropdown) */}
        <TopHeader
          currentCourse={currentCourse}
          courses={courses}
          onSelectCourse={(c) => {
            setCurrentCourseId(c.id);
            setSelectedChapter("all");
          }}
          selectedChapter={selectedChapter}
          onSelectChapter={setSelectedChapter}
          onExplainFormula={handleExplainFormula}
          activeTab={activeTab}
          isNavOpen={isNavOpen}
          onToggleNav={() => setIsNavOpen((prev) => !prev)}
        />

        {/* 3. Main Dynamic Content Stage */}
        <main className="flex-1 flex mt-[var(--header-height)] h-[calc(100vh-var(--header-height))] overflow-hidden relative">
          {/* TAB 1: Material Bank (Primary Landing Page) */}
          {activeTab === "library" && (
            <LibraryPage
              courses={courses}
              onSelectCourse={(c) => setCurrentCourseId(c.id)}
              onSelectChapterAndNavigate={handleSelectChapterAndNavigate}
              onNavigateToCourse={() => setActiveTab("active-course")}
            />
          )}

          {/* TAB 2: Study Room (Full Width Chat Interface with Hover Citations on the Left) */}
          {activeTab === "active-course" && (
            <div className="flex-1 flex h-full overflow-hidden relative">
              <ChatCanvas
                course={currentCourse}
                sources={currentCourse?.sources}
                onSendMessage={handleSendMessage}
                isLoading={isLoadingAi}
                thinkingStage={thinkingStage}
                onExplainFormula={handleExplainFormula}
                onOpenQuiz={() => setActiveTab("quiz")}
                selectedChapter={selectedChapter}
                onSelectChapter={setSelectedChapter}
              />
            </div>
          )}

          {/* TAB 3: Dedicated Quiz Page */}
          {activeTab === "quiz" && (
            <QuizPage
              courses={courses}
              currentCourse={currentCourse}
              onNavigateToCourse={() => setActiveTab("active-course")}
            />
          )}

          {/* TAB 4: Dedicated Question Bank Page */}
          {activeTab === "question-bank" && (
            <QuestionBankPage
              courses={courses}
              currentCourse={currentCourse}
              onNavigateToCourse={() => setActiveTab("active-course")}
              onAskQuestionInChat={handleAskQuestionInChat}
            />
          )}

          {/* TAB 5: Offline Revision Archive */}
          {activeTab === "archive" && (
            <ArchivePage
              onNavigateToCourse={() => setActiveTab("active-course")}
            />
          )}
        </main>
      </div>

      {/* Add Subject Modal */}
      <AddSubjectModal
        isOpen={isAddSubjectOpen}
        onClose={() => setIsAddSubjectOpen(false)}
        onAddCourse={(c) => {
          handleAddCourse(c);
          setActiveTab("active-course");
        }}
      />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      {/* Support Modal */}
      <SupportModal
        isOpen={isSupportOpen}
        onClose={() => setIsSupportOpen(false)}
      />
    </div>
  );
}
