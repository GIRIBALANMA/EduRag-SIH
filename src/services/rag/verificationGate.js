// EduRAG Stage 7 Verification Gate (verificationGate.js)
// Verifies that output claims are supported by retrieved source chunks

import { levenshtein, normalizeBigO, parseQuery } from "./queryParser.js";
import { splitIntoSentences } from "./retrievalScorer.js";

export function normalizeForVerify(text) {
  return text
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/[.!?,;:]+$/, "")
    .replace(/[OΘΩo]\s*\([^)]*\)/g, (m) => normalizeBigO(m))
    .trim();
}

export function similarity(a, b) {
  const na = normalizeForVerify(a);
  const nb = normalizeForVerify(b);
  if (na === nb) return 1;
  const maxLen = Math.max(na.length, nb.length);
  if (maxLen === 0) return 1;
  const dist = levenshtein(na, nb);
  return 1 - dist / maxLen;
}

export function verifyAnswer(answerText, sourceChunks) {
  const sentences = splitIntoSentences(answerText).filter((s) => s.length > 20);
  if (sentences.length === 0) return { verified: true };

  for (const sentence of sentences) {
    let bestSim = 0;
    for (const chunk of sourceChunks) {
      const chunkSentences = splitIntoSentences(chunk.text || "");
      for (const cs of chunkSentences) {
        const sim = similarity(sentence, cs);
        if (sim > bestSim) bestSim = sim;
        if (bestSim >= 0.95) break;
      }
      if (bestSim >= 0.95) break;
    }
    if (bestSim < 0.95) {
      return { verified: false, reason: "unsupported_span", failedSentence: sentence };
    }
  }
  return { verified: true };
}

export function deriveConfidence(topCandidate, queryObj) {
  if (!topCandidate) return "not_found";
  const hasPhrase = queryObj.phrases.length > 0 &&
    queryObj.phrases.some((ph) => {
      const kw = Array.isArray(topCandidate.keywords) ? topCandidate.keywords.join(" ").toLowerCase() : "";
      return (topCandidate.text || "").toLowerCase().includes(ph) || kw.includes(ph);
    });
  if (hasPhrase) return "high";
  return "partial";
}
