# EduRAG — Quiz Page: Frontend Flow & UX

Pure frontend flow. No backend, no grading logic, no data schema references —
just screens, states, transitions, and button placement. Treat every "graded"
or "correct answer" reference below as a prop/value the frontend receives
from wherever it's fed; how that value is produced is not this doc's concern.

---

## 1. Screen inventory

1. **Quiz Setup** — scope + config picker
2. **Quiz Runner** — one question at a time, the core flow
3. **Review Screen** (pre-submit) — flag/jump to unanswered items
4. **Results Summary** — score, breakdown
5. **Answer Review** — per-question review
6. **History** — list of past attempts

---

## 2. Screen 1 — Quiz Setup

**Controls (top to bottom):**
- Scope selector — cascading dropdown/picker (Subject → Unit → Lesson)
- Question count — preset chips (5 / 10 / 20 / All) + custom number input
- Difficulty filter — All / Easy / Medium / Hard
- Mode toggle — **Practice Mode** (instant feedback per question) vs.
  **Test Mode** (no feedback until final submit)
- Timer toggle — Off / Set duration — visually disabled/inert whenever
  Practice Mode is selected

**Buttons:**
- Primary, bottom-right: **"Start Quiz"** — disabled until scope + question
  count are both set; enables the moment both are valid
- Secondary, bottom-left: **"Cancel"** — navigates back, no state kept

**Edge-case UI states:**
- Fewer questions available than requested → shrink the count silently and
  show a one-line inline notice ("Only 8 questions available") — don't block
- Zero questions available for the scope → "Start Quiz" stays disabled, same
  inline notice explains why

---

## 3. Screen 2 — Quiz Runner

One question per screen, not a long scroll — keeps the flow simple regardless
of question count.

**Persistent header:**
- Progress indicator — "Question 4 of 10" + progress bar/dots
- Timer, top-right, only rendered if enabled in setup
- Exit control, top-left — small, triggers a confirm step before leaving
  ("Exit quiz? Your progress will be lost.")

**Question body:**
- Question text
- Answer input, shape depends on question type:
  - Single-select MCQ → radio-style option list
  - Multi-select MCQ → checkbox-style option list, with a persistent "Select
    all that apply" hint near the question (not buried below the fold)
  - Short answer → free-text input
- Optional "Hint" — collapsed by default, never auto-reveals, doesn't block
  progress

**Footer navigation (fixed position, consistent across all questions):**
- Bottom-left: **"Previous"** — disabled only on question 1; always available
  otherwise, in both modes, and always preserves the previously given answer
- Bottom-center: question dot/number navigator (recommended once question
  count exceeds ~8) — direct jump to any question, answered or not
- Bottom-right: **"Next"** on every question except the last, which shows
  **"Review & Submit"** instead
- "Next" is never blocked by a missing answer — skipping is always allowed;
  unanswered state is just flagged later, at Review

**Practice Mode — inline feedback:**
- Appears directly under the answer input right after that question is
  answered, before advancing
- Simple state — Correct / Incorrect / Partially correct (multi-select)
- Student must click "Next" to advance — feedback never auto-advances

**Test Mode:**
- No correctness feedback anywhere in this screen
- Only answered-vs-unanswered is visible (e.g. dot navigator fill state)

---

## 4. Screen 3 — Review Screen (pre-submit)

Reached via "Review & Submit" from the last question.

**Layout:**
- Scrollable list, one row per question: number, short question snippet,
  status badge (Answered / Unanswered / Flagged)
- Row click → jumps back into the Runner at that exact question, all other
  answers preserved

**Buttons:**
- Bottom-right, primary: **"Submit Quiz"**
- Bottom-left, secondary: **"Back to Questions"** — returns to the last
  question viewed in the Runner
- If anything is unanswered, "Submit Quiz" stays clickable (never force
  completion) but opens a confirm dialog: "3 questions are unanswered —
  submit anyway?" with **Submit** / **Go back**

---

## 5. Screen 4 — Results Summary

Shown right after submit, either mode.

**Top block:**
- Score — fraction + percentage, large, first thing shown
- Time taken, if timer was on
- Small recap line — scope + mode ("Class 12 CS · Unit 1 · Test Mode")

**Breakdown block:**
- By difficulty — Easy/Medium/Hard split
- By topic, if scope spans more than one lesson
- Weak-topic callout list — each item is clickable, jumps into Answer Review
  pre-filtered to that topic

**Buttons (bottom bar):**
- Primary, bottom-right: **"Review Answers"** → Screen 5
- Secondary: **"Retry Quiz"** — relaunches Runner with the same config
- Secondary: **"Back to Library"** / wherever the quiz was launched from
- Tertiary, lower-emphasis: **"View Past Attempts"** → Screen 6

---

## 6. Screen 5 — Answer Review

**Per-question card:**
- Question text
- Student's given answer
- Correct answer (shown when the student was wrong or partial)
- Correctness badge — Correct / Incorrect / Partially correct

**Filters/navigation:**
- Filter chips at top — All / Incorrect only / Flagged only
- Bottom: **"Back to Results"** (left), **"Retry Quiz"** (right) — same
  destinations as Screen 4, duplicated here to avoid backtracking

---

## 7. Screen 6 — History

- Reverse-chronological list: date, scope, mode, score
- Row click → opens that attempt's Answer Review, read-only
- Top-right: **"New Quiz"** → back to Screen 1 (Setup)

---

## 8. Screen/state transitions

```
Setup ──Start Quiz──▶ Runner (Q1)
Runner (Qn) ──Next──▶ Runner (Qn+1)          [n < total]
Runner (Qn) ──Previous──▶ Runner (Qn-1)       [n > 1]
Runner (last) ──Review & Submit──▶ Review Screen
Review Screen ──row click──▶ Runner (Qk)      [jump, state preserved]
Review Screen ──Submit Quiz──▶ Results Summary
Results Summary ──Review Answers──▶ Answer Review
Results Summary ──Retry Quiz──▶ Runner (Q1)   [fresh attempt, same config]
Results Summary ──View Past Attempts──▶ History
History ──row click──▶ Answer Review (read-only)
History ──New Quiz──▶ Setup
Runner (any) ──Exit (confirmed)──▶ wherever the quiz was launched from
```

---

## 9. Open UX questions for a later pass

- Does "Exit quiz" ever resume a partial attempt, or is every exit a hard
  discard? (Spec above defaults to discard, with an optional "Save & exit"
  affordance if you want it.)
- Test Mode + timer expiry: auto-submit, or lock input and require a manual
  submit click?
- Mixed question types (MCQ + short-answer) in a single quiz run, or
  MCQ-only for v1?
