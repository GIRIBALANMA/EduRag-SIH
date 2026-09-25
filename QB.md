# EduRAG — Question Bank: Frontend Implementation Plan

Frontend-only. Direct build plan, not a narrative walkthrough — component
tree, state shape, event flow, done. Assume data (papers/questions/answers)
arrives via props/API already shaped as below; how it's produced is out of
scope.

---

## 0. Design decision (why this won't look like hell)

A flat list/table of "tons of questions across years and subjects" is the
failure mode. The fix is **progressive faceted filtering**, not a browse
list: the page never shows an unfiltered dump. It always shows either (a) a
small set of entry facets, or (b) a result set the user has already narrowed
down. Every filter interaction is event-driven — selecting one facet
recomputes the counts and available options on every other facet live, the
same pattern as e-commerce faceted search (Amazon/Flipkart filter rails), not
a static form with a submit button.

Second failure mode to avoid: making the user configure everything before
seeing anything. So the page also supports **zero-config smart entry** —
recents, trending, and "continue where you left off" — so a returning user
never has to re-filter from scratch.

---

## 1. Component tree

```
src/components/QuestionBank/
├── QuestionBankPage.jsx          # top-level route component, owns filter state
├── SmartEntryPanel.jsx           # zero-config entry: recents/trending/continue
├── FacetRail.jsx                 # left rail (desktop) / top sheet (mobile)
│   ├── FacetGroup.jsx            # one collapsible facet category (Subject, Year, ...)
│   └── FacetChip.jsx             # single selectable option w/ live count
├── SearchBar.jsx                 # free-text search, debounced, always visible
├── ActiveFiltersBar.jsx          # chips row showing applied filters, each removable
├── ResultsHeader.jsx             # result count, sort control, view toggle (list/grid)
├── ResultsList.jsx               # virtualized list of matched questions/papers
│   └── ResultCard.jsx            # one question/paper summary row
├── EmptyResultsState.jsx         # zero-match state with filter-relax suggestions
├── QuestionDetailDrawer.jsx      # slide-over/modal — full Q + answer, opened from a card
└── PaperViewPage.jsx             # full-paper view when a "paper" result is opened, not a single question
```

**Ownership rule:** `QuestionBankPage` is the only component holding filter
state. Everything below it is presentational + emits events upward. No
sibling talks to a sibling directly.

---

## 2. State shape (owned by `QuestionBankPage`)

```js
{
  // raw user intent
  searchQuery: "",                 // free-text, debounced before it affects results
  filters: {
    subject: [],                  // multi-select, e.g. ["Computer Science"]
    year: [],                     // multi-select, e.g. ["2023", "2022"]
    examType: [],                 // e.g. ["Board Exam", "Unit Test", "Sample Paper"]
    unit: [],                     // depends on subject selection — see cascading rule
    difficulty: [],                // Easy / Medium / Hard
    questionType: [],             // MCQ / Short Answer / Long Answer / Numerical
  },
  sort: "relevance",              // relevance | newest | most_attempted
  viewMode: "list",                // list | grid
  resultMode: "questions",         // "questions" (individual Qs) | "papers" (whole papers)

  // derived, recomputed on every filter/search change — see §4
  facetCounts: { subject: {...}, year: {...}, ... },
  results: [],                     // current matched set
  totalCount: 0,

  // entry-state only, cleared once any filter/search is applied
  smartEntry: {
    recents: [],                  // last N opened questions/papers
    trending: [],                 // most-attempted this week
    continueFrom: null,           // last incomplete quiz/paper session, if any
  }
}
```

---

## 3. Screen states (single page, state-driven, not separate routes)

`QuestionBankPage` renders one of three states based on `filters` +
`searchQuery`:

1. **Entry state** — no filters applied, no search query
   → show `SmartEntryPanel` + `FacetRail` (all facets collapsed except
   Subject, which is expanded by default since it's the highest-signal facet)
2. **Filtered state** — any filter or search query is active
   → show `ActiveFiltersBar` + `ResultsHeader` + `ResultsList`
   (`SmartEntryPanel` unmounts entirely, doesn't just hide)
3. **Empty-result state** — filtered state, `totalCount === 0`
   → `EmptyResultsState` replaces `ResultsList` only; rail and active-filter
   chips stay, so relaxing a filter is a one-click undo, not a restart

State transition is pure: `hasActiveFilters = filters values non-empty ||
searchQuery.length > 0`. No separate "search mode" flag to keep in sync.

---

## 4. Event-driven filter logic

**On any facet chip click (`FacetChip` → bubbles to `QuestionBankPage`):**
```
1. Toggle that value in filters[facetKey]
2. Recompute facetCounts for ALL facets (not just the one clicked) against
   the new filtered set — this is what makes it feel "intelligent": every
   other rail updates to show only counts that are still reachable
3. If a facet option's count drops to 0 under the new filter combination,
   don't remove it — gray it out / disable it, so the user sees what
   filtering away, not just what's left (prevents "where did that go" confusion)
4. Recompute results + totalCount
5. If this was the first filter applied (prev state was Entry), transition
   to Filtered state
```

**On search input:**
```
1. Debounce 300ms
2. Search runs INSIDE the current filter set, not against the whole bank —
   search and facets are AND'd together, never two separate modes
3. Same facetCounts recompute as above, scoped to the search-matched set
```

**On "Clear all" (in `ActiveFiltersBar`):**
```
1. Reset filters to empty, searchQuery to ""
2. Transition back to Entry state
3. Do NOT clear viewMode/sort — those are user preferences, not filter state
```

**Cascading rule (Subject → Unit):**
`Unit` facet options are entirely dependent on selected `Subject`(s). If zero
subjects are selected, `Unit` facet group renders collapsed and disabled with
a one-line hint ("Select a subject to filter by unit") rather than showing
every unit across every subject.

---

## 5. `SmartEntryPanel` — zero-config entry

Purpose: get a returning user into a result set in one click, without making
them re-filter every time.

**Sections, in order:**
1. **"Continue"** — only rendered if `smartEntry.continueFrom` is non-null; a
   single prominent card, click → resumes that exact paper/session
2. **"Recent"** — horizontal scroll of last 5–8 opened items (question or
   paper), click → opens `QuestionDetailDrawer` or `PaperViewPage` directly,
   bypassing the filter rail entirely
3. **"Trending this week"** — same card shape as Recent, different data
   source
4. **Quick filter shortcuts** — a small row of pre-built filter combos as
   single-click chips, e.g. "2024 Board Papers", "CS · Hard · MCQ" — clicking
   one applies that exact filter combination and transitions straight to
   Filtered state (this is the "lead to desired page" behavior: common paths
   are one click, not five facet selections)

If none of recents/trending/continue exist (true first-time user), this
panel shows only the quick-filter-shortcut row plus a one-line prompt above
the `FacetRail`: "Start by picking a subject."

---

## 6. `ResultsList` / `ResultCard`

- Virtualized (windowed rendering) — this is non-negotiable given "tons of
  questions"; render only visible rows regardless of `totalCount`
- `resultMode` toggle changes what a card represents:
  - `questions` mode → each card = one question, shows subject/unit/year/
    difficulty tags + a one-line question preview
  - `papers` mode → each card = one full paper, shows year/exam type/
    subject + question count in that paper
- Card click:
  - `questions` mode → opens `QuestionDetailDrawer` (slide-over, stays on
    the same page, filters/scroll position preserved underneath)
  - `papers` mode → navigates to `PaperViewPage` (full page, since a paper
    is a multi-question document, not a single-item detail)
- Sort control lives in `ResultsHeader`, options: Relevance (default when
  search query is non-empty) / Newest / Most attempted

---

## 7. `QuestionDetailDrawer`

- Slide-over from the right (desktop) / bottom sheet (mobile), not a full
  page navigation — keeps the results list state intact behind it
- Content: question text, answer (revealed via a "Show Answer" toggle, not
  shown by default — keeps it usable as self-quiz, not just a lookup tool),
  source tags (subject/unit/year/exam type), difficulty badge
- Footer actions: **"Add to Archive"** (reuses the Archive save action from
  `archive.md`), **"Practice similar"** (routes into Quiz Setup pre-filtered
  to this question's subject/unit — reuses `quiz-frontend.md` Screen 1)
- Close via X (top-right of drawer) or click-outside — returns to exactly
  where the results list was scrolled to

---

## 8. `PaperViewPage`

- Full page, reached only from a `papers`-mode `ResultCard` click
- Header: paper title (e.g. "CS Board Exam 2023"), back control (top-left,
  returns to Question Bank results, filters preserved)
- Body: all questions in that paper, in original paper order, each
  expandable inline to reveal its answer (same "Show Answer" toggle pattern
  as the drawer — don't reuse a different interaction here)
- No filter rail on this page — it's a fixed document, not a filtered set

---

## 9. Empty-result state (`EmptyResultsState`)

Never a dead end. Content:
- "No questions match these filters" + the current filter combination
  restated in plain text
- **Suggested relaxations** — auto-generated, not hardcoded: for each active
  facet, show a one-click "Remove <facet>: <value>" chip, ranked by which
  removal would surface the most results (compute this from the same
  facetCounts data already being tracked)
- Fallback link: **"Clear all filters"** — always present as the last resort

---

## 10. Performance checklist

- Virtualize `ResultsList` (react-window or equivalent — check what's
  already used elsewhere in the app before adding a new dependency)
- Debounce search input (300ms), never fire a recompute per keystroke
- Facet count recomputation should run against an indexed/memoized structure,
  not a linear scan of the full bank on every click — if the bank is large
  enough that this matters, this is the one piece worth flagging to whoever
  owns the data layer, even though this doc stays frontend-only
- `QuestionDetailDrawer` and `PaperViewPage` should lazy-load their content,
  not be part of the initial Question Bank bundle

---

## 11. Build order (suggested)

1. `QuestionBankPage` shell + state shape (no real data, mock filters)
2. `FacetRail` + `FacetChip` with live count recompute logic (§4) — this is
   the core "intelligent" behavior, build and prove it before anything else
3. `ResultsList` + `ResultCard` + virtualization
4. `ActiveFiltersBar` + `EmptyResultsState`
5. `SearchBar` wired into the same filter pipeline
6. `SmartEntryPanel` (Entry-state only — can ship after Filtered state works)
7. `QuestionDetailDrawer`
8. `PaperViewPage`
