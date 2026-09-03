import React, { useState } from "react";

export default function AddSubjectModal({ isOpen, onClose, onAddCourse }) {
  const [title, setTitle] = useState("");
  const [code, setCode] = useState("");
  const [topic, setTopic] = useState("");
  const [textbook, setTextbook] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !code.trim()) return;

    const newCourse = {
      id: `course-${Date.now()}`,
      title: title.trim(),
      code: code.trim().toUpperCase(),
      topic: topic.trim() || "General Introduction & Foundational Concepts",
      icon: "school",
      textbook: textbook.trim() || "Course Reading Materials & Notes",
      pagesIndexed: Math.floor(Math.random() * 300) + 150,
      chunkCount: Math.floor(Math.random() * 1000) + 500,
      messages: [
        {
          id: `m-init-${Date.now()}`,
          sender: "assistant",
          timestamp: "Just now",
          grounded: true,
          text: `Welcome to ${title} (${code})! I have indexed the course syllabus and reading materials [1]. How can I assist your study session today?`,
          citations: [
            { id: 1, sourceId: "s-init", page: 1 }
          ]
        }
      ],
      sources: [
        {
          id: "s-init",
          citationNum: 1,
          page: "pg. 1",
          book: textbook.trim() || "Course Primary Syllabus",
          author: "Faculty Instructors",
          excerpt: `Primary overview and core concepts for ${title} (${code}). Grounded RAG index ready for queries.`,
          relevanceScore: 0.99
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
    <div className="fixed inset-0 bg-primary/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-surface-high-contrast border border-line-border rounded-xl shadow-xl max-w-lg w-full p-6 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center pb-4 border-b border-line-border">
          <h3 className="font-fraunces text-xl font-semibold text-primary flex items-center gap-2">
            <span className="material-symbols-outlined text-amber-deep">post_add</span>
            Enroll New Subject
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 text-slate hover:text-primary hover:bg-surface-container rounded-lg transition-colors"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="py-5 flex flex-col gap-4">
          <div>
            <label className="block font-mono text-xs font-semibold text-primary mb-1">
              Course Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Distributed Systems & Consensus"
              className="w-full px-3 py-2 bg-ivory-dim/40 border border-line-border rounded-lg text-sm text-primary font-inter focus:outline-none focus:border-amber-deep"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-xs font-semibold text-primary mb-1">
                Course Code *
              </label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g. CS-504"
                className="w-full px-3 py-2 bg-ivory-dim/40 border border-line-border rounded-lg text-sm text-primary font-inter focus:outline-none focus:border-amber-deep"
              />
            </div>
            <div>
              <label className="block font-mono text-xs font-semibold text-primary mb-1">
                Initial Topic
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. Raft Protocol"
                className="w-full px-3 py-2 bg-ivory-dim/40 border border-line-border rounded-lg text-sm text-primary font-inter focus:outline-none focus:border-amber-deep"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono text-xs font-semibold text-primary mb-1">
              Primary Textbook / PDF Source Name
            </label>
            <input
              type="text"
              value={textbook}
              onChange={(e) => setTextbook(e.target.value)}
              placeholder="e.g. Principles of Computer System Design"
              className="w-full px-3 py-2 bg-ivory-dim/40 border border-line-border rounded-lg text-sm text-primary font-inter focus:outline-none focus:border-amber-deep"
            />
          </div>

          <div className="border border-dashed border-slate-light/60 rounded-lg p-4 bg-ivory-dim/30 flex flex-col items-center justify-center text-center cursor-pointer hover:border-amber-deep transition-colors">
            <span className="material-symbols-outlined text-3xl text-amber-deep mb-1">
              cloud_upload
            </span>
            <p className="font-mono text-xs text-primary font-semibold">
              Drop Course Syllabus or PDF Textbook here
            </p>
            <p className="font-inter text-[11px] text-slate mt-0.5">
              Supports PDF, EPUB, LaTeX, Markdown (Max 100MB)
            </p>
          </div>

          <div className="pt-3 border-t border-line-border flex justify-end gap-3 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 font-mono text-xs font-semibold text-slate hover:bg-surface-container rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 font-mono text-xs font-semibold bg-primary text-on-primary hover:bg-primary-container rounded-lg transition-colors shadow-xs"
            >
              Enroll & Index Course
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
