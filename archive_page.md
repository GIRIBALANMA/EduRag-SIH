# EduRAG — Archive Page: Frontend Flow & UX

Pure frontend flow, matching the same format as `quiz-frontend.md`. No
backend, no storage logic — just screens, states, transitions, and button
placement.

**Working assumption (stated up front since "archive" is used a few
different ways):** this spec treats Archive as the student's saved-for-later
shelf — chat answers/sessions they've bookmarked while studying, sitting
under Library alongside the source browser and the extractor. If you meant
something else by "archive" (e.g. old/inactive subjects, or a trash/recently-
deleted bin), the screen shapes below mostly still apply — swap the item type
in Section 3 and the rest holds.

---

## 1. Where this sits

- Lives under the Library section, as its own tab/view alongside the source
  browser (LibraryPage) and the extractor (KnowledgeExtractorPage) — a peer,
  not a sub-screen of either.
- Entry points: SideNav → Library → Archive tab; also a "Save to Archive"
  action available inline wherever a chat answer is shown (not spec'd here —
  out of scope, this doc starts at the Archive page itself).
- Distinct from Quiz History: Archive holds saved Q&A / chat content; History
  holds past quiz attempts. They may cross-link but are separate screens.

---

## 2. Screen inventory

1. **Archive List** — the main shelf view, all saved items
2. **Empty State** — first-run / zero-items variant of the list
3. **Item Detail** — a single archived item, expanded
4. **Bulk Selection Mode** — multi-select overlay on the list
5. **Delete Confirmation** — shared modal, triggered from list or detail

---

## 3. Screen 1 — Archive List

**Top bar (persistent):**

- Page title — "Archive"
- Search input, top-right or full-width below title — filters the list as-
  you-type, no separate search screen
- Sort control — dropdown: Most recent / Oldest / A–Z / By subject
- Filter control — chips or dropdown: by Subject, by Unit, by tag/label (if
  tagging exists), "Show: All / Starred only"

**List body:**

- One row/card per archived item, each showing:
  - Title or question snippet (first line of the saved Q&A)
  - Source tag — which subject/lesson it came from
  - Saved date
  - Star/favorite toggle icon — top-right of the row, independent of the
    rest of the row's click target
  - Overflow menu (⋯) — top-right corner, opens a small action list: Open,
    Star/Unstar, Move to subject (if applicable), Delete
- Row click (anywhere except the star icon or overflow menu) → opens
  **Item Detail**
- Infinite scroll or pagination at the bottom — either is fine, but pick one
  and keep it consistent with how LibraryPage already paginates, so the two
  don't feel different

**Selection entry point:**

- A small "Select" control, top-right near Sort/Filter — tapping it switches
  the whole list into **Bulk Selection Mode** (Screen 4)

**Empty search/filter result (not the same as Screen 2):**

- If search or filters return zero rows, show an inline "No results for
  '<query>'" message with a **"Clear filters"** button — do not swap to the
  full Empty State illustration/copy, that's reserved for a genuinely empty
  archive

---

## 4. Screen 2 — Empty State

Shown only when the archive has zero items total (not a filtered-to-zero
case — see above).

**Layout:**

- Centered illustration/icon placeholder
- Short explanatory line — "Nothing saved yet. Bookmark answers while you
  study and they'll show up here."
- Primary button, centered below the text: **"Go to Library"** or **"Start
  studying"** — routes back to wherever saving happens; exact destination is
  a product decision, not a UX blocker

No search bar, sort, or filter controls are shown in this state — they'd
have nothing to act on.

---

## 5. Screen 3 — Item Detail

Opened from a List row click.

**Header:**

- Back control, top-left — returns to List, preserving scroll position and
  any active search/filter
- Star/favorite toggle — top-right, same control as in the list row, kept in
  sync
- Overflow menu (⋯), top-right next to the star — same actions as the list
  row's overflow: Move, Delete (Open is implicit, we're already here)

**Body:**

- The saved question
- The saved answer, in full, with its citation(s) — reuses the same Source
  Rail citation pattern used in the live chat view, so a saved answer looks
  identical to how it looked when first saved
- Metadata line — source subject/lesson, date saved

**Footer actions:**

- Bottom-right, primary: **"Ask a follow-up"** — routes into the chat view
  with this question/answer as context (exact chat-handoff behavior is out
  of scope here)
- Bottom-left, secondary: **"Remove from Archive"** — triggers the shared
  Delete Confirmation (Screen 5), not an instant delete

---

## 6. Screen 4 — Bulk Selection Mode

Entered via the "Select" control on the List screen.

**Changes to the List while active:**

- Each row gains a checkbox on its left edge (row click now toggles the
  checkbox instead of opening Item Detail — star and overflow menu per-row
  are hidden while in this mode, to avoid conflicting tap targets)
- Top bar swaps: Search/Sort/Filter are replaced by a selection summary —
  "3 selected" — and a **"Cancel"** control, top-right, that exits back to
  the normal List view with selection cleared

**Bottom action bar (appears only in this mode):**

- **"Select All"** / **"Deselect All"** toggle, bottom-left
- **"Delete Selected"**, bottom-right — triggers Delete Confirmation (Screen 5) with a count ("Delete 3 items?")
- Optional secondary action if tagging/subject-moving exists: **"Move to…"**,
  placed between the two above

---

## 7. Screen 5 — Delete Confirmation

Shared modal, reused from List (single row), Item Detail, and Bulk mode.

**Content:**

- Title — "Remove from Archive?" (singular) or "Remove 3 items from
  Archive?" (bulk)
- One-line body — "This can't be undone." (adjust if a restore/undo is
  actually planned — see open questions)

**Buttons:**

- Bottom-right, primary/destructive: **"Remove"** / **"Delete"**
- Bottom-left, secondary: **"Cancel"** — closes modal, no change

**After confirm:**

- From List (single or bulk) → row(s) disappear from the list, modal closes
- From Item Detail → modal closes, then navigates back to List automatically
  (the item no longer exists to show)

---

## 8. Screen/state transitions

```
List ──row click──▶ Item Detail
Item Detail ──Back──▶ List                    [scroll/filter state preserved]
List ──Select──▶ Bulk Selection Mode
Bulk Selection Mode ──Cancel──▶ List           [selection cleared]
List (row overflow) ──Delete──▶ Delete Confirmation
Item Detail ──Remove from Archive──▶ Delete Confirmation
Bulk Selection Mode ──Delete Selected──▶ Delete Confirmation
Delete Confirmation ──Remove──▶ List           [item(s) gone]
Delete Confirmation ──Cancel──▶ [returns to wherever it was opened from]
List (empty, zero total items) ──▶ Empty State
Empty State ──Go to Library──▶ Library / study flow (outside this doc)
```

---

## 9. Star/favorite behavior (applies across List and Detail)

- Toggling star is a single click/tap, no confirmation, and reflects
  immediately in both List and Detail if the user later revisits either
- "Show: Starred only" filter (List top bar) is the only place starred items
  are grouped separately — there's no separate "Favorites" screen, to avoid
  duplicating the List UI for a subset of the same data

---

## 10. Open UX questions for a later pass

- Is deletion truly permanent, or does it move items to a short-lived
  "Recently deleted" bin with an undo window? (Spec above assumes permanent;
  flag if you want a soft-delete pattern instead — it would add a 6th
  screen.)
- Does "Move to subject" apply when an archived item spans multiple lessons
  (e.g. a comparison-intent answer)? If so, Move needs a multi-tag picker,
  not a single dropdown.
- Should Archive support manual notes/annotations on a saved item, or is it
  strictly read-only besides star/delete/move?
