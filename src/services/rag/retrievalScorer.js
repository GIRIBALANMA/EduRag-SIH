// EduRAG Candidate Scoring & Answer Span Extractor (retrievalScorer.js)
// Implements Stage 3 (Retrieval) and Stage 4 (Answer Extraction)

import { cachedStem, normalizeBigO } from "./queryParser.js";

export const INTENT_CONTENT_TYPE_MAP = {
  definition: ["definition", "DEFINITION"],
  complexity: ["complexity_analysis", "COMPLEXITY_ANALYSIS", "formula", "FORMULA"],
  example: ["example", "EXAMPLE"],
  procedure: ["algorithm_steps", "ALGORITHM_STEPS", "explanation", "EXPLANATION"],
  comparison: ["comparison_table", "COMPARISON_TABLE"],
  practice: ["question", "QUESTION_MCQ", "question_mcq", "exercise", "EXERCISE"],
  general: [],
};

export function countOccurrences(stemmedToken, text) {
  const re = new RegExp(`\\b${stemmedToken}\\w*\\b`, "gi");
  return (text.match(re) || []).length;
}

export function scoreChunk(chunk, queryObj) {
  const keywordsStr = Array.isArray(chunk.keywords) ? chunk.keywords.join(" ") : "";
  const headerStr = [
    chunk.context_header || "",
    chunk.section || "",
    chunk.subsection || "",
    chunk.topic || "",
    chunk.full_path_display || "",
  ].join(" ");
  const fullText = chunk.text || "";
  const summaryStr = chunk.summary || "";
  const searchableText = `${headerStr} ${summaryStr} ${fullText} ${keywordsStr}`.toLowerCase();

  const stemmedKeywords = Array.isArray(chunk.keywords)
    ? chunk.keywords.map((kw) => cachedStem(kw.toLowerCase()))
    : [];

  const sectionStemmed = (chunk.section || "").toLowerCase().split(/\s+/).map(cachedStem).join(" ");
  const subsectionStemmed = (chunk.subsection || "").toLowerCase().split(/\s+/).map(cachedStem).join(" ");

  let s = 0;

  for (const phrase of queryObj.phrases) {
    if (
      keywordsStr.toLowerCase().includes(phrase) ||
      searchableText.includes(phrase)
    ) {
      s += 6.0;
    }
  }

  for (const notation of queryObj.bigoNormalized) {
    if (normalizeBigO(searchableText).includes(notation)) {
      s += 6.0;
    }
  }

  for (const token of queryObj.tokens) {
    if (stemmedKeywords.includes(token)) {
      s += 3.0;
    }
    if (sectionStemmed.includes(token) || subsectionStemmed.includes(token)) {
      s += 2.0;
    }
    const tf = countOccurrences(token, searchableText);
    s += 0.8 * (tf / (tf + 1.2));
  }

  for (const { term, weight } of queryObj.expandedTerms) {
    if (stemmedKeywords.includes(term) || searchableText.includes(term)) {
      s += 3.0 * weight;
    }
  }

  const topicLower = (chunk.topic || "").toLowerCase();
  const sectionLower = (chunk.section || "").toLowerCase();
  const rawQueryLower = queryObj.rawQuery.toLowerCase().replace(/^(what is|define|explain)\s+/i, "").trim();
  
  if (rawQueryLower && (topicLower.includes(rawQueryLower) || sectionLower.includes(rawQueryLower))) {
    s += 4.0;
  }

  const contentType = (chunk.content_type || "").toLowerCase();
  const matchingTypes = INTENT_CONTENT_TYPE_MAP[queryObj.intent] || [];
  if (matchingTypes.some((t) => t.toLowerCase() === contentType)) {
    s += queryObj.intent === "definition" ? 3.5 : 2.0;
  }

  if (queryObj.intent === "definition") {
    const isCodeSnippet = /\b(while\s+a\s*>|let\s+rec|a,\s*b,\s*c\s*:=|monochromatize)\b/i.test(fullText);
    if (isCodeSnippet) {
      s -= 3.0;
    }
  }

  return s;
}

const PROTECTED_ABBREVS = [
  "e.g.", "i.e.", "fig.", "eq.", "etc.", "vs.", "std.", "no.", "approx.",
  "ref.", "sec.", "vol.", "ed.",
];

export function splitIntoSentences(text) {
  if (!text) return [];

  let t = text;
  const placeholders = [];

  t = t.replace(/[OΘΩo]\s*\([^)]*\)/g, (match) => {
    const idx = placeholders.length;
    placeholders.push(match);
    return `__PH${idx}__`;
  });

  PROTECTED_ABBREVS.forEach((abbr, i) => {
    const escaped = abbr.replace(/\./g, "\\.");
    t = t.replace(new RegExp(escaped, "gi"), `__ABB${i}__`);
  });

  const parts = t
    .split(/(?<=[.!?])\s+(?=[A-Z\n])|(?<=[.!?])\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return parts.map((part) => {
    PROTECTED_ABBREVS.forEach((abbr, i) => {
      part = part.replace(new RegExp(`__ABB${i}__`, "g"), abbr);
    });
    placeholders.forEach((ph, i) => {
      part = part.replace(new RegExp(`__PH${i}__`, "g"), ph);
    });
    return part;
  });
}

export function scoreSentences(sentences, tokens) {
  return sentences
    .map((sentence, index) => {
      const sl = sentence.toLowerCase();
      let score = tokens.reduce((acc, t) => {
        const tf = countOccurrences(t, sl);
        return acc + tf;
      }, 0);
      return { sentence, score, index };
    })
    .sort((a, b) => b.score - a.score);
}

export function extractAnswerSpan(chunk, queryObj) {
  const sentences = splitIntoSentences(chunk.text || "");
  if (sentences.length === 0) return chunk.text || "";

  const scored = scoreSentences(sentences, queryObj.tokens);
  const best = scored[0];

  if (queryObj.intent === "procedure" || queryObj.intent === "comparison") {
    const i = best.index;
    const from = Math.max(0, i - 1);
    const to = Math.min(sentences.length - 1, i + 2);
    return sentences.slice(from, to + 1).join(" ");
  }

  const topTwo = scored.slice(0, 2).sort((a, b) => a.index - b.index);
  return topTwo.map((s) => s.sentence).join(" ");
}
