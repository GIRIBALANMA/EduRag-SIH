# Graph Report - EduRag-SIH  (2026-09-03)

## Corpus Check
- 39 files · ~20,565 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 145 nodes · 221 edges · 14 communities (11 shown, 3 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.7)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f9e51ac2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- App.jsx
- ragRetriever.js
- package.json
- devDependencies
- queryVectorStore
- KnowledgeExtractorPage.jsx
- mockData.js
- start.sh
- EduRAG Frontend — AI Educational Study Assistant
- 1. Graphify Mandatory Graph-First Policy
- Graphify Mandatory Graph-First Investigation Rule
- workflows/graphify.md

## God Nodes (most connected - your core abstractions)
1. `queryVectorStore()` - 11 edges
2. `parseQuery()` - 10 edges
3. `normalizeBigO()` - 6 edges
4. `scoreChunk()` - 6 edges
5. `EduRAG Frontend — AI Educational Study Assistant` - 6 edges
6. `App()` - 5 edges
7. `cachedStem()` - 5 edges
8. `splitIntoSentences()` - 5 edges
9. `extractAnswerSpan()` - 5 edges
10. `verifyAnswer()` - 5 edges

## Surprising Connections (you probably didn't know these)
- `ChatCanvas()` --references--> `react`  [EXTRACTED]
  src/components/Chat/ChatCanvas.jsx → package.json
- `App()` --calls--> `queryVectorStore()`  [EXTRACTED]
  src/App.jsx → src/data/ragRetriever.js
- `RagQueryTester()` --indirect_call--> `queryVectorStore()`  [INFERRED]
  src/components/Chat/RagQueryTester.jsx → src/data/ragRetriever.js
- `queryVectorStore()` --calls--> `parseQuery()`  [EXTRACTED]
  src/data/ragRetriever.js → src/services/rag/queryParser.js
- `queryVectorStore()` --references--> `PHRASES`  [EXTRACTED]
  src/data/ragRetriever.js → src/services/rag/queryParser.js

## Import Cycles
- None detected.

## Communities (14 total, 3 thin omitted)

### Community 0 - "App.jsx"
Cohesion: 0.12
Nodes (13): App(), ChatCanvas(), ArchivePage(), LibraryPage(), SideNav(), SupportModal(), TopHeader(), SettingsModal() (+5 more)

### Community 1 - "ragRetriever.js"
Cohesion: 0.15
Nodes (26): DYNAMIC_EXTRACTED_STORE, LOCAL_VOCABULARY, registerExtractedChunks(), BIGO_REGEX, cachedStem(), CS_PRESERVE, levenshtein(), normalizeBigO() (+18 more)

### Community 2 - "package.json"
Cohesion: 0.12
Nodes (15): lucide-react, dependencies, lucide-react, react, react-dom, name, private, scripts (+7 more)

### Community 3 - "devDependencies"
Cohesion: 0.13
Nodes (15): autoprefixer, devDependencies, autoprefixer, postcss, tailwindcss, @types/react, @types/react-dom, vite (+7 more)

### Community 4 - "queryVectorStore"
Cohesion: 0.48
Nodes (5): CONF_CLASS, RagQueryTester(), GOLDEN_CASES, runGoldenSuite(), queryVectorStore()

### Community 5 - "KnowledgeExtractorPage.jsx"
Cohesion: 0.24
Nodes (6): ExtractedRecordsTable(), ExtractionLogConsole(), ExtractorHeader(), ModelSelectorStep(), PdfPageViewer(), KnowledgeExtractorPage()

### Community 6 - "mockData.js"
Cohesion: 0.19
Nodes (8): INITIAL_COURSES, USER_PROFILE, SEED_CHUNKS, SEED_MESSAGES, SEED_SOURCES, extractorApiPlugin(), pdfRendererPlugin(), ragGeneratePlugin()

### Community 10 - "EduRAG Frontend — AI Educational Study Assistant"
Cohesion: 0.18
Nodes (10): 1. Install Dependencies, 2. Start Development Server, 3. Build for Production, 4. Preview Production Build, EduRAG Frontend — AI Educational Study Assistant, 🚀 Overview, 📁 Project Structure, ⚡ Quick Start (+2 more)

### Community 11 - "1. Graphify Mandatory Graph-First Policy"
Cohesion: 0.50
Nodes (3): 1. Graphify Mandatory Graph-First Policy, Mandatory Rules (Zero Exceptions):, Workspace Project Rules

## Knowledge Gaps
- **35 isolated node(s):** `name`, `version`, `private`, `type`, `dev` (+30 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ChatCanvas()` connect `App.jsx` to `package.json`?**
  _High betweenness centrality (0.268) - this node is a cross-community bridge._
- **Why does `react` connect `package.json` to `App.jsx`?**
  _High betweenness centrality (0.265) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _35 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12333333333333334 - nodes in this community are weakly interconnected._
- **Should `ragRetriever.js` be split into smaller, more focused modules?**
  _Cohesion score 0.14942528735632185 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._