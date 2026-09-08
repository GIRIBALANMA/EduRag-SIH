# Graph Report - EduRag-SIH  (2026-09-08)

## Corpus Check
- 47 files · ~42,310 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 241 nodes · 315 edges · 20 communities (17 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.7)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5be0ec5e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- App.jsx
- ragRetriever.js
- package.json
- devDependencies
- RagQueryTester.jsx
- KnowledgeExtractorPage.jsx
- seedDataset.js
- start.sh
- EduRAG Frontend — AI Educational Study Assistant
- 1. Graphify Mandatory Graph-First Policy
- Graphify Mandatory Graph-First Investigation Rule
- workflows/graphify.md
- 🌟 The 6 Core Technical & Pedagogical Novelties
- EduRAG — Frontend Visual & UX Design Specification (`design.md`)
- UI.md
- REDESIGN PROCESS

## God Nodes (most connected - your core abstractions)
1. `queryVectorStore()` - 11 edges
2. `parseQuery()` - 10 edges
3. `EduRAG — Frontend Visual & UX Design Specification (`design.md`)` - 9 edges
4. `REDESIGN PROCESS` - 8 edges
5. `4. Detailed Component & Feature Flows` - 8 edges
6. `🌟 The 6 Core Technical & Pedagogical Novelties` - 7 edges
7. `normalizeBigO()` - 6 edges
8. `scoreChunk()` - 6 edges
9. `EduRAG Frontend — AI Educational Study Assistant` - 6 edges
10. `BEFORE MODIFYING CODE` - 6 edges

## Surprising Connections (you probably didn't know these)
- `RagQueryTester()` --indirect_call--> `queryVectorStore()`  [INFERRED]
  src/components/Chat/RagQueryTester.jsx → src/data/ragRetriever.js
- `App()` --calls--> `queryVectorStore()`  [EXTRACTED]
  src/App.jsx → src/data/ragRetriever.js
- `scoreChunk()` --indirect_call--> `cachedStem()`  [INFERRED]
  src/services/rag/retrievalScorer.js → src/services/rag/queryParser.js
- `App()` --calls--> `useCourseState()`  [EXTRACTED]
  src/App.jsx → src/hooks/useCourseState.js
- `RagQueryTester()` --calls--> `runGoldenSuite()`  [EXTRACTED]
  src/components/Chat/RagQueryTester.jsx → src/data/goldenTestSuite.js

## Import Cycles
- None detected.

## Communities (20 total, 3 thin omitted)

### Community 0 - "App.jsx"
Cohesion: 0.08
Nodes (19): App(), ChatCanvas(), ArchivePage(), LibraryPage(), SideNav(), SupportModal(), TopHeader(), QuestionBankPage() (+11 more)

### Community 1 - "ragRetriever.js"
Cohesion: 0.15
Nodes (27): DYNAMIC_EXTRACTED_STORE, LOCAL_VOCABULARY, queryVectorStore(), registerExtractedChunks(), BIGO_REGEX, cachedStem(), CS_PRESERVE, levenshtein() (+19 more)

### Community 2 - "package.json"
Cohesion: 0.11
Nodes (17): katex, lucide-react, dependencies, katex, lucide-react, react, react-dom, name (+9 more)

### Community 3 - "devDependencies"
Cohesion: 0.13
Nodes (15): autoprefixer, devDependencies, autoprefixer, postcss, tailwindcss, @types/react, @types/react-dom, vite (+7 more)

### Community 4 - "RagQueryTester.jsx"
Cohesion: 0.70
Nodes (3): RagQueryTester(), GOLDEN_CASES, runGoldenSuite()

### Community 5 - "KnowledgeExtractorPage.jsx"
Cohesion: 0.24
Nodes (5): ExtractedRecordsTable(), ExtractionLogConsole(), ExtractorHeader(), ModelSelectorStep(), PdfPageViewer()

### Community 6 - "seedDataset.js"
Cohesion: 0.23
Nodes (6): SEED_CHUNKS, SEED_MESSAGES, SEED_SOURCES, extractorApiPlugin(), pdfRendererPlugin(), ragGeneratePlugin()

### Community 10 - "EduRAG Frontend — AI Educational Study Assistant"
Cohesion: 0.18
Nodes (10): 1. Install Dependencies, 2. Start Development Server, 3. Build for Production, 4. Preview Production Build, EduRAG Frontend — AI Educational Study Assistant, 🚀 Overview, 📁 Project Structure, ⚡ Quick Start (+2 more)

### Community 11 - "1. Graphify Mandatory Graph-First Policy"
Cohesion: 0.50
Nodes (3): 1. Graphify Mandatory Graph-First Policy, Mandatory Rules (Zero Exceptions):, Workspace Project Rules

### Community 14 - "🌟 The 6 Core Technical & Pedagogical Novelties"
Cohesion: 0.17
Nodes (11): 1. ⚡ 100% Client-Side In-Browser RAG Pipeline (`Zero Server Cost`), 🎯 1-Sentence Pitch for Judges:, 2. 🛡️ Verification Gate & Zero-Hallucination Guardrails, 3. 📶 Offline-First Architecture & NCERT Revision Vaults, 4. 🔬 Multimodal OCR Knowledge Extractor with Live SSE Streaming, 5. 📐 Clean Readable Unicode Text Math Notation Engine, 6. 💬 Frictionless In-Stream Chat Native Learning Hub, 📊 Competitive Matrix: Why EduRAG Wins (+3 more)

### Community 15 - "EduRAG — Frontend Visual & UX Design Specification (`design.md`)"
Cohesion: 0.07
Nodes (26): 1. Design Philosophy & Emotional Persona, 2.1 Color Palette (WCAG AA Compliant), 2.2 Typography Scale, 2.3 Geometry & Elevation, 2. Visual Foundation & Design Tokens, 3. Global Screen Layout & Architecture, 4.1 Persistent Navigation Rail (`SideNav.jsx`), 4.2 Top Header Control Bar (`TopHeader.jsx`) (+18 more)

### Community 17 - "UI.md"
Cohesion: 0.06
Nodes (32): 10. BUTTONS & ACTIONS, 11. FORMS, 12. INFORMATION DENSITY, 13. INTERACTION DESIGN, 14. ACCESSIBILITY, 15. RESPONSIVE DESIGN, 1. COGNITIVE LOAD FIRST, 2. STRONG MINIMALISM (+24 more)

### Community 19 - "REDESIGN PROCESS"
Cohesion: 0.25
Nodes (8): REDESIGN PROCESS, STEP 1 — AUDIT, STEP 2 — SIMPLIFY, STEP 3 — ESTABLISH HIERARCHY, STEP 4 — CREATE A CONSISTENT DESIGN SYSTEM, STEP 5 — REDESIGN SCREENS, STEP 6 — RESPONSIVE PASS, STEP 7 — COGNITIVE LOAD REVIEW

## Knowledge Gaps
- **101 isolated node(s):** `name`, `version`, `private`, `type`, `dev` (+96 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `SEED_CHUNKS` connect `seedDataset.js` to `App.jsx`, `ragRetriever.js`?**
  _High betweenness centrality (0.015) - this node is a cross-community bridge._
- **Why does `queryVectorStore()` connect `ragRetriever.js` to `App.jsx`, `RagQueryTester.jsx`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `devDependencies` to `package.json`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _101 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08461538461538462 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._