# Graph Report - /media/gb/projects/EduRag-SIH  (2026-09-03)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 121 nodes · 194 edges · 10 communities (9 shown, 1 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 3 edges (avg confidence: 0.7)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e210b78f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- App.jsx
- queryParser.js
- package.json
- devDependencies
- ragRetriever.js
- KnowledgeExtractorPage.jsx
- vite.config.js
- start.sh

## God Nodes (most connected - your core abstractions)
1. `queryVectorStore()` - 11 edges
2. `parseQuery()` - 10 edges
3. `normalizeBigO()` - 6 edges
4. `scoreChunk()` - 6 edges
5. `App()` - 5 edges
6. `cachedStem()` - 5 edges
7. `splitIntoSentences()` - 5 edges
8. `extractAnswerSpan()` - 5 edges
9. `verifyAnswer()` - 5 edges
10. `scripts` - 4 edges

## Surprising Connections (you probably didn't know these)
- `ChatCanvas()` --references--> `react`  [EXTRACTED]
  src/components/Chat/ChatCanvas.jsx → package.json
- `App()` --calls--> `queryVectorStore()`  [EXTRACTED]
  src/App.jsx → src/data/ragRetriever.js
- `RagQueryTester()` --indirect_call--> `queryVectorStore()`  [INFERRED]
  src/components/Chat/RagQueryTester.jsx → src/data/ragRetriever.js
- `queryVectorStore()` --calls--> `parseQuery()`  [EXTRACTED]
  src/data/ragRetriever.js → src/services/rag/queryParser.js
- `queryVectorStore()` --calls--> `extractAnswerSpan()`  [EXTRACTED]
  src/data/ragRetriever.js → src/services/rag/retrievalScorer.js

## Import Cycles
- None detected.

## Communities (10 total, 1 thin omitted)

### Community 0 - "App.jsx"
Cohesion: 0.12
Nodes (14): App(), ArchivePage(), LibraryPage(), SideNav(), SupportModal(), TopHeader(), SettingsModal(), CONFIDENCE_CONFIG (+6 more)

### Community 1 - "queryParser.js"
Cohesion: 0.18
Nodes (21): BIGO_REGEX, cachedStem(), CS_PRESERVE, levenshtein(), normalizeBigO(), parseQuery(), spellCorrect(), stem() (+13 more)

### Community 2 - "package.json"
Cohesion: 0.11
Nodes (16): lucide-react, dependencies, lucide-react, react, react-dom, name, private, scripts (+8 more)

### Community 3 - "devDependencies"
Cohesion: 0.13
Nodes (15): autoprefixer, devDependencies, autoprefixer, postcss, tailwindcss, @types/react, @types/react-dom, vite (+7 more)

### Community 4 - "ragRetriever.js"
Cohesion: 0.27
Nodes (10): CONF_CLASS, RagQueryTester(), GOLDEN_CASES, runGoldenSuite(), DYNAMIC_EXTRACTED_STORE, LOCAL_VOCABULARY, queryVectorStore(), registerExtractedChunks() (+2 more)

### Community 5 - "KnowledgeExtractorPage.jsx"
Cohesion: 0.24
Nodes (6): ExtractedRecordsTable(), ExtractionLogConsole(), ExtractorHeader(), ModelSelectorStep(), PdfPageViewer(), KnowledgeExtractorPage()

### Community 6 - "vite.config.js"
Cohesion: 0.36
Nodes (3): extractorApiPlugin(), pdfRendererPlugin(), ragGeneratePlugin()

## Knowledge Gaps
- **24 isolated node(s):** `name`, `version`, `private`, `type`, `dev` (+19 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ChatCanvas()` connect `package.json` to `App.jsx`?**
  _High betweenness centrality (0.334) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _24 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `App.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11965811965811966 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._