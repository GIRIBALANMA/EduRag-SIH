# Graph Report - EduRag-SIH  (2026-12-03)

## Corpus Check
- 111 files · ~93,028 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 456 nodes · 646 edges · 37 communities (28 shown, 9 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.7)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a501c72a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- mockData.js
- ragRetriever.js
- devDependencies
- GuidedIntake.jsx
- FloatingFilterModal.jsx
- KnowledgeExtractorPage.jsx
- seedDataset.js
- start.sh
- EduRAG Frontend — AI Educational Study Assistant
- Workspace Project Rules
- Graphify Mandatory Graph-First Investigation Rule
- workflows/graphify.md
- 🌟 The 6 Core Technical & Pedagogical Novelties
- EduRAG — Frontend Visual & UX Design Specification (`design.md`)
- UI.md
- EduRAG — Quiz Page: Frontend Flow & UX
- App.jsx
- ExtractorApp.jsx
- 2. The Two Directions of the Bidirectional Bridge
- QuizRunner.jsx
- kbstart.sh
- EduRAG — Archive Page: Frontend Flow & UX
- EduRAG — Question Bank: Frontend Implementation Plan
- QuizPage.jsx
- QuestionBank/index.js
- FacetRail.jsx
- ResponseBubble/index.js
- QuestionBankPage.jsx
- ResultsList.jsx
- QuestionFilters.jsx
- ActiveFiltersBar.jsx
- EmptyResultsState.jsx
- QuestionDetailDrawer.jsx

## God Nodes (most connected - your core abstractions)
1. `EduRAG — Question Bank: Frontend Implementation Plan` - 13 edges
2. `queryVectorStore()` - 11 edges
3. `EduRAG — Archive Page: Frontend Flow & UX` - 11 edges
4. `parseQuery()` - 10 edges
5. `EduRAG — Quiz Page: Frontend Flow & UX` - 10 edges
6. `EduRAG — Frontend Visual & UX Design Specification (`design.md`)` - 9 edges
7. `REDESIGN PROCESS` - 8 edges
8. `4. Detailed Component & Feature Flows` - 8 edges
9. `cleanMathText()` - 7 edges
10. `🌟 The 6 Core Technical & Pedagogical Novelties` - 7 edges

## Surprising Connections (you probably didn't know these)
- `App()` --calls--> `queryVectorStore()`  [EXTRACTED]
  src/App.jsx → src/data/ragRetriever.js
- `RagQueryTester()` --indirect_call--> `queryVectorStore()`  [INFERRED]
  src/components/Chat/RagQueryTester.jsx → src/data/ragRetriever.js
- `scoreChunk()` --indirect_call--> `cachedStem()`  [INFERRED]
  src/services/rag/retrievalScorer.js → src/services/rag/queryParser.js
- `PaperRoute()` --references--> `PAPERS_DATA`  [EXTRACTED]
  src/App.jsx → src/data/questionBankDataset.js
- `App()` --calls--> `useCourseState()`  [EXTRACTED]
  src/App.jsx → src/hooks/useCourseState.js

## Import Cycles
- None detected.

## Communities (37 total, 9 thin omitted)

### Community 0 - "mockData.js"
Cohesion: 0.08
Nodes (17): ChatCanvas(), ChatComposer(), DEFAULT_NAV_ITEMS, PromptSuggestions(), StudyFilterModal(), SUBJECTS_BY_YEAR, YEARS_OF_STUDY, DEFAULT_THINKING_STAGES (+9 more)

### Community 1 - "ragRetriever.js"
Cohesion: 0.13
Nodes (30): RagQueryTester(), GOLDEN_CASES, runGoldenSuite(), DYNAMIC_EXTRACTED_STORE, LOCAL_VOCABULARY, queryVectorStore(), registerExtractedChunks(), BIGO_REGEX (+22 more)

### Community 2 - "devDependencies"
Cohesion: 0.06
Nodes (35): autoprefixer, katex, lucide-react, dependencies, katex, lucide-react, react, react-dom (+27 more)

### Community 3 - "GuidedIntake.jsx"
Cohesion: 0.40
Nodes (4): EXAM_TYPES, GuidedIntake(), SUBJECTS, YEARS

### Community 4 - "FloatingFilterModal.jsx"
Cohesion: 0.29
Nodes (6): DIFFICULTIES, EXAM_TYPES, FloatingFilterModal(), QUESTION_TYPES, SUBJECTS, YEARS

### Community 5 - "KnowledgeExtractorPage.jsx"
Cohesion: 0.24
Nodes (5): ExtractedRecordsTable(), ExtractionLogConsole(), ExtractorHeader(), ModelSelectorStep(), PdfPageViewer()

### Community 6 - "seedDataset.js"
Cohesion: 0.23
Nodes (6): SEED_CHUNKS, SEED_MESSAGES, SEED_SOURCES, extractorApiPlugin(), pdfRendererPlugin(), ragGeneratePlugin()

### Community 10 - "EduRAG Frontend — AI Educational Study Assistant"
Cohesion: 0.18
Nodes (10): 1. Install Dependencies, 2. Start Development Server, 3. Build for Production, 4. Preview Production Build, EduRAG Frontend — AI Educational Study Assistant, 🚀 Overview, 📁 Project Structure, ⚡ Quick Start (+2 more)

### Community 11 - "Workspace Project Rules"
Cohesion: 0.40
Nodes (4): 1. Graphify Mandatory Graph-First Policy, 2. Mandatory Athena MCP Policy for Browser Actions, Mandatory Rules (Zero Exceptions):, Workspace Project Rules

### Community 14 - "🌟 The 6 Core Technical & Pedagogical Novelties"
Cohesion: 0.17
Nodes (11): 1. ⚡ 100% Client-Side In-Browser RAG Pipeline (`Zero Server Cost`), 🎯 1-Sentence Pitch for Judges:, 2. 🛡️ Verification Gate & Zero-Hallucination Guardrails, 3. 📶 Offline-First Architecture & NCERT Revision Vaults, 4. 🔬 Multimodal OCR Knowledge Extractor with Live SSE Streaming, 5. 📐 Clean Readable Unicode Text Math Notation Engine, 6. 💬 Frictionless In-Stream Chat Native Learning Hub, 📊 Competitive Matrix: Why EduRAG Wins (+3 more)

### Community 15 - "EduRAG — Frontend Visual & UX Design Specification (`design.md`)"
Cohesion: 0.07
Nodes (26): 1. Design Philosophy & Emotional Persona, 2.1 Color Palette (WCAG AA Compliant), 2.2 Typography Scale, 2.3 Geometry & Elevation, 2. Visual Foundation & Design Tokens, 3. Global Screen Layout & Architecture, 4.1 Persistent Navigation Rail (`SideNav.jsx`), 4.2 Top Header Control Bar (`TopHeader.jsx`) (+18 more)

### Community 17 - "UI.md"
Cohesion: 0.05
Nodes (40): 10. BUTTONS & ACTIONS, 11. FORMS, 12. INFORMATION DENSITY, 13. INTERACTION DESIGN, 14. ACCESSIBILITY, 15. RESPONSIVE DESIGN, 1. COGNITIVE LOAD FIRST, 2. STRONG MINIMALISM (+32 more)

### Community 19 - "EduRAG — Quiz Page: Frontend Flow & UX"
Cohesion: 0.18
Nodes (10): 1. Screen inventory, 2. Screen 1 — Quiz Setup, 3. Screen 2 — Quiz Runner, 4. Screen 3 — Review Screen (pre-submit), 5. Screen 4 — Results Summary, 6. Screen 5 — Answer Review, 7. Screen 6 — History, 8. Screen/state transitions (+2 more)

### Community 20 - "App.jsx"
Cohesion: 0.10
Nodes (19): App(), PaperRoute(), ArchivePage(), LibraryPage(), SideNav(), SupportModal(), PaperViewPage(), SUBJECT_THEME (+11 more)

### Community 21 - "ExtractorApp.jsx"
Cohesion: 0.18
Nodes (10): EngineSelectorStep(), ExecutionResultsStep(), ExtractorApp(), PipelineReviewStep(), TextbookRangeStep(), WorkstationHeader(), AVAILABLE_MODELS, INITIAL_EXTRACTED_RECORDS (+2 more)

### Community 22 - "2. The Two Directions of the Bidirectional Bridge"
Cohesion: 0.25
Nodes (7): 1. Absolute Athena MCP Mandate (Zero Custom Script Bypasses), 2. The Two Directions of the Bidirectional Bridge, 3. Strict Loop Prevention & Anti-Inspection Bloat (Zero Redundant Inspections), Forward Direction: High-Speed Web Walkthrough & Structural Lens, Global Browser Action Policy: Mandatory Athena MCP Enforcement & Bidirectional Bridge, Reverse Direction: Direct Code Grounding (Zero Exploratory Reads), Verification Direction: Grounded State Check

### Community 23 - "QuizRunner.jsx"
Cohesion: 0.21
Nodes (8): QuizDotNavigator(), QuizRunner(), ExitConfirmModal(), HintDrawer(), OptionSelector(), QuestionCard(), RunnerControls(), RunnerHeader()

### Community 25 - "EduRAG — Archive Page: Frontend Flow & UX"
Cohesion: 0.17
Nodes (11): 10. Open UX questions for a later pass, 1. Where this sits, 2. Screen inventory, 3. Screen 1 — Archive List, 4. Screen 2 — Empty State, 5. Screen 3 — Item Detail, 6. Screen 4 — Bulk Selection Mode, 7. Screen 5 — Delete Confirmation (+3 more)

### Community 26 - "EduRAG — Question Bank: Frontend Implementation Plan"
Cohesion: 0.14
Nodes (13): 0. Design decision (why this won't look like hell), 10. Performance checklist, 11. Build order (suggested), 1. Component tree, 2. State shape (owned by `QuestionBankPage`), 3. Screen states (single page, state-driven, not separate routes), 4. Event-driven filter logic, 5. `SmartEntryPanel` — zero-config entry (+5 more)

### Community 27 - "QuizPage.jsx"
Cohesion: 0.14
Nodes (17): QuizAnswerReview(), QuizHistory(), QuizHistoryPage(), QuizPage(), QuizResults(), QuizReview(), DIFFICULTIES, QuizSetup() (+9 more)

### Community 29 - "FacetRail.jsx"
Cohesion: 0.25
Nodes (6): FacetGroup(), DIFFICULTIES, EXAM_TYPES, QUESTION_TYPES, SUBJECTS, YEARS

### Community 30 - "ResponseBubble/index.js"
Cohesion: 0.31
Nodes (8): CitationWhiteBoxArea(), defaultKnownKeywords, InlineTokenRenderer(), renderInlineTokens(), cleanMathText(), MessageContentRenderer(), ResponseActionButtons(), ResponseBubble()

### Community 31 - "QuestionBankPage.jsx"
Cohesion: 0.42
Nodes (7): computeFacetCounts(), filterItems(), generateRelaxationSuggestions(), matchesFilters(), sortItems(), QuestionBankPage(), ResultsHeader()

### Community 32 - "ResultsList.jsx"
Cohesion: 0.50
Nodes (3): ResultCard(), SUBJECT_THEME, ResultsList()

## Knowledge Gaps
- **174 isolated node(s):** `kbstart.sh script`, `name`, `version`, `private`, `type` (+169 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `queryVectorStore()` connect `ragRetriever.js` to `App.jsx`?**
  _High betweenness centrality (0.017) - this node is a cross-community bridge._
- **Why does `SEED_CHUNKS` connect `seedDataset.js` to `mockData.js`, `ragRetriever.js`?**
  _High betweenness centrality (0.010) - this node is a cross-community bridge._
- **What connects `kbstart.sh script`, `name`, `version` to the rest of the system?**
  _174 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `mockData.js` be split into smaller, more focused modules?**
  _Cohesion score 0.07807807807807808 - nodes in this community are weakly interconnected._
- **Should `ragRetriever.js` be split into smaller, more focused modules?**
  _Cohesion score 0.13174603174603175 - nodes in this community are weakly interconnected._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.05555555555555555 - nodes in this community are weakly interconnected._
- **Should `EduRAG — Frontend Visual & UX Design Specification (`design.md`)` be split into smaller, more focused modules?**
  _Cohesion score 0.07407407407407407 - nodes in this community are weakly interconnected._