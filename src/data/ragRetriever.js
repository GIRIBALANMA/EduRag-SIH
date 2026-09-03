// EduRAG Query Pipeline — ragRetriever.js
// Implements the 7-stage pipeline specified in New_Architecture.md
// Modularized into src/services/rag/ (queryParser, retrievalScorer, verificationGate)

import { parseQuery, parseQuery as debugParseQuery, PHRASES } from "../services/rag/queryParser.js";
export { debugParseQuery };
import { scoreChunk, extractAnswerSpan } from "../services/rag/retrievalScorer.js";
import { verifyAnswer, deriveConfidence } from "../services/rag/verificationGate.js";
import { SEED_CHUNKS } from "./seedDataset.js";

let DYNAMIC_EXTRACTED_STORE = [...SEED_CHUNKS];
let LOCAL_VOCABULARY = new Set();

SEED_CHUNKS.forEach((chunk) => {
  if (Array.isArray(chunk.keywords)) {
    chunk.keywords.forEach((kw) => {
      kw.toLowerCase().split(/\s+/).forEach((w) => LOCAL_VOCABULARY.add(w));
    });
  }
  if (chunk.section) chunk.section.toLowerCase().split(/\s+/).forEach((w) => LOCAL_VOCABULARY.add(w));
  if (chunk.subsection) chunk.subsection.toLowerCase().split(/\s+/).forEach((w) => LOCAL_VOCABULARY.add(w));
});

export function registerExtractedChunks(chunks = []) {
  if (!Array.isArray(chunks)) return;
  chunks.forEach((chunk) => {
    if (!DYNAMIC_EXTRACTED_STORE.some((c) => c.id === chunk.id)) {
      DYNAMIC_EXTRACTED_STORE.push(chunk);
      if (Array.isArray(chunk.keywords)) {
        chunk.keywords.forEach((kw) => {
          kw.toLowerCase().split(/\s+/).forEach((w) => LOCAL_VOCABULARY.add(w));
        });
      }
      if (chunk.section) chunk.section.toLowerCase().split(/\s+/).forEach((w) => LOCAL_VOCABULARY.add(w));
      if (chunk.subsection) chunk.subsection.toLowerCase().split(/\s+/).forEach((w) => LOCAL_VOCABULARY.add(w));
    }
  });
}

const ABSOLUTE_FLOOR = 2.0;

export function queryVectorStore(query, topK = 3, activeCourseSources = [], inputPayload = {}) {
  if (!query || !query.trim()) return [];
  if (query.trim().length > 500) {
    return [{
      id: "sys-cap",
      text: "Query exceeds 500 character limit. Please shorten your question.",
      confidence: "not_found",
      verified: false,
      relevanceScore: 0,
      rawScore: 0,
      keywords: [],
    }];
  }

  const { courseId, unitId } = inputPayload;
  const sourcePool = [...DYNAMIC_EXTRACTED_STORE];

  if (activeCourseSources && activeCourseSources.length > 0) {
    activeCourseSources.forEach((src) => {
      if (!sourcePool.some((c) => c.id === src.id)) {
        sourcePool.push({
          id: src.id,
          courseId: src.courseId || courseId || null,
          unitId: src.unitId || unitId || null,
          subject: src.book || "Textbook",
          context_header: src.contextHeader || src.book,
          full_path_display: src.full_path_display || src.contextHeader || src.book,
          section: src.contextHeader || src.book,
          subsection: null,
          topic: src.contextHeader || src.book,
          content_type: src.content_type || "explanation",
          text: src.fullText || src.excerpt || "",
          summary: src.summary || src.excerpt || "",
          keywords: Array.isArray(src.keywords) && src.keywords.length > 0
            ? src.keywords
            : (src.excerpt || "").split(/\W+/).filter((w) => w.length > 3),
          generated_questions: src.generated_questions || [],
          page_start: src.page || "1",
          page_number: parseInt(String(src.page || "1").replace(/[^0-9]/g, "")) || 1,
        });
      }
    });
  }

  const filteredPool = (courseId || unitId)
    ? sourcePool.filter((chunk) => {
        if (courseId && chunk.courseId && chunk.courseId !== courseId) return false;
        if (unitId && chunk.unitId && chunk.unitId !== unitId) return false;
        return true;
      })
    : sourcePool;

  if (filteredPool.length === 0) {
    return [];
  }

  const vocabulary = new Set(LOCAL_VOCABULARY);
  filteredPool.forEach((chunk) => {
    if (Array.isArray(chunk.keywords)) {
      chunk.keywords.forEach((kw) =>
        kw.toLowerCase().split(/\s+/).forEach((w) => vocabulary.add(w))
      );
    }
    if (chunk.section) chunk.section.toLowerCase().split(/\s+/).forEach((w) => vocabulary.add(w));
  });
  PHRASES.forEach((ph) => ph.split(/\s+/).forEach((w) => vocabulary.add(w)));

  const queryObj = parseQuery(query, vocabulary);

  if (queryObj.intent === "practice") {
    const practiceChunks = filteredPool.filter((c) =>
      ["question", "question_mcq", "QUESTION_MCQ", "exercise", "EXERCISE"].includes(
        (c.content_type || "").toLowerCase()
      )
    );
    if (practiceChunks.length > 0) {
      return practiceChunks.slice(0, topK).map((c) => ({
        ...c,
        rawScore: 10,
        relevanceScore: 0.95,
        confidence: "high",
        verified: true,
        answerText: c.text,
        isPracticeItem: true,
      }));
    }
  }

  const scored = filteredPool.map((chunk) => ({
    ...chunk,
    rawScore: scoreChunk(chunk, queryObj),
  }));

  const candidates = scored
    .filter((c) => c.rawScore > 0)
    .sort((a, b) => {
      if (b.rawScore === a.rawScore) return (a.id || "").localeCompare(b.id || "");
      return b.rawScore - a.rawScore;
    })
    .slice(0, 10);

  if (candidates.length === 0) return [];
  const topScore = candidates[0].rawScore;
  const dynamicThreshold = Math.max(topScore * 0.65, ABSOLUTE_FLOOR);
  const passing = candidates.filter((c) => c.rawScore >= dynamicThreshold);

  if (passing.length === 0) return [];

  const toReturn = queryObj.intent === "comparison"
    ? passing.slice(0, Math.min(2, passing.length))
    : passing.slice(0, topK);

  const seenIds = new Set();
  const deduplicated = toReturn.filter((c) => {
    if (!c.id || seenIds.has(c.id)) return false;
    seenIds.add(c.id);
    return true;
  });

  return deduplicated.map((chunk) => {
    const answerText = extractAnswerSpan(chunk, queryObj);
    const verificationResult = verifyAnswer(answerText, [chunk]);
    const verified = verificationResult.verified;
    const rawConfidence = deriveConfidence(chunk, queryObj);
    const confidence = verified ? rawConfidence : "not_found";

    const relevanceScore = parseFloat(
      Math.min(0.99, 0.50 + (chunk.rawScore / (topScore * 2))).toFixed(2)
    );

    const rawPage = String(chunk.page_start || chunk.page || 1).replace(/^pg\.?\s*/i, "");

    return {
      ...chunk,
      rawScore: chunk.rawScore,
      relevanceScore,
      confidence,
      verified,
      answerText,
      page: `pg. ${rawPage}`,
      sectionTitle: chunk.section || chunk.context_header || "",
      fullPathDisplay: chunk.full_path_display || chunk.context_header || "",
      excerpt: answerText,
    };
  });
}
