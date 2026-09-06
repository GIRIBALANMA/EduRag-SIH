import React, { useState, useEffect } from "react";

export default function AddSubjectModal({ isOpen, onClose, onAddCourse }) {
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("");
  const [topic, setTopic] = useState("");
  const [textbook, setTextbook] = useState("");

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !code.trim()) return;

    const newCourse = {
      id: `course-${Date.now()}`,
      courseId: `course.${code.toLowerCase()}`,
      unitId: `u1-${code.toLowerCase()}`,
      title: title.trim(),
      code: code.trim().toUpperCase(),
      topic: topic.trim() || "Foundational Concepts & Principles",
      icon: "school",
      textbook: textbook.trim() || "Course Textbook & Primary Syllabus",
      pagesIndexed: Math.floor(Math.random() * 250) + 150,
      chunkCount: Math.floor(Math.random() * 1500) + 800,
      status: "Indexed",
      lastIndexed: "Just now",
      chapters: [
        { title: "Unit 1 — Course Introduction & Fundamentals", startPage: 1, endPage: 50 },
        { title: "Unit 2 — Core Theoretical Principles", startPage: 51, endPage: 120 }
      ],
      messages: [
        {
          id: `m-init-${Date.now()}`,
          sender: "assistant",
          timestamp: "Just now",
          grounded: true,
          model: "qwen2.5:3b",
          text: `Welcome to **${title} (${code.toUpperCase()})**! I have indexed the course syllabus and reading materials for "${textbook || "Course Materials"}" [1]. How can I assist your study session today?`,
          citations: [{ id: 1, sourceId: "s-init", page: "1" }]
        }
      ],
      sources: [
        {
          id: "s-init",
          citationNum: 1,
          page: "Page 1",
          book: textbook.trim() || "Course Primary Syllabus",
          chapter: "Chapter 1 — Syllabus Overview",
          confidence: "high",
          verified: true,
          similarityScore: 0.99,
          excerpt: `Primary overview and core curriculum for ${title} (${code.toUpperCase()}). Grounded RAG index prepared for queries.`,
          fullText: `Primary overview and core curriculum for ${title} (${code.toUpperCase()}). Grounded RAG index prepared for queries.`
        }
      ]
    };

    onAddCourse(newCourse);
    setTitle("");
    setCode("");
    setTopic("");
    setTextbook("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 animate-entrance"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-subject-title"
    >
      <div className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl max-w-lg w-full p-6 shadow-2xl overflow-hidden font-sans">
        <div className="flex justify-between items-center pb-4 border-b border-[var(--border)]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-xl text-[var(--accent)]">
              add_circle
            </span>
            <h3 id="add-subject-title" className="font-semibold text-base text-[var(--ink)]">
              Add New Subject & Course
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)] transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="py-5 space-y-4 text-xs">
          <div>
            <label className="block text-[var(--ink-soft)] font-medium mb-1.5">
              Subject Title <span className="text-[var(--missing)]">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Computer Science"
              className="w-full bg-[var(--surface-soft)] border border-[var(--border)] rounded-lg p-2.5 text-xs text-[var(--ink)] focus:outline-none focus:ring-1 focus:ring-[var(--verified)]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[var(--ink-soft)] font-medium mb-1.5">
                Course Code <span className="text-[var(--missing)]">*</span>
              </label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g. CS101"
                className="w-full bg-[var(--surface-soft)] border border-[var(--border)] rounded-lg p-2.5 text-xs font-mono font-bold text-[var(--ink)] uppercase focus:outline-none focus:ring-1 focus:ring-[var(--verified)]"
              />
            </div>
            <div>
              <label className="block text-[var(--ink-soft)] font-medium mb-1.5">
                Primary Topic
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Data Structures"
                className="w-full bg-[var(--surface-soft)] border border-[var(--border)] rounded-lg p-2.5 text-xs text-[var(--ink)] focus:outline-none focus:ring-1 focus:ring-[var(--verified)]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[var(--ink-soft)] font-medium mb-1.5">
              Textbook Name
            </label>
            <input
              type="text"
              value={textbook}
              onChange={(e) => setTextbook(e.target.value)}
              placeholder="e.g. Introduction to Computer Science"
              className="w-full bg-[var(--surface-soft)] border border-[var(--border)] rounded-lg p-2.5 text-xs text-[var(--ink)] focus:outline-none focus:ring-1 focus:ring-[var(--verified)]"
            />
          </div>

          <div className="pt-4 border-t border-[var(--border)] flex justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-[var(--border)] hover:bg-[var(--surface-soft)] text-xs font-semibold text-[var(--ink)] transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent)]/90 text-white text-xs font-semibold transition-colors cursor-pointer shadow-xs"
            >
              Create Subject
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
