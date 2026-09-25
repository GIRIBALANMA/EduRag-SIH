import React, { useState, useEffect } from "react";
import WorkstationHeader from "./WorkstationHeader";
import TextbookRangeStep from "./TextbookRangeStep";
import EngineSelectorStep from "./EngineSelectorStep";
import PipelineReviewStep from "./PipelineReviewStep";
import ExecutionResultsStep from "./ExecutionResultsStep";
import {
  SAMPLE_TEXTBOOKS,
  AVAILABLE_MODELS,
  INITIAL_EXTRACTED_RECORDS,
  SIMULATED_LOG_EVENTS
} from "../../data/extractorMockData";

export default function ExtractorApp() {
  const [step, setStep] = useState(1);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Form State
  const [textbooks] = useState(SAMPLE_TEXTBOOKS);
  const [selectedTextbook, setSelectedTextbook] = useState(SAMPLE_TEXTBOOKS[0]);
  const [startPage, setStartPage] = useState(31);
  const [endPage, setEndPage] = useState(44);
  const [extractionMode, setExtractionMode] = useState("concepts_definitions_questions");

  // Model State
  const [models] = useState(AVAILABLE_MODELS);
  const [selectedModel, setSelectedModel] = useState("qwen2.5:3b");

  // Pipeline Execution State
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState([
    { time: "00:00:01", message: "KB Extractor Workstation initialized (Standalone Frontend Mode).", type: "system" },
    { time: "00:00:02", message: "Ready to process textbook extraction jobs.", type: "info" }
  ]);
  const [records, setRecords] = useState(INITIAL_EXTRACTED_RECORDS);

  // Sync Dark Mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  // Launch pipeline (Pure frontend simulation)
  const handleLaunchPipeline = () => {
    setStep(4);
    setIsRunning(true);
    setProgress(5);

    const initialLog = {
      time: new Date().toLocaleTimeString(),
      message: `Starting extraction on ${selectedTextbook.title} (Pages ${startPage}–${endPage}) via ${selectedModel}...`,
      type: "system"
    };
    setLogs([initialLog]);

    // Schedule simulation events
    SIMULATED_LOG_EVENTS.forEach((ev, idx) => {
      setTimeout(() => {
        setLogs((prev) => [
          ...prev,
          {
            time: new Date().toLocaleTimeString(),
            message: ev.message,
            type: ev.type
          }
        ]);

        const calcProgress = Math.min(100, Math.round(((idx + 1) / SIMULATED_LOG_EVENTS.length) * 100));
        setProgress(calcProgress);

        if (idx === SIMULATED_LOG_EVENTS.length - 1) {
          setIsRunning(false);
          // Customize records based on subject
          setRecords(INITIAL_EXTRACTED_RECORDS.map((r) => ({
            ...r,
            textbook_source: selectedTextbook.title,
            page_start: startPage,
            page_end: Math.min(endPage, startPage + 2)
          })));
        }
      }, ev.delay);
    });
  };

  const handleReset = () => {
    setStep(1);
    setSelectedTextbook(SAMPLE_TEXTBOOKS[0]);
    setStartPage(31);
    setEndPage(44);
    setSelectedModel("qwen2.5:3b");
    setIsRunning(false);
    setProgress(0);
  };

  const selectedModelObj = models.find((m) => m.id === selectedModel) || models[0];

  return (
    <div className="flex flex-col h-screen w-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white font-sans overflow-hidden">
      {/* Persistent Header */}
      <WorkstationHeader
        step={step}
        setStep={setStep}
        isRunning={isRunning}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        onReset={handleReset}
      />

      {/* Main Content Stage */}
      <main className="flex-1 overflow-y-auto p-6 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* STEP 1: Textbook & Page Range */}
          {step === 1 && (
            <TextbookRangeStep
              textbooks={textbooks}
              selectedTextbook={selectedTextbook}
              onSelectTextbook={setSelectedTextbook}
              startPage={startPage}
              setStartPage={setStartPage}
              endPage={endPage}
              setEndPage={setEndPage}
              extractionMode={extractionMode}
              setExtractionMode={setExtractionMode}
              onNextStep={() => setStep(2)}
            />
          )}

          {/* STEP 2: Configure Inference Engine */}
          {step === 2 && (
            <EngineSelectorStep
              models={models}
              selectedModel={selectedModel}
              onSelectModel={setSelectedModel}
              onPrevStep={() => setStep(1)}
              onNextStep={() => setStep(3)}
            />
          )}

          {/* STEP 3: Review & Pre-Flight Checklist */}
          {step === 3 && (
            <PipelineReviewStep
              selectedTextbook={selectedTextbook}
              startPage={startPage}
              endPage={endPage}
              selectedModelObj={selectedModelObj}
              extractionMode={extractionMode}
              onPrevStep={() => setStep(2)}
              onLaunchPipeline={handleLaunchPipeline}
            />
          )}

          {/* STEP 4: Terminal Execution & Results */}
          {step === 4 && (
            <ExecutionResultsStep
              isRunning={isRunning}
              progress={progress}
              logs={logs}
              records={records}
              onResetToStep1={() => setStep(1)}
            />
          )}
        </div>
      </main>
    </div>
  );
}
