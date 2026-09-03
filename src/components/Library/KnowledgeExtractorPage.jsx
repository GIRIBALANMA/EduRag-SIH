import React, { useState, useEffect, useRef } from "react";
import ExtractorHeader from "./Extractor/ExtractorHeader";
import PdfPageViewer from "./Extractor/PdfPageViewer";
import ModelSelectorStep from "./Extractor/ModelSelectorStep";
import ExtractionLogConsole from "./Extractor/ExtractionLogConsole";
import ExtractedRecordsTable from "./Extractor/ExtractedRecordsTable";

export default function KnowledgeExtractorPage({ onImportToCourse, onUndoLastImport, onNavigateToCourse }) {
  const [step, setStep] = useState(1);

  // Form State
  const [subjects, setSubjects] = useState([]);
  const [selectedSubjectId, setSelectedSubjectId] = useState("computer_science");
  const [startPage, setStartPage] = useState(53);
  const [endPage, setEndPage] = useState(70);
  const [models, setModels] = useState([]);
  const [selectedModel, setSelectedModel] = useState("qwen2.5:3b");

  // Book Reader & Page Traversal State
  const [previewPage, setPreviewPage] = useState(1);
  const [previewMode, setPreviewMode] = useState("rendered"); // "rendered" | "embed"
  const [pageTextSnippet, setPageTextSnippet] = useState("");
  const [isLoadingPageText, setIsLoadingPageText] = useState(false);

  // Execution State
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState([]);
  const [results, setResults] = useState(null);
  const [activeResultRecord, setActiveResultRecord] = useState(null);

  const iframeRef = useRef(null);
  const consoleEndRef = useRef(null);

  // Sync iframe messaging
  useEffect(() => {
    const handleMessage = (evt) => {
      if (evt.data && evt.data.type === "PDF_PAGE_CHANGE") {
        const syncedPage = parseInt(evt.data.page);
        if (syncedPage && !isNaN(syncedPage)) {
          setPreviewPage(syncedPage);
        }
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  // Fetch subjects & models on mount
  useEffect(() => {
    fetch("/api/extractor/subjects")
      .then((res) => res.json())
      .then((data) => {
        if (data.subjects && data.subjects.length > 0) {
          setSubjects(data.subjects);
        }
      })
      .catch((err) => console.error("Failed to fetch subjects:", err));

    fetch("/api/ollama/models")
      .then((res) => res.json())
      .then((data) => {
        if (data.models && data.models.length > 0) {
          const formatted = data.models.map((m) => {
            if (typeof m === "string") {
              return {
                name: m,
                size: m.includes("3b") ? "1.9 GB" : m.includes("1.5b") ? "1.1 GB" : "Local Model",
                description: m.includes("qwen")
                  ? "Balanced local inference engine for state board educational texts."
                  : "Deep reasoning model for detailed conceptual breakdown."
              };
            }
            return m;
          });
          setModels(formatted);
          setSelectedModel(formatted[0].name);
        } else {
          setModels([
            { name: "qwen2.5:3b", size: "1.9 GB", description: "Balanced local inference engine for state board educational texts." },
            { name: "deepseek-r1:1.5b", size: "1.1 GB", description: "Deep reasoning model for detailed conceptual breakdown." }
          ]);
        }
      })
      .catch(() => {
        setModels([
          { name: "qwen2.5:3b", size: "1.9 GB", description: "Balanced local inference engine for state board educational texts." },
          { name: "deepseek-r1:1.5b", size: "1.1 GB", description: "Deep reasoning model for detailed conceptual breakdown." }
        ]);
      });

    fetch("/api/extractor/latest")
      .then((res) => res.json())
      .then((data) => {
        if (data.records && data.records.length > 0) {
          setResults(data.records);
          setActiveResultRecord(data.records[0]);
        }
      })
      .catch(() => {});
  }, []);

  const currentSubject = subjects.find((s) => s.id === selectedSubjectId) || subjects[0] || {
    id: "computer_science",
    name: "Computer Science (Class 12)",
    pdf: "edurag-dataset/raw/computer_science/Class_12_Computer_Science.pdf",
    totalPages: 360,
    chapters: [
      { title: "Unit 1 - Algorithmic Strategies", startPage: 31, endPage: 44 },
      { title: "Unit 2 - Python Variables & Operators", startPage: 53, endPage: 70 }
    ]
  };

  const handleSubjectChange = (subjectId) => {
    setSelectedSubjectId(subjectId);
    const sub = subjects.find((s) => s.id === subjectId);
    if (sub && sub.chapters && sub.chapters.length > 0) {
      const firstCh = sub.chapters[0];
      setStartPage(firstCh.startPage);
      setEndPage(firstCh.endPage);
      setPreviewPage(firstCh.startPage);
    }
  };

  // SSE Stream Listener
  useEffect(() => {
    const eventSource = new EventSource("/api/extractor/stream");

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.log) {
          setLogs((prev) => [...prev, data.log]);
        }
        if (data.progress !== undefined) {
          setProgress(data.progress);
        }
        if (data.records) {
          setResults(data.records);
          setActiveResultRecord(data.records[0]);
          setIsRunning(false);
          setStep(4);
        }
      } catch (e) {
        console.error("SSE parse error:", e);
      }
    };

    return () => eventSource.close();
  }, []);

  // Launch pipeline API call
  const handleStartExtraction = () => {
    setIsRunning(true);
    setStep(4);
    setProgress(5);
    setLogs(["[SYSTEM] Initializing EduRAG Textbook Extraction Pipeline...", `[CONFIG] Subject: ${currentSubject.name}`, `[CONFIG] Pages: ${startPage} - ${endPage}`, `[CONFIG] Model: ${selectedModel}`]);

    fetch("/api/extractor/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        pdf: currentSubject.pdf || currentSubject.pdfPath || "edurag-dataset/raw/computer_science/Class_12_Computer_Science.pdf",
        startPage: parseInt(startPage),
        endPage: parseInt(endPage),
        model: selectedModel
      })
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setLogs((prev) => [...prev, `[ERROR] ${data.error}`]);
          setIsRunning(false);
        }
      })
      .catch((err) => {
        setLogs((prev) => [...prev, `[ERROR] Failed to connect to server: ${err.message}`]);
        setIsRunning(false);
      });
  };

  return (
    <div className="w-full h-full bg-surface-high-contrast dark:bg-tertiary flex flex-col overflow-hidden text-slate-800 dark:text-slate-100">
      <ExtractorHeader
        step={step}
        setStep={setStep}
        isRunning={isRunning}
        onNavigateToCourse={onNavigateToCourse}
      />

      <div className="flex-grow overflow-y-auto p-8 space-y-8">
        {/* STEP 1: Book & Range Selection */}
        {step === 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-200">
            {/* Form Controls & Auto Page Detect Templates Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-surface-container-lowest/60 dark:bg-tertiary-container border border-line-border dark:border-outline-variant rounded-2xl p-6 shadow-xs space-y-5">
                <div>
                  <label className="block font-mono text-xs font-bold text-primary dark:text-on-primary uppercase tracking-wider mb-2">
                    1. Select State Board Textbook
                  </label>
                  <select
                    value={selectedSubjectId}
                    onChange={(e) => handleSubjectChange(e.target.value)}
                    className="w-full bg-surface-high-contrast dark:bg-tertiary border border-line-border dark:border-outline-variant rounded-xl p-3 font-mono text-xs text-primary dark:text-on-primary font-bold focus:outline-none focus:ring-1 focus:ring-amber-deep"
                  >
                    {subjects.map((sub) => (
                      <option key={sub.id} value={sub.id}>
                        {sub.name} ({sub.totalPages} Pages)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Page Inputs */}
                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-line-border/40">
                  <div>
                    <label className="block font-mono text-xs font-semibold text-primary dark:text-on-primary mb-1">
                      Start Page
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={currentSubject.totalPages}
                      value={startPage}
                      onChange={(e) => setStartPage(Number(e.target.value))}
                      className="w-full bg-surface-high-contrast dark:bg-tertiary border border-line-border dark:border-outline-variant rounded-xl p-2.5 font-mono text-xs text-primary dark:text-on-primary font-bold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs font-semibold text-primary dark:text-on-primary mb-1">
                      End Page
                    </label>
                    <input
                      type="number"
                      min={startPage}
                      max={currentSubject.totalPages}
                      value={endPage}
                      onChange={(e) => setEndPage(Number(e.target.value))}
                      className="w-full bg-surface-high-contrast dark:bg-tertiary border border-line-border dark:border-outline-variant rounded-xl p-2.5 font-mono text-xs text-primary dark:text-on-primary font-bold focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  onClick={() => setStep(2)}
                  className="w-full py-3 bg-amber-deep hover:bg-amber-600 text-white font-mono text-xs font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Continue to Model Selection (Step 2)</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>

            {/* Document Reader Previewer Column */}
            <div className="lg:col-span-7">
              <PdfPageViewer
                currentSubject={currentSubject}
                previewPage={previewPage}
                setPreviewPage={setPreviewPage}
                previewMode={previewMode}
                setPreviewMode={setPreviewMode}
                pageTextSnippet={pageTextSnippet}
                isLoadingPageText={isLoadingPageText}
                iframeRef={iframeRef}
              />
            </div>
          </div>
        )}

        {/* STEP 2: Model Selection */}
        {step === 2 && (
          <div className="space-y-6">
            <ModelSelectorStep
              models={models}
              selectedModel={selectedModel}
              setSelectedModel={setSelectedModel}
            />

            <div className="flex justify-between items-center pt-6 border-t border-line-border/40">
              <button
                onClick={() => setStep(1)}
                className="px-5 py-2.5 font-mono text-xs font-bold text-slate hover:bg-surface-container rounded-xl transition-all"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="px-6 py-2.5 bg-amber-deep hover:bg-amber-600 text-white font-mono text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-2"
              >
                <span>Review & Confirm Config</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Review & Launch */}
        {step === 3 && (
          <div className="max-w-2xl mx-auto space-y-6 bg-surface-container-lowest/60 dark:bg-tertiary-container p-8 rounded-2xl border border-line-border dark:border-outline-variant shadow-lg animate-in fade-in duration-200">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-amber-deep/15 text-amber-deep flex items-center justify-center mx-auto mb-2">
                <span className="material-symbols-outlined text-3xl">task</span>
              </div>
              <h3 className="font-fraunces text-2xl font-bold text-primary dark:text-on-primary">
                Review Extraction Pipeline Job
              </h3>
              <p className="font-mono text-xs text-slate dark:text-slate-light">
                Ready to execute local LLM text extraction and vector chunk generation.
              </p>
            </div>

            <div className="space-y-3 bg-surface-high-contrast dark:bg-tertiary p-5 rounded-xl border border-line-border/40 font-mono text-xs">
              <div className="flex justify-between py-2 border-b border-line-border/30">
                <span className="text-slate">Textbook:</span>
                <span className="font-bold text-primary dark:text-on-primary">{currentSubject.name}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-line-border/30">
                <span className="text-slate">Page Range:</span>
                <span className="font-bold text-amber-deep">Pages {startPage} to {endPage} ({endPage - startPage + 1} pages)</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate">Local Ollama Model:</span>
                <span className="font-bold text-emerald-500">{selectedModel}</span>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                onClick={() => setStep(2)}
                className="flex-1 py-3 font-mono text-xs font-bold text-slate bg-surface-container-high dark:bg-tertiary hover:bg-slate-700 rounded-xl transition-all"
              >
                Back
              </button>
              <button
                onClick={handleStartExtraction}
                className="flex-2 py-3 bg-amber-deep hover:bg-amber-600 text-white font-mono text-xs font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-base">bolt</span>
                <span>Launch Extraction Pipeline</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Live Terminal Logs & Extracted Results */}
        {step === 4 && (
          <div className="space-y-8">
            <ExtractionLogConsole
              isRunning={isRunning}
              progress={progress}
              logs={logs}
              consoleEndRef={consoleEndRef}
            />

            <ExtractedRecordsTable
              results={results}
              activeResultRecord={activeResultRecord}
              setActiveResultRecord={setActiveResultRecord}
              onImportToCourse={onImportToCourse}
              onUndoLastImport={onUndoLastImport}
            />
          </div>
        )}
      </div>
    </div>
  );
}
