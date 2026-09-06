// EduRAG Custom Hook — Course State & Dataset Memory Synchronization (useCourseState.js)
import { useState, useEffect } from "react";
import { INITIAL_COURSES } from "../data/mockData";

export function useCourseState() {
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const [currentCourseId, setCurrentCourseId] = useState("cs101");

  const currentCourse = courses.find((c) => c.id === currentCourseId) || courses[0];

  useEffect(() => {
    fetch("/api/extractor/latest")
      .then((res) => res.json())
      .then((data) => {
        if (data.records && data.records.length > 0) {
          setCourses((prevCourses) =>
            prevCourses.map((c) => {
              const matchingRecs = data.records.filter((rec) => {
                if (!rec) return false;
                const recSub = (rec.subject_id || rec.textbook_source || "").toLowerCase();
                const courseId = c.id.toLowerCase();
                return courseId.includes("cs") || recSub.includes("computer") || recSub.includes("cs");
              });

              if (matchingRecs.length === 0) return c;

              const importedSources = matchingRecs.map((rec, idx) => ({
                id: rec.id || `s-extracted-${idx}`,
                citationNum: idx + 1,
                page: `pg. ${String(rec.page_start || 1).replace(/^pg\.?\s*/i, '')}`,
                book: rec.textbook_source || c.textbook,
                author: "Government Textbook Extraction",
                excerpt: rec.summary || rec.text,
                fullText: rec.text || rec.summary || "",
                summary: rec.summary || "",
                keywords: rec.keywords || [],
                generated_questions: rec.generated_questions || [],
                relevanceScore: 0.96,
                contextHeader: rec.context_header || rec.unit_name || "Unit 1 - Algorithmic Strategies"
              }));

              return {
                ...c,
                sources: importedSources,
                chunkCount: importedSources.length
              };
            })
          );
        }
      })
      .catch((err) => console.error("Failed to load latest dataset records:", err));
  }, []);

  const handleAddCourse = (newCourse) => {
    setCourses((prev) => [newCourse, ...prev]);
    setCurrentCourseId(newCourse.id);
  };

  const handleImportExtractorRecord = (importedData) => {
    const recordsArray = Array.isArray(importedData) ? importedData : [importedData];
    if (recordsArray.length === 0) return;

    setCourses((prevCourses) =>
      prevCourses.map((c) => {
        if (c.id === currentCourse.id) {
          const nextCitNum = (c.sources?.length || 0) + 1;
          const newSources = recordsArray.map((record, idx) => ({
            id: record.id || `s-extracted-${Date.now()}-${idx}`,
            citationNum: nextCitNum + idx,
            page: `pg. ${String(record.page_start || 1).replace(/^pg\.?\s*/i, '')}`,
            book: record.textbook_source || c.textbook,
            author: "Government Textbook Extraction",
            excerpt: record.summary || record.text,
            fullText: record.text || record.summary || "",
            summary: record.summary || "",
            keywords: record.keywords || [],
            generated_questions: record.generated_questions || [],
            relevanceScore: 0.96,
            contextHeader: record.context_header || record.unit_name || "Unit 1 - Algorithmic Strategies"
          }));

          const combined = [...(c.sources || [])];
          newSources.forEach((ns) => {
            if (!combined.some((s) => s.id === ns.id)) {
              combined.push(ns);
            }
          });

          return {
            ...c,
            sources: combined,
            chunkCount: combined.length
          };
        }
        return c;
      })
    );
  };

  const handleUndoLastImport = (extractedRecordIds = []) => {
    setCourses((prevCourses) =>
      prevCourses.map((c) => {
        if (c.id === currentCourse.id) {
          const filtered = c.sources.filter(
            (s) => !s.id.startsWith("s-extracted-") && (!extractedRecordIds.length || !extractedRecordIds.includes(s.id))
          );
          return { ...c, sources: filtered };
        }
        return c;
      })
    );
  };

  return {
    courses,
    setCourses,
    currentCourseId,
    setCurrentCourseId,
    currentCourse,
    handleAddCourse,
    handleImportExtractorRecord,
    handleUndoLastImport
  };
}
