# EduRAG Frontend — AI Educational Study Assistant

> **Smart India Hackathon (SIH)** • Modern, zero-hallucination, curriculum-grounded educational study assistant and academic workspace built with React, Vite, and Tailwind CSS.

---

## 🚀 Overview

This repository houses the complete standalone **EduRAG Frontend Application**. It includes:
- **Interactive Chat Workspace:** Real-time conversational interface with grounded citation cards, confidence indicators, and verified textbook excerpts.
- **Client-Side Retrieval Engine (`src/services/rag/`):** In-browser query parser (handling Big-O normalizations, stem caching, spell correction, intent classification), candidate scorer (BM25-style term weighing), and verification gates.
- **Knowledge Base Extractor UI (`src/components/Library/`):** Interactive textbook ingestion dashboard with auto-detection triggers, model selector, SSE progress console, and extracted records table.
- **Scholarly Signal Design System:** Meticulously tailored aesthetic with dual Dark/Light mode, custom editorial typography (`Fraunces`, `Inter`, `JetBrains Mono`), and tactile surface tokens.
- **RAG Regression Test Suite:** Integrated `RagQueryTester` running benchmark golden test queries directly in the UI.

---

## 🛠️ Tech Stack

- **Framework:** [React 18](https://react.dev/)
- **Build Tool:** [Vite 5](https://vitejs.dev/)
- **Styling:** [Tailwind CSS 3](https://tailwindcss.com/) + [PostCSS](https://postcss.org/) + [Autoprefixer](https://github.com/postcss/autoprefixer)
- **Icons:** [Lucide React](https://lucide.dev/) & Google Material Symbols Outlined
- **Typography:** Fraunces, Inter, and JetBrains Mono

---

## 📁 Project Structure

```
EduRag-SIH/
├── index.html                  # HTML entry point with fonts and root container
├── package.json                # Project dependencies and npm scripts
├── postcss.config.js           # PostCSS setup for Tailwind CSS
├── tailwind.config.js          # Custom theme tokens, colors, and layout metrics
├── vite.config.js              # Vite configuration with frontend dev plugins
├── vite/
│   └── plugins/
│       ├── extractorApiPlugin.js   # Dev mock & simulation API for Knowledge Extractor
│       ├── pdfRendererPlugin.js    # Clean SVG page preview renderer
│       └── ragGeneratePlugin.js    # Local Ollama proxy / grounded fallback generator
└── src/
    ├── main.jsx                # React app bootstrapping
    ├── App.jsx                 # Top-level state and active view coordination
    ├── index.css               # Global styling, dot-grid pattern, theme variables
    ├── components/
    │   ├── Chat/               # ChatCanvas.jsx, RagQueryTester.jsx
    │   ├── Library/            # LibraryPage.jsx, ArchivePage.jsx, KnowledgeExtractorPage.jsx
    │   │   └── Extractor/      # ExtractorHeader, ExtractedRecordsTable, LogConsole, etc.
    │   ├── Navigation/         # SideNav.jsx, TopHeader.jsx, SupportModal.jsx
    │   ├── Settings/           # SettingsModal.jsx
    │   ├── Sources/            # SourceRail.jsx
    │   └── Subject/            # AddSubjectModal.jsx
    ├── data/
    │   ├── mockData.js         # Initial course catalog & Tamil Nadu State Board metadata
    │   ├── ragRetriever.js     # In-memory vector store & query pipeline
    │   └── goldenTestSuite.js  # Benchmark test cases for RAG accuracy verification
    ├── hooks/
    │   └── useCourseState.js   # Course selection, message history & source state
    ├── services/
    │   └── rag/
    │       ├── queryParser.js      # Big-O normalizer, spell checker, stemmer, tokenizer
    │       ├── retrievalScorer.js  # BM25-style scoring & answer span extractor
    │       └── verificationGate.js # Extractive verification & confidence derivation
    └── utils/
        └── textFormatter.js    # Markdown beautifier & LaTeX cleanup
```

---

## ⚡ Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
The application will launch at **`http://localhost:3000`** (or your local network IP).

### 3. Build for Production
```bash
npm run build
```
The optimized production bundle will be output to `dist/`.

### 4. Preview Production Build
```bash
npm run preview
```

---

## 💡 Standalone Development Features

- **No Python / Heavy ML Required:** The frontend operates completely standalone. You do not need Python, PyMuPDF, or vector databases installed to work on the UI.
- **Ollama Integration (Optional):** If a local Ollama instance is running at `http://127.0.0.1:11434`, the dev server automatically proxies generative synthesis requests. If Ollama is not detected, the application smoothly uses grounded client-side synthesis.
- **Knowledge Extractor Simulation:** The Knowledge Extractor page features simulated real-time SSE streaming logs and mock record extraction, allowing frontend developers to style and iterate on complex ingestion UI flows.
