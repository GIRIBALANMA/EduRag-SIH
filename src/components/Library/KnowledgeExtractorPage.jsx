import React, { useState } from "react";
import ExtractorHeader from "./Extractor/ExtractorHeader";
import PdfPageViewer from "./Extractor/PdfPageViewer";
import ModelSelectorStep from "./Extractor/ModelSelectorStep";
import ExtractionLogConsole from "./Extractor/ExtractionLogConsole";
import ExtractedRecordsTable from "./Extractor/ExtractedRecordsTable";

export default function KnowledgeExtractorPage({
  onImportToCourse,
  onNavigateToCourse
}) {
  const [step, setStep] = useState(1);
  const [startPage, setStartPage] = useState(42);
  const [endPage, setEndPage] = useState(48);
  const [extractionMode, setExtractionMode] = useState("concepts_definitions_questions");
  const [selectedModel, setSelectedModel] = useState("qwen2.5:3b");
  const [isRunning, setIsRunning] = useState(false);

  // Simulated live logs
  const [logs, setLogs] = useState([
    { time: "14:32:08", message: "PDF loaded into memory: Introduction_to_Computer_Science.pdf", type: "info" },
    { time: "14:32:09", message: "Target page selection validated: Pages 42–48 (7 total pages)", type: "info" },
    { time: "14:32:11", message: "Connecting to local Ollama inference server (http://localhost:11434)...", type: "info" },
    { time: "14:32:12", message: "Engine ready: qwen2.5:3b (quantization: q4_K_M)", type: "success" }
  ]);

  // Sample extracted records for review
  const [records, setRecords] = useState([
    {
      id: "rec-1",
      concept: "Binary Search",
      definition: "An efficient algorithm for finding an item from a sorted list by repeatedly dividing in half the portion of the list that could contain the item.",
      page: "Page 47",
      page_start: 47,
      type: "Algorithm",
      bloom_level: "Understand",
      confidenceScore: 0.96,
      textbook_source: "Introduction to Computer Science",
      unit_name: "Unit 2 — Algorithms"
    },
    {
      id: "rec-2",
      concept: "Logarithmic Complexity O(log n)",
      definition: "Asymptotic upper bound characterizing divide-and-conquer algorithms where the problem space reduces by a constant factor in each step.",
      page: "Page 48",
      page_start: 48,
      type: "Metric / Complexity",
      bloom_level: "Analyze",
      confidenceScore: 0.94,
      textbook_source: "Introduction to Computer Science",
      unit_name: "Unit 2 — Algorithms"
    },
    {
      id: "rec-3",
      concept: "Divide and Conquer",
      definition: "Algorithmic paradigm based on multi-branched recursion: repeatedly breaking down a problem into two or more sub-problems of the same or related type.",
      page: "Page 44",
      page_start: 44,
      type: "Paradigm",
      bloom_level: "Apply",
      confidenceScore: 0.91,
      textbook_source: "Introduction to Computer Science",
      unit_name: "Unit 2 — Algorithms"
    },
    {
      id: "rec-4",
      concept: "Search Space Prerequisite",
      definition: "Condition requiring that input elements maintain monotonic ascending or descending ordering for binary partitioning validity.",
      page: "Page 47",
      page_start: 47,
      type: "Pre-condition",
      bloom_level: "Evaluate",
      confidenceScore: 0.89,
      textbook_source: "Introduction to Computer Science",
      unit_name: "Unit 2 — Algorithms"
    }
  ]);

  const handleStartExtraction = () => {
    setIsRunning(true);
    setLogs((prev) => [
      ...prev,
      { time: "14:32:14", message: "Extracting raw text from pages 42 to 48...", type: "info" },
      { time: "14:32:16", message: "Detecting semantic entities, formulas, and terminology...", type: "info" }
    ]);

    setTimeout(() => {
      setLogs((prev) => [
        ...prev,
        { time: "14:32:18", message: "Enriching definitions with Bloom taxonomy classification...", type: "highlight" },
        { time: "14:32:20", message: "Generated 4 structured educational concept records with high confidence.", type: "success" },
        { time: "14:32:21", message: "Extraction complete. Ready for course import review.", type: "success" }
      ]);
      setIsRunning(false);
      setStep(4);
    }, 2000);
  };

  const handleImportRecords = (selectedRecords) => {
    if (onImportToCourse) {
      onImportToCourse(selectedRecords);
    }
    alert(`Successfully imported ${selectedRecords.length} structured records into course knowledge base!`);
    onNavigateToCourse();
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[var(--surface)] overflow-y-auto font-sans">
      {/* 14. Extractor Header */}
      <div className="px-8 py-6 border-b border-[var(--border)] bg-[var(--surface-soft)]/50 flex items-center justify-between flex-wrap gap-4 shrink-0">
        <div>
          <h1 className="font-sans font-bold text-2xl text-[var(--ink)] tracking-tight flex items-center gap-2.5">
            <span className="material-symbols-outlined text-2xl text-[var(--accent)]">
              auto_awesome
            </span>
            Knowledge Extractor Workstation
          </h1>
          <p className="text-xs text-[var(--muted)] mt-1">
            Extract structured educational knowledge, definitions, and questions from textbook PDFs.
          </p>
        </div>

        <button
          onClick={onNavigateToCourse}
          className="px-4 py-2 rounded-lg bg-[var(--surface)] hover:bg-[var(--surface-soft)] border border-[var(--border)] text-xs font-semibold text-[var(--ink)] transition-colors cursor-pointer"
        >
          Return to Course
        </button>
      </div>

      {/* 4-Step Stepper Header */}
      <ExtractorHeader
        currentStep={step}
        onStepChange={(s) => setStep(s)}
        isRunning={isRunning}
      />

      {/* Step Content Canvas */}
      <div className="flex-1 p-8 max-w-6xl w-full mx-auto space-y-6">
        {/* STEP 1: Select Pages */}
        {step === 1 && (
          <div className="space-y-6">
            <PdfPageViewer
              startPage={startPage}
              endPage={endPage}
              onStartPageChange={setStartPage}
              onEndPageChange={setEndPage}
              extractionMode={extractionMode}
              onModeChange={setExtractionMode}
            />

            <div className="flex justify-end pt-4 border-t border-[var(--border)]">
              <button
                onClick={() => setStep(2)}
                className="px-5 py-2.5 rounded-xl bg-[var(--ink)] hover:bg-[var(--ink-soft)] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Continue to Model Configuration</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Configure Models */}
        {step === 2 && (
          <div className="space-y-6">
            <ModelSelectorStep
              selectedModel={selectedModel}
              onSelectModel={setSelectedModel}
            />

            <div className="flex justify-between items-center pt-4 border-t border-[var(--border)]">
              <button
                onClick={() => setStep(1)}
                className="px-4 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--surface-soft)] text-xs font-semibold text-[var(--ink)] cursor-pointer"
              >
                Back to Pages
              </button>
              <button
                onClick={() => setStep(3)}
                className="px-5 py-2.5 rounded-xl bg-[var(--ink)] hover:bg-[var(--ink-soft)] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Proceed to Extraction</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Extract & Enrich (Live Log Console) */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="text-center max-w-lg mx-auto">
              <h3 className="font-semibold text-base text-[var(--ink)]">
                Execute AI Extraction Pipeline
              </h3>
              <p className="text-xs text-[var(--muted)] mt-1">
                The local model will process selected pages 42–48 using {selectedModel}.
              </p>
            </div>

            <ExtractionLogConsole logs={logs} isRunning={isRunning} />

            <div className="flex justify-between items-center pt-4 border-t border-[var(--border)]">
              <button
                onClick={() => setStep(2)}
                disabled={isRunning}
                className="px-4 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--surface-soft)] text-xs font-semibold text-[var(--ink)] cursor-pointer disabled:opacity-50"
              >
                Back to Models
              </button>

              <button
                onClick={handleStartExtraction}
                disabled={isRunning}
                className="px-6 py-2.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent)]/90 text-white text-xs font-semibold flex items-center gap-2 transition-all shadow-sm cursor-pointer disabled:opacity-50"
              >
                <span className={`material-symbols-outlined text-base ${isRunning ? "animate-spin" : ""}`}>
                  {isRunning ? "sync" : "play_arrow"}
                </span>
                <span>{isRunning ? "Running Extraction..." : "Start Extraction Pipeline"}</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Review & Import */}
        {step === 4 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-base text-[var(--ink)]">
                  Review Extracted Pedagogical Records
                </h3>
                <p className="text-xs text-[var(--muted)] mt-0.5">
                  Verify generated definitions and Bloom's levels before synchronizing into the active course store.
                </p>
              </div>

              <button
                onClick={() => setStep(1)}
                className="px-3 py-1.5 rounded-lg border border-[var(--border)] hover:bg-[var(--surface-soft)] text-xs font-medium text-[var(--ink)] cursor-pointer"
              >
                Extract Another Range
              </button>
            </div>

            <ExtractedRecordsTable
              records={records}
              onImportSelected={handleImportRecords}
              onNavigateToCourse={onNavigateToCourse}
            />
          </div>
        )}
      </div>
    </div>
  );
}
