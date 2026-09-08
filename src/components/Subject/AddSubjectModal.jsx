import React, { useState, useEffect } from "react";
import { PlusCircle, X } from "lucide-react";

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
      grade: "12",
      gradeLabel: "Class 12th",
      courseId: `course.${code.toLowerCase()}`,
      unitId: `u1-${code.toLowerCase()}`,
      title: title.trim(),
      code: code.trim().toUpperCase(),
      topic: topic.trim() || "Foundational Concepts & Principles",
      icon: "BookOpen",
      textbook: textbook.trim() || "NCERT Textbook & Primary Syllabus",
      pagesIndexed: Math.floor(Math.random() * 250) + 150,
      chunkCount: Math.floor(Math.random() * 1500) + 800,
      status: "Indexed",
      lastIndexed: "Just now",
      materials: [
        { id: `m-${Date.now()}`, title: `${title} Textbook PDF`, type: "textbook", pages: "1-200", size: "15.0 MB" }
      ],
      chapters: [
        { title: "Unit 1 — Course Introduction & Fundamentals", startPage: 1, endPage: 50, weightage: "6 Marks" },
        { title: "Unit 2 — Core Theoretical Principles", startPage: 51, endPage: 120, weightage: "8 Marks" }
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
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-xl overflow-hidden font-sans">
        <div className="flex justify-between items-center pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h3 id="add-subject-title" className="font-heading font-bold text-base text-slate-900 dark:text-white">
              Add New Subject & NCERT Book
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="py-4 space-y-3.5 text-xs">
          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">
              Subject Title <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Computer Science"
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">
                Subject Code <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g. CS-12"
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-xs font-mono font-bold text-slate-900 dark:text-white uppercase focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">
                Primary Focus Topic
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Python & SQL Data Structures"
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">
              NCERT Textbook Title
            </label>
            <input
              type="text"
              value={textbook}
              onChange={(e) => setTextbook(e.target.value)}
              placeholder="e.g. NCERT Computer Science with Python"
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary px-4 py-2 rounded-xl text-xs font-heading font-bold cursor-pointer"
            >
              Add Subject to Library
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
