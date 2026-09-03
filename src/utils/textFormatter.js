/**
 * EduRAG Sentence Text Formatter & Beautifier (textFormatter.js)
 * 
 * Cleans messy LLM/RAG outputs by:
 * 1. Stripping unwanted LaTeX symbol escapes: \\(a\\) -> a, \\(b\\) -> b
 * 2. Deduplicating & cleaning citation chips: Removes leading [1], consolidates trailing [1]
 * 3. Cleaning awkward mid-word bolding: **Chromeland** -> Chromeland (if awkward) or clean bolding
 * 4. Fixing whitespace, punctuation, and typography
 */

export function beautifyRagText(rawText = "") {
  if (!rawText || typeof rawText !== "string") return "";

  let cleaned = rawText;

  // 1. Remove unwanted LaTeX inline math delimiters: \(a\) -> a, \(x\) -> x
  cleaned = cleaned.replace(/\\\(\s*([A-Za-z0-9_+\-*\/=,.]+)\s*\\\)/g, "$1");
  cleaned = cleaned.replace(/\\\[\s*(.*?)\s*\\\]/gs, "$1");
  cleaned = cleaned.replace(/\\\(/g, "").replace(/\\\)/g, "");

  // 2. Remove duplicate / leading citation chips at the start of response or lines
  // e.g. "[1] Chameleons of..." -> "Chameleons of..."
  cleaned = cleaned.replace(/^(?:\s*\[\d+\])+\s*/gm, "");
  cleaned = cleaned.replace(/^(?:\s*\(\d+\))+\s*/gm, "");

  // 3. Remove inline citation chips placed before punctuation: "word [1]." -> "word. [1]"
  cleaned = cleaned.replace(/\s*\[(\d+)\]\s*([.,;!?])/g, "$2 [$1]");

  // 4. Deduplicate multiple identical citation chips: "[1] [1]" -> "[1]"
  cleaned = cleaned.replace(/(\[\d+\])\s*\1+/g, "$1");

  // 5. Clean up awkward mid-word or floating bolding: e.g., "Chameleons of **Chromeland** problem" -> clean bolding
  cleaned = cleaned.replace(/([A-Za-z0-9])\*\*\s*([A-Za-z0-9_]+)\s*\*\*/g, "$1 **$2**");

  // 6. Normalize multiple spaces and weird empty line runs
  cleaned = cleaned.replace(/[ \t]+/g, " ");
  cleaned = cleaned.replace(/\n{3,}/g, "\n\n");

  // 7. Ensure clean sentence end spacing before citation chip
  cleaned = cleaned.replace(/\s+([.,;!?])/g, "$1");

  return cleaned.trim();
}
