// EduRAG Query Parsing & Cleaning Engine (queryParser.js)
// Implements Stage 2 of the 7-stage EduRAG pipeline specified in New_Architecture.md

export const STOPWORDS = new Set([
  "what", "is", "are", "the", "a", "an", "of", "in", "on", "for", "to",
  "and", "or", "how", "does", "do", "can", "you", "explain", "tell", "me",
  "please", "it", "this", "that", "with", "using", "i", "we", "be", "was",
  "were", "will", "would", "could", "should", "its", "from", "by", "at",
  "has", "have", "had", "not", "no", "which", "who", "where", "when", "why",
  "about", "into", "through", "during", "before", "after", "above", "below",
  "between", "each", "than", "too", "very", "just", "but", "if", "then",
  "because", "as", "until", "while", "although", "though", "so", "yet",
]);

export const PHRASES = [
  "binary search", "linear search", "bubble sort", "selection sort",
  "insertion sort", "time complexity", "space complexity",
  "space time tradeoff", "space-time tradeoff", "asymptotic notation",
  "big o", "big omega", "big theta", "dynamic programming", "memoization",
  "divide and conquer", "greedy algorithm", "greedy method",
  "searching algorithm", "sorting algorithm", "sequential search",
  "worst case", "best case", "average case", "order of growth",
  "logarithmic time", "quadratic time", "linear time", "constant time",
];

export const SYNONYMS = {
  "big o": ["time complexity", "efficiency", "growth rate", "worst case", "order"],
  "aposteriori": ["after the fact", "empirical analysis", "actual runtime", "experimental"],
  "apriori": ["before execution", "theoretical analysis", "mathematical"],
  "recursive": ["recursion", "self calling", "self-referential"],
  "time complexity": ["big o", "efficiency", "growth rate", "order of growth", "runtime"],
  "space complexity": ["memory usage", "auxiliary space", "memory complexity"],
  "binary search": ["divide and conquer search", "logarithmic search", "halving"],
  "linear search": ["sequential search", "sequential", "brute force search"],
  "bubble sort": ["exchange sort", "adjacent swap sort"],
  "dynamic programming": ["dp", "memoization", "overlapping subproblems", "optimal substructure"],
  "sorting": ["sort", "ordering", "arrangement"],
  "searching": ["search", "lookup", "find", "locate"],
};

export const CS_PRESERVE = new Set([
  "for", "do", "while", "if", "else", "and", "or", "not", "in", "is", "as",
]);

export const BIGO_REGEX = /[OΘΩo]\s*\([^)]*\)/g;

export function levenshtein(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, (_, i) =>
    Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0))
  );
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}

export function spellCorrect(token, vocabulary, maxDistance = 2) {
  if (vocabulary.has(token) || token.length <= 2) return token;
  let best = null, bestDist = Infinity;
  for (const word of vocabulary) {
    const d = levenshtein(token, word);
    if (d < bestDist && d <= maxDistance) {
      best = word;
      bestDist = d;
    }
  }
  return best ?? token;
}

export function stem(word) {
  if (!word || word.length <= 3) return word;
  return word
    .replace(/ing$/, "")
    .replace(/tion$/, "t")
    .replace(/tions$/, "t")
    .replace(/ness$/, "")
    .replace(/ment$/, "")
    .replace(/ments$/, "")
    .replace(/ies$/, "y")
    .replace(/ied$/, "y")
    .replace(/ers$/, "er")
    .replace(/ed$/, "")
    .replace(/es$/, "")
    .replace(/s$/, "");
}

const _stemCache = new Map();
export function cachedStem(word) {
  if (_stemCache.has(word)) return _stemCache.get(word);
  const s = stem(word);
  _stemCache.set(word, s);
  return s;
}

export function normalizeBigO(notation) {
  return notation.replace(/\s+/g, "");
}

export function parseQuery(rawQuery, vocabulary) {
  let q = rawQuery.normalize("NFKC").trim().toLowerCase();

  const bigoRaw = [];
  const bigoNormalized = [];
  q = q.replace(BIGO_REGEX, (match) => {
    const idx = bigoRaw.length;
    bigoRaw.push(match.trim());
    bigoNormalized.push(normalizeBigO(match.trim()));
    return ` __BIGO_${idx}__ `;
  });

  q = q.replace(/[^\w\s__]/g, " ").replace(/\s+/g, " ").trim();
  const rawTokens = q.split(/\s+/).filter(Boolean);

  const correctedTokens = rawTokens.map((t) =>
    t.startsWith("__BIGO_") ? t : spellCorrect(t, vocabulary)
  );

  const filteredTokens = correctedTokens.filter((t) => {
    if (t.startsWith("__BIGO_")) return true;
    return !STOPWORDS.has(t) || CS_PRESERVE.has(t);
  });

  const stemmedTokens = filteredTokens
    .filter((t) => !t.startsWith("__BIGO_"))
    .map(cachedStem)
    .filter((t) => t.length > 1);

  const cleanedForPhrases = correctedTokens
    .filter((t) => !STOPWORDS.has(t) || CS_PRESERVE.has(t))
    .join(" ");
  const detectedPhrases = PHRASES.filter((ph) =>
    cleanedForPhrases.includes(ph)
  );

  const expandedTerms = [];
  detectedPhrases.forEach((ph) => {
    if (SYNONYMS[ph]) {
      SYNONYMS[ph].forEach((syn) => {
        expandedTerms.push({ term: cachedStem(syn), weight: 0.5 });
      });
    }
  });
  stemmedTokens.forEach((t) => {
    Object.entries(SYNONYMS).forEach(([key, syns]) => {
      if (cachedStem(key) === t) {
        syns.forEach((syn) => {
          expandedTerms.push({ term: cachedStem(syn), weight: 0.5 });
        });
      }
    });
  });

  const rawLower = rawQuery.toLowerCase();
  let intent = "general";
  if (/\b(mcq|practice|question|quiz|exercise)\b/i.test(rawLower)) {
    intent = "practice";
  } else if (/\b(difference between|compare|vs\.?|versus|contrast)\b/i.test(rawLower)) {
    intent = "comparison";
  } else if (/\b(time complexity|space complexity|big.?o|how fast|how efficient|order of)\b/i.test(rawLower)) {
    intent = "complexity";
  } else if (/\b(example|show me|give me|illustrate|demonstrate)\b/i.test(rawLower)) {
    intent = "example";
  } else if (/\b(how does|steps|algorithm for|procedure|works?)\b/i.test(rawLower)) {
    intent = "procedure";
  } else if (/\b(what is|define|definition|meaning of|explain)\b/i.test(rawLower)) {
    intent = "definition";
  }

  return {
    rawQuery,
    tokens: stemmedTokens,
    phrases: detectedPhrases,
    expandedTerms,
    intent,
    bigoNotations: bigoRaw,
    bigoNormalized,
  };
}
