# EduRAG — Frontend Visual & UX Design Specification (`design.md`)

> **Product Vision:** An AI-powered educational study assistant tailored for Class 10–12th CBSE and State Board students. EduRAG delivers grounded, textbook-verified answers directly from NCERT books, complete with citation verification badges, interactive source inspection, past-year questions (PYQs), and high-yield revision tools.

---

## 1. Design Philosophy & Emotional Persona

| Principle | Meaning & Execution |
| :--- | :--- |
| **Trust First (Groundedness)** | Educational anxiety peaks around board exams. Every AI claim must visually prove its authenticity with high-visibility citation pills, similarity percentages, and textbook page references. |
| **Calm & Cognitive Restraint** | Students engage in multi-hour study marathons. The UI avoids neon visual fatigue; background surfaces remain neutral and clean, reserving vibrant colors exclusively for verification states and subject identity. |
| **High School Native** | Language, icons, and micro-tools are directly tuned to Class 10–12 needs: formulas ($\Sigma$), 10-year PYQs (📝), NCERT chapter tags, and board exam countdowns. |
| **Effortless Discovery** | Zero dead ends. Clicking any inline citation instantly opens and highlights the exact verbatim excerpt in the side rail. |

---

## 2. Visual Foundation & Design Tokens

### 2.1 Color Palette (WCAG AA Compliant)

All color tokens are calibrated to surpass the WCAG AA contrast threshold of **4.5:1** for normal text.

```css
/* Core Canvas & Ink */
--ink: #0F172A;              /* Primary text (Outfit / Plus Jakarta Sans) */
--ink-soft: #334155;         /* Secondary body text (10.35:1 contrast) */
--muted: #627288;            /* Meta info, dates, captions (4.50:1 on soft) */
--background: #F8FAFC;       /* Off-white study canvas */
--surface: #FFFFFF;          /* Pure white card and panel background */
--surface-soft: #F1F5F9;     /* Secondary button and badge fills */
--border: #E2E8F0;           /* Crisp container borders */
--border-subtle: #EDF2F7;    /* Subtle divider lines */

/* Status & Groundedness Verification */
--verified: #0C855D;         /* 100% Grounded in NCERT (4.62:1 on White) */
--verified-soft: #D1FAE5;    /* Soft emerald badge background */
--partial: #A36907;          /* Partial context / extrapolated (4.61:1 on White) */
--partial-soft: #FEF3C7;     /* Soft amber badge background */
--missing: #EB1515;          /* Ungrounded / not in course books (4.52:1 on White) */
--missing-soft: #FEE2E2;     /* Soft crimson badge background */
--accent: #4F46E5;           /* Primary interactive indigo (6.29:1 on White) */
--accent-soft: #EEF2FF;      /* Soft active navigation background */

/* Subject Identifiers (Class 10-12 Curriculum) */
--physics: #0270A9;          /* Deep Sky Blue (4.71:1 on soft) */
--physics-soft: #E0F2FE;
--chemistry: #047D58;        /* Forest Emerald (4.52:1 on soft) */
--chemistry-soft: #D1FAE5;
--maths: #7C3AED;            /* Electric Violet (5.70:1 on white) */
--maths-soft: #EDE9FE;
--biology: #CF1B42;          /* Crimson Rose (4.50:1 on soft) */
--biology-soft: #FFE4E6;
--cs: #A75C05;               /* Warm Academic Amber (4.52:1 on soft) */
--cs-soft: #FEF3C7;
```

#### Dark Mode Variations (`html.dark`)
- **Canvas & Surface:** `--background: #090D16`, `--surface: #0F172A`, `--surface-soft: #1E293B`
- **Dark Ink:** `--ink: #F8FAFC`, `--ink-soft: #CBD5E1`, `--muted: #94A3B8`
- **Dark Accent:** `--accent: #7174F2` (4.65:1 on dark surface)
- **Glassmorphism Panels:** `background: rgba(15, 23, 42, 0.85); backdrop-filter: blur(12px); border-color: rgba(51, 65, 85, 0.8)`

---

### 2.2 Typography Scale

| Token | Family | Weights | Usage |
| :--- | :--- | :--- | :--- |
| `font-heading` | **Outfit**, sans-serif | 600 (SemiBold), 700 (Bold), 800 (ExtraBold) | Page titles, modal headings, subject pills, brand monogram, metric numbers. |
| `font-sans` | **Plus Jakarta Sans**, Inter, sans-serif | 400 (Regular), 500 (Medium), 600 (SemiBold) | AI chat bubbles, textbook excerpts, form labels, general UI text. |
| `font-mono` | **JetBrains Mono**, monospace | 400 (Regular), 500 (Medium) | Mathematical formulas, equation derivations, code snippets, citation indices `[1]`. |

---

### 2.3 Geometry & Elevation

- **Corner Radius Scale:**
  - `sm: 8px` — Inner chips, tooltip badges, input tags.
  - `md: 12px` — Interactive buttons, small cards, dropdown menus.
  - `lg: 16px` — Main cards, chat bubbles, quick-tool docks (`soft` academic feel).
  - `xl: 20px` — Prominent modal dialogs and hero cards.
  - `2xl: 24px` — Top-level floating action panels.
- **Glassmorphism (`.glass-panel`):** Translucent frosted-glass backdrop with 1px hairline border for elevated modals and floating headers.
- **Glow & Elevation (`.glow-card`):** Soft lift transition (`transform: translateY(-2px)`) with indigo ambient drop-shadow (`box-shadow: 0 12px 24px -8px rgba(99, 102, 241, 0.18)`).

---

## 3. Global Screen Layout & Architecture

EduRAG uses a cohesive **3-zone responsive layout**:

```
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│ 1. Persistent Navigation Rail  │ 2. Top Header Control Bar                                 │
│    (88px Desktop /             ├─────────────────────────────────────────┬──────────────────┤
│     Slide Drawer on Mobile)    │ 3. Main Workspace Stage                 │ 4. Grounded      │
│                                │    (Chat Canvas / Library /             │    Source Rail   │
│  [ER] Monogram & Streak        │     OCR Extractor / Revision Bank)      │    (320px        │
│  [Study Room]                  │                                         │     Collapsible) │
│  [NCERT Books]                 │  - Grounded Chat Stream                 │  - Trust Badge   │
│  [OCR Extractor]               │  - KaTeX Mathematical Formulas          │  - Book / Page   │
│  [Revision Bank]               │  - Quick Prompt Chips                   │  - Exact Excerpt │
│  ──────────────                │  - Floating Input Bar                   │  - Similarity %  │
│  [Formulas] [PYQs]             │                                         │                  │
│  ──────────────                │                                         │                  │
│  [Theme] [Add Sub] [Settings]  │                                         │                  │
└────────────────────────────────┴─────────────────────────────────────────┴──────────────────┘
```

---

## 4. Detailed Component & Feature Flows

### 4.1 Persistent Navigation Rail (`SideNav.jsx`)

Located on the far left, this rail provides instant 1-click access to all core study environments.

- **Top Zone:**
  - **Brand Monogram:** Vivid indigo-purple rounded square with `"ER"` logo + `"10-12TH"` high-school level label.
  - **Study Streak Badge:** Pill badge showing burning flame emoji 🔥 + active consecutive study days (e.g. `14d`). Hover shows tooltip: *"14 Day Active Study Streak"*.
- **Primary Navigation Tabs (4 Core Views):**
  1. **Study Room (`active-course`):** Icon `school` — Active subject & live RAG doubt-solving canvas.
  2. **NCERT Books (`library`):** Icon `menu_book` — Standard 10th-12th textbook catalog.
  3. **OCR Extractor (`extractor`):** Icon `auto_awesome` — Multi-modal note & textbook digitizer.
  4. **Revision Bank (`archive`):** Icon `inventory_2` — Bookmarked summaries, high-yield cheat sheets.
  - *Active State:* Solid indigo background with glowing left indicator bar, white text, bold font.
  - *Inactive State:* Sleek slate tone with smooth background hover transition.
- **Quick High School Tools:**
  - **Formulas Button (Functions `functions`):** Direct trigger that opens high-yield NCERT formula reference right inside the active study session.
  - **PYQs Button (Past Year Questions `history_edu`):** Opens 10-year CBSE/State Board previous questions modal with solution marking schemes.
- **Bottom Utility Controls:**
  - **Theme Toggle Button:** Instant switch between Light and Dark mode with animated sun/moon glyph.
  - **Add Subject Button (`add_circle`):** Launches subject enrollment modal.
  - **Settings Button (`settings`):** Opens configuration drawer for AI model selection and sentence-designer controls.
  - **Student Profile Avatar:** Circular user image with active online presence indicator and class/grade tooltip.
- **Mobile Drawer Behavior:** Collapses into an off-canvas drawer (`translate-x-full`) with semi-transparent frosted backdrop overlay. Triggered via the hamburger button in the top header.

---

### 4.2 Top Header Control Bar (`TopHeader.jsx`)

Persistent header across all views (Height: `66px`).

- **Subject Switcher Dropdown (Left):**
  - Displays current active course (e.g., *"Physics — Class 12"*).
  - Subject color indicator dot (Sky for Physics, Emerald for Chemistry, Violet for Maths, Rose for Biology, Amber for CS).
  - Clicking opens a popover listing all enrolled subjects with chapter counts and switch actions.
- **Status & Trust Verification Popover (Center):**
  - Interactive pill showing overall workspace health (e.g. *"98% Grounded Answers"*).
  - Clicking opens a diagnostic popover detailing:
    - Grounding accuracy metric.
    - Active vector store chunk count.
    - Zero-hallucination verification guarantee note.
- **Action Control Dock (Right):**
  - **RAG Model Pill:** Select active inference model (`qwen2.5:3b`, `llama3.2:3b`, `mistral:7b`).
  - **Knowledge Graph Toggle (`hub`):** Toggles interactive visual mindmap of textbook concept connections.
  - **Source Rail Toggle (`dock_to_left`):** Toggles the right-hand Grounded Sources side rail open or closed, displaying total source count badge (e.g. `4 sources`).

---

### 4.3 Feature Flow 1: Study Room & AI Doubt Solver (`ChatCanvas.jsx`)

The primary interactive study workspace.

#### User Experience & Chat Stream
1. **Empty State (Welcome Canvas):**
   - Welcomes the student by name: *"Ready to study Physics, Giribalan?"*
   - Displays 4 quick-prompt chips for instant questions:
     - ⚡ *"Explain Gauss's Law with NCERT Derivation"*
     - 🔬 *"Difference between Interference and Diffraction"*
     - 📝 *"Solve 5-mark PYQ on Photoelectric Effect"*
     - 📐 *"List all electromagnetic induction formulas"*
2. **Conversation Stream:**
   - **User Message Bubble:** Clean slate background, aligned right, with avatar and timestamp.
   - **AI Assistant Bubble:** Left-aligned, elevated white/slate surface with verified badge header.
   - **Math & KaTeX Rendering:** Mathematical formulas and equations are rendered cleanly in proper mathematical notation (via KaTeX / formatted math blocks), avoiding illegible raw LaTeX code.
   - **Sentence-Level Grounding Highlights:** Sentences directly supported by textbooks feature subtle dotted underline. Hovering reveals confidence score.
   - **Inline Citation Chips (`[1]`, `[2]`):**
     - Clicking any citation automatically opens the **Source Rail** and pulses the exact matching paragraph with an animated highlight ring.
   - **Message Action Bar:**
     - Copy answer to clipboard.
     - Bookmark to Revision Bank (`bookmark`).
     - Feedback thumbs up/down (`thumb_up`, `thumb_down`).
     - Share doubt thread.
3. **Floating Question Input Bar (Bottom):**
   - **Auto-expanding textarea:** *"Ask any question from your NCERT textbook, formulas, or derivations..."*
   - **Attachment Button (`attach_file`):** Upload textbook photo or handwritten question.
   - **Voice Doubt Input (`mic`):** Speak doubt aloud.
   - **Send Button (`arrow_upward`):** Gradient indigo button; transforms into animated pulsing spinner during AI generation.

---

### 4.4 Feature Flow 2: Grounded Source Inspector Rail (`SourceRail.jsx`)

The right-hand proof engine (Width: `320px`, collapsible).

- **Header:** *"Grounded Sources"* + badge showing total citations retrieved.
- **Source Cards (One card per retrieved chunk):**
  - **Trust Status Banner:**
    - `Verified` (Green): Exact verbatim match in NCERT book.
    - `Partial` (Amber): Concept found; summarized or synthesized across pages.
    - `Missing / Ungrounded` (Red): General knowledge extrapolation not found in uploaded textbooks.
  - **Document & Page Coordinates:** Textbook title (e.g., *"NCERT Physics Part 1"*), Chapter name, and exact Page number (e.g., *"Page 84, Section 3.2"*).
  - **Verbatim Excerpt Preview:** Direct text snippet from the official book with keyword highlighting.
  - **Match Confidence Bar:** Visual percentage progress bar (e.g., `94% Match`).
  - **"Read in Textbook" CTA:** 1-click jump to full textbook reader at that specific page.

---

### 4.5 Feature Flow 3: NCERT & State Board Library (`LibraryPage.jsx`)

Complete digital library of curated textbooks.

- **Header & Search:** Instant keyword search across all indexed textbooks and notes.
- **Subject Filter Pills:** Filter books by `All`, `Physics`, `Chemistry`, `Mathematics`, `Biology`, `Computer Science`.
- **Textbook Cards Grid:**
  - Cover preview with subject-coded badge.
  - Edition tag: *"NCERT 2024-25 Latest Rationalised Edition"*.
  - Reading progress indicator (e.g. `68% Completed`).
  - Chapter breakdown list with expandable chapter index.
  - Action button: *"Open Digital Reader"*.

---

### 4.6 Feature Flow 4: Textbook & Note OCR Extractor (`KnowledgeExtractorPage.jsx`)

Transforms physical textbooks and handwritten study notes into searchable vector records.

- **3-Step Progress Stepper:**
  - `Step 1: Upload Document` $\rightarrow$ `Step 2: Model & Page Selection` $\rightarrow$ `Step 3: Structured Knowledge Cards`.
- **Split-Screen Interactive Layout:**
  - **Left Pane (`PdfPageViewer.jsx`):** Interactive PDF / image viewer with page navigation, zoom controls, and bounding-box OCR highlights.
  - **Right Pane (`ExtractionLogConsole.jsx`):** Live streaming extraction terminal displaying real-time text parsing, chunk segmentation, and KaTeX formula detection.
- **Extracted Records Table (`ExtractedRecordsTable.jsx`):**
  - Interactive grid displaying extracted concepts, definitions, formulas, and historical board exam frequency tags.
  - Single-click *"Import into Study Room"* action button to instantly add to active RAG memory.

---

### 4.7 Feature Flow 5: Revision Bank (`ArchivePage.jsx`)

High-yield exam prep and revision center.

- **Filters:** Filter by Subject, Importance rating (⭐ High-Yield, Medium), and Chapter.
- **Flashcard & Summary Cards:**
  - Quick-glance formula cards with derivation steps.
  - Concept definitions with CBSE marking scheme keywords highlighted.
  - One-click *"Export Formula Sheet to PDF"* button.

---

## 5. Specialized High School Modals

### 5.1 Past Year Questions (PYQs) Modal (`PyqModal.jsx`)
- **Filters:** Filter by Year (`2015`–`2024`), Marks (`1 Mark - MCQ`, `2 Mark - Short`, `3 Mark - Derivation`, `5 Mark - Long`), and Board (`CBSE All India`, `Delhi Set`).
- **Question Card Anatomy:**
  - Official exam year & set badge (e.g. *"CBSE 2023 Set-1 • 3 Marks"*).
  - Question text with mathematical symbols.
  - Expandable **Marking Scheme Solution**: Shows step-by-step step marks allocation (e.g. `+1 for formula`, `+1 for substitution`, `+1 for final answer with units`).
  - *"Practice in Study Room"* button to send question directly into chat.

### 5.2 Interactive NCERT Quiz Modal (`QuizModal.jsx`)
- Practice exam simulator for testing recall after reading a chapter.
- Question card with 4 MCQ options.
- Clicking an option provides instant visual feedback:
  - Selected correct answer turns **Emerald Green** with check icon.
  - Selected wrong answer turns **Crimson Red** with cross icon.
- Displays official NCERT textbook justification and exact page citation explaining why the answer is correct.
- Running score tracker and time-per-question countdown.

### 5.3 Add Subject / Course Modal (`AddSubjectModal.jsx`)
- Form to add new subjects:
  - Subject Name (Physics, Chemistry, etc.).
  - Class level selection (Class 10, Class 11, Class 12).
  - Curriculum board (CBSE, ICSE, State Board).
  - File uploader to ingest additional school notes, coaching modules, or custom reference PDFs.

### 5.4 Settings Modal (`SettingsModal.jsx`)
- **Appearance:** Toggle Dark / Light theme.
- **RAG Engine Settings:** Choose active local LLM (`Qwen 2.5 3B`, `Llama 3.2 3B`, `Mistral 7B`).
- **Sentence Designer Mode:** Toggle sentence-level grounding verification highlights.
- **API Status:** Live ping indicator showing local Ollama / vector database health.

### 5.5 Support & Hallucination Reporter Modal (`SupportModal.jsx`)
- Student feedback modal to report any citation mismatches or incorrect answers.
- Includes quick-links to official CBSE sample papers, syllabus circulars, and exam helplines.

---

## 6. Button Hierarchy & Interactive States

| Button Type | Visual Style | Hover State | Active / Clicked |
| :--- | :--- | :--- | :--- |
| **Primary CTA** | Solid indigo gradient (`from-indigo-600 to-indigo-700`), white text, 14px radius, subtle shadow. | Elevates `-translate-y-0.5`, shadow expands (`shadow-indigo-500/25`). | Scale `0.98`, shadow resets. |
| **Secondary Button** | White surface, 1px border (`var(--border)`), slate text (`var(--ink)`). | `bg-[var(--surface-soft)]`, border color darkens. | Scale `0.98`. |
| **Ghost / Icon Button** | Transparent background, text `var(--muted)`. | `bg-[var(--surface-soft)]`, text turns `var(--ink)`. | Scale `0.95`. |
| **Status Badge / Pill** | Soft background tint (`var(--verified-soft)`), bold colored text (`var(--verified)`). | Subtle contrast deepening. | Pulsing border on citation click. |
| **Disabled State** | Opacity `40%`, cursor `not-allowed`, pointer-events none. | No effect. | No effect. |

---

## 7. Micro-Interactions & Transitions

- **Page & View Transitions:** Instant tab switching with smooth cross-fade (`opacity` 150ms `cubic-bezier(0.16, 1, 0.3, 1)`).
- **Citation Pulse:** When an inline citation `[1]` is clicked, the matching source card in the right rail scrolls into view and flashes a soft emerald ring (`ring-2 ring-emerald-500/50`) for 1.2 seconds.
- **Floating Input Focus:** Clicking into the question input subtly elevates the dock with an indigo border glow (`ring-2 ring-indigo-500/20`).
- **Mobile Drawer:** Slides in from the left (`-translate-x-full` $\rightarrow$ `translate-x-0`) in 200ms with a backdrop blur overlay (`backdrop-blur-sm bg-black/40`).

---

## 8. Accessibility & Responsiveness Specifications

- **Keyboard Navigation:**
  - `Tab` / `Shift+Tab`: Clean logical focus ring (`outline-2 outline-indigo-500`) across all interactive buttons and inputs.
  - `Escape`: Closes open modals, source rail, or mobile navigation drawer.
  - `Enter`: Submits question in chat; `Shift+Enter` inserts a new line.
  - `/` shortcut: Instantly focuses the question input textarea from anywhere on the screen.
- **Colorblind-Safe Design:** Status is **never** communicated by color alone. Every verification badge includes both an explicit icon (`check_circle`, `warning`, `error_outline`) and text label (*"Verified in NCERT"*).
- **Responsive Breakpoints:**
  - `Desktop (> 1280px)`: Full 3-pane layout (Nav rail + Chat canvas + Source rail).
  - `Tablet (768px - 1280px)`: Source rail collapses into an overlay drawer; Nav rail remains persistent.
  - `Mobile (< 768px)`: Nav rail collapses into slide-out menu drawer; Top header displays hamburger toggle; Chat canvas occupies full viewport width.
