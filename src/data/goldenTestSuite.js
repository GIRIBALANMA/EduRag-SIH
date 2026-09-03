// EduRAG Golden Test Suite — goldenTestSuite.js
// § 7.4 — Fixed regression set for Lesson 4: Algorithmic Strategies (16-chunk prototype)
//
// Target: 3–5 cases per chunk, covering:
//   - Obvious phrasing (direct keyword match)
//   - Paraphrased version (tests stemming/synonym expansion)
//   - Short query (tests dynamic threshold)
//   - Adjacent-but-wrong query (tests abstention / not_found)
//
// GoldenCase { query, expectedIntent, expectedAnswerContains, expectNotFound? }
// expectedAnswerContains: substring that MUST appear in the returned answerText or excerpt
// expectNotFound: true = query MUST return empty (abstention correctness test)

export const GOLDEN_CASES = [
  // ── Time Complexity ────────────────────────────────────────────────────────
  {
    id: "tc-01",
    category: "Time Complexity",
    query: "What is time complexity?",
    expectedIntent: "definition",
    expectedAnswerContains: "time",
    expectNotFound: false,
  },
  {
    id: "tc-02",
    category: "Time Complexity",
    query: "how do we measure algorithm efficiency",
    expectedIntent: "general",
    expectedAnswerContains: "algorithm",
    expectNotFound: false,
  },
  {
    id: "tc-03",
    category: "Time Complexity",
    query: "complexity",
    expectedIntent: "general",
    expectedAnswerContains: "complexity",
    expectNotFound: false,
  },
  {
    id: "tc-04",
    category: "Time Complexity — Abstention",
    query: "what is photosynthesis",
    expectedIntent: "definition",
    expectedAnswerContains: null,
    expectNotFound: true,
  },

  // ── Big-O Notation ─────────────────────────────────────────────────────────
  {
    id: "bigo-01",
    category: "Big-O Notation",
    query: "What is Big-O notation?",
    expectedIntent: "definition",
    expectedAnswerContains: "big",
    expectNotFound: false,
  },
  {
    id: "bigo-02",
    category: "Big-O Notation",
    query: "upper bound growth rate algorithm",
    expectedIntent: "general",
    expectedAnswerContains: null,  // just verifies it returns something
    expectNotFound: false,
  },
  {
    id: "bigo-03",
    category: "Big-O Notation",
    query: "O(n)",
    expectedIntent: "general",
    expectedAnswerContains: null,
    expectNotFound: false,
  },
  {
    id: "bigo-04",
    category: "Big-O Notation — Paraphrase",
    query: "worst case order of growth",
    expectedIntent: "complexity",
    expectedAnswerContains: null,
    expectNotFound: false,
  },

  // ── Space-Time Tradeoff ────────────────────────────────────────────────────
  {
    id: "stt-01",
    category: "Space-Time Tradeoff",
    query: "What is space time tradeoff?",
    expectedIntent: "definition",
    expectedAnswerContains: "space",
    expectNotFound: false,
  },
  {
    id: "stt-02",
    category: "Space-Time Tradeoff",
    query: "memory vs speed algorithm",
    expectedIntent: "general",
    expectedAnswerContains: null,
    expectNotFound: false,
  },
  {
    id: "stt-03",
    category: "Space-Time Tradeoff",
    query: "tradeoff",
    expectedIntent: "general",
    expectedAnswerContains: null,
    expectNotFound: false,
  },

  // ── Binary Search ──────────────────────────────────────────────────────────
  {
    id: "bs-01",
    category: "Binary Search",
    query: "What is binary search?",
    expectedIntent: "definition",
    expectedAnswerContains: "binary search",
    expectNotFound: false,
  },
  {
    id: "bs-02",
    category: "Binary Search — Complexity",
    query: "time complexity of binary search",
    expectedIntent: "complexity",
    expectedAnswerContains: null,
    expectNotFound: false,
  },
  {
    id: "bs-03",
    category: "Binary Search — Paraphrase",
    query: "logarithmic searching algorithm",
    expectedIntent: "general",
    expectedAnswerContains: null,
    expectNotFound: false,
  },
  {
    id: "bs-04",
    category: "Binary Search",
    query: "O(log n)",
    expectedIntent: "general",
    expectedAnswerContains: null,
    expectNotFound: false,
  },
  {
    id: "bs-05",
    category: "Binary Search — Abstention",
    query: "what is insertion into a linked list",
    expectedIntent: "definition",
    expectedAnswerContains: null,
    expectNotFound: true,
  },

  // ── Linear Search ──────────────────────────────────────────────────────────
  {
    id: "ls-01",
    category: "Linear Search",
    query: "What is linear search?",
    expectedIntent: "definition",
    expectedAnswerContains: "linear search",
    expectNotFound: false,
  },
  {
    id: "ls-02",
    category: "Linear Search — Paraphrase",
    query: "sequential searching method",
    expectedIntent: "general",
    expectedAnswerContains: null,
    expectNotFound: false,
  },
  {
    id: "ls-03",
    category: "Linear Search — Complexity",
    query: "time complexity linear search O(n)",
    expectedIntent: "complexity",
    expectedAnswerContains: null,
    expectNotFound: false,
  },

  // ── Bubble Sort ────────────────────────────────────────────────────────────
  {
    id: "bb-01",
    category: "Bubble Sort",
    query: "What is bubble sort?",
    expectedIntent: "definition",
    expectedAnswerContains: "bubble sort",
    expectNotFound: false,
  },
  {
    id: "bb-02",
    category: "Bubble Sort — Procedure",
    query: "how does bubble sort work",
    expectedIntent: "procedure",
    expectedAnswerContains: null,
    expectNotFound: false,
  },
  {
    id: "bb-03",
    category: "Bubble Sort — Short",
    query: "bubble sort",
    expectedIntent: "general",
    expectedAnswerContains: null,
    expectNotFound: false,
  },

  // ── Selection Sort ─────────────────────────────────────────────────────────
  {
    id: "ss-01",
    category: "Selection Sort",
    query: "What is selection sort?",
    expectedIntent: "definition",
    expectedAnswerContains: "selection sort",
    expectNotFound: false,
  },
  {
    id: "ss-02",
    category: "Selection Sort — Paraphrase",
    query: "minimum element sorting algorithm",
    expectedIntent: "general",
    expectedAnswerContains: null,
    expectNotFound: false,
  },

  // ── Insertion Sort ─────────────────────────────────────────────────────────
  {
    id: "is-01",
    category: "Insertion Sort",
    query: "explain insertion sort",
    expectedIntent: "definition",
    expectedAnswerContains: "insertion sort",
    expectNotFound: false,
  },
  {
    id: "is-02",
    category: "Insertion Sort — Paraphrase",
    query: "building sorted array one element at a time",
    expectedIntent: "general",
    expectedAnswerContains: null,
    expectNotFound: false,
  },

  // ── Dynamic Programming ────────────────────────────────────────────────────
  {
    id: "dp-01",
    category: "Dynamic Programming",
    query: "What is dynamic programming?",
    expectedIntent: "definition",
    expectedAnswerContains: "dynamic programming",
    expectNotFound: false,
  },
  {
    id: "dp-02",
    category: "Dynamic Programming — Paraphrase",
    query: "overlapping subproblems memoization",
    expectedIntent: "general",
    expectedAnswerContains: null,
    expectNotFound: false,
  },
  {
    id: "dp-03",
    category: "Dynamic Programming",
    query: "dynamic programming",
    expectedIntent: "general",
    expectedAnswerContains: null,
    expectNotFound: false,
  },

  // ── Comparison ─────────────────────────────────────────────────────────────
  {
    id: "cmp-01",
    category: "Comparison",
    query: "difference between linear search and binary search",
    expectedIntent: "comparison",
    expectedAnswerContains: null,
    expectNotFound: false,
  },
  {
    id: "cmp-02",
    category: "Comparison",
    query: "bubble sort vs selection sort",
    expectedIntent: "comparison",
    expectedAnswerContains: null,
    expectNotFound: false,
  },

  // ── Typo / Misspelling (§2.2 spell correction) ────────────────────────────
  {
    id: "typo-01",
    category: "Spell Correction",
    query: "bianry search",
    expectedIntent: "general",
    expectedAnswerContains: null,
    expectNotFound: false,
  },
  {
    id: "typo-02",
    category: "Spell Correction",
    query: "asymtotic notation",
    expectedIntent: "general",
    expectedAnswerContains: null,
    expectNotFound: false,
  },
];

/**
 * Run the full golden test suite against queryVectorStore.
 * @param {function} queryFn — queryVectorStore function
 * @param {Array} sources — active course sources to pass in
 * @param {object} inputPayload — { courseId, unitId } for pre-filter
 * @returns {{ recall, precision, abstentionCorrectness, results }}
 */
export function runGoldenSuite(queryFn, sources = [], inputPayload = {}) {
  const results = GOLDEN_CASES.map((tc) => {
    const matches = queryFn(tc.query, 3, sources, inputPayload);
    const returned = matches.length > 0;

    // Abstention correctness: expectNotFound=true means we WANT empty
    const abstentionCorrect = tc.expectNotFound
      ? !returned
      : true; // not an abstention test case

    // Recall: did we get back anything?
    const recalled = tc.expectNotFound ? null : returned;

    // Content check: if expectedAnswerContains is set, check in any result
    let contentMatch = true;
    if (!tc.expectNotFound && tc.expectedAnswerContains && returned) {
      const allText = matches
        .map((m) => `${m.answerText || ""} ${m.text || ""} ${m.keywords?.join(" ") || ""}`)
        .join(" ")
        .toLowerCase();
      contentMatch = allText.includes(tc.expectedAnswerContains.toLowerCase());
    }

    // Precision: all returned results should be verified
    const precisionPass = matches.every((m) => m.verified !== false);

    return {
      ...tc,
      returned,
      recalled,
      contentMatch,
      precisionPass,
      abstentionCorrect,
      matches,
    };
  });

  const recallCases = results.filter((r) => !r.expectNotFound);
  const recall = recallCases.length > 0
    ? Math.round((recallCases.filter((r) => r.recalled).length / recallCases.length) * 100)
    : 100;

  const precisionCases = results.filter((r) => r.returned);
  const precision = precisionCases.length > 0
    ? Math.round((precisionCases.filter((r) => r.precisionPass).length / precisionCases.length) * 100)
    : 100;

  const abstentionCases = results.filter((r) => r.expectNotFound);
  const abstentionCorrectness = abstentionCases.length > 0
    ? Math.round((abstentionCases.filter((r) => r.abstentionCorrect).length / abstentionCases.length) * 100)
    : 100;

  return { recall, precision, abstentionCorrectness, results };
}
