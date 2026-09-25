import React, { useState, useMemo } from "react";
import {
  Search,
  Star,
  MoreVertical,
  ArrowLeft,
  Trash2,
  Bookmark,
  BookOpen,
  Sparkles,
  Check,
  X,
  ChevronDown,
  CheckSquare,
  Square,
  FolderInput,
  HelpCircle,
  ExternalLink
} from "lucide-react";
import {
  loadArchivedItems,
  saveArchivedItems,
  INITIAL_ARCHIVED_ITEMS
} from "../../data/archiveData";

export default function ArchivePage({
  onNavigateToCourse,
  onNavigateToLibrary,
  courses = []
}) {
  // ─── Data State ───
  const [items, setItems] = useState(() => loadArchivedItems());

  // ─── Navigation / Screen State ───
  // currentView: "list" | "detail"
  const [currentView, setCurrentView] = useState("list");
  const [selectedItemId, setSelectedItemId] = useState(null);

  // ─── Bulk Selection State (Screen 4) ───
  const [isBulkMode, setIsBulkMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState(new Set());

  // ─── Filters & Search (Screen 1) ───
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("recent"); // "recent" | "oldest" | "az" | "subject"
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [lessonFilter, setLessonFilter] = useState("all");
  const [starredOnly, setStarredOnly] = useState(false);

  // ─── Modals State ───
  // Delete modal (Screen 5): null | { type: "single", id: string, title: string, from: "list" | "detail" } | { type: "bulk", ids: string[] }
  const [deleteModalState, setDeleteModalState] = useState(null);

  // Move modal: null | { ids: string[] }
  const [moveModalState, setMoveModalState] = useState(null);
  const [targetSubject, setTargetSubject] = useState("");

  // Overflow menu active ID: string | null
  const [activeMenuId, setActiveMenuId] = useState(null);

  // Helper to persist updates
  const updateItems = (newItems) => {
    setItems(newItems);
    saveArchivedItems(newItems);
  };

  // ─── Active Item for Detail View (Screen 3) ───
  const activeItem = useMemo(() => {
    return items.find((it) => it.id === selectedItemId) || null;
  }, [items, selectedItemId]);

  // Available subjects for filtering and moving
  const availableSubjects = useMemo(() => {
    const list = Array.from(new Set(items.map((i) => i.subject).filter(Boolean)));
    if (courses && courses.length > 0) {
      courses.forEach((c) => {
        if (c.title && !list.includes(c.title)) list.push(c.title);
      });
    }
    return list;
  }, [items, courses]);

  // Available lessons for currently filtered subject
  const availableLessons = useMemo(() => {
    const subset = subjectFilter === "all" ? items : items.filter((i) => i.subject === subjectFilter);
    return Array.from(new Set(subset.map((i) => i.lesson).filter(Boolean)));
  }, [items, subjectFilter]);

  // ─── Star / Favorite Toggle ───
  const toggleStar = (id, e) => {
    if (e) e.stopPropagation();
    const updated = items.map((it) => {
      if (it.id === id) {
        return { ...it, isStarred: !it.isStarred };
      }
      return it;
    });
    updateItems(updated);
  };

  // ─── Filter & Sort Logic ───
  const filteredItems = useMemo(() => {
    let result = [...items];

    // Starred filter
    if (starredOnly) {
      result = result.filter((it) => it.isStarred);
    }

    // Subject filter
    if (subjectFilter !== "all") {
      result = result.filter((it) => it.subject === subjectFilter);
    }

    // Lesson filter
    if (lessonFilter !== "all") {
      result = result.filter((it) => it.lesson === lessonFilter);
    }

    // Search query (matches question, answer, subject, lesson)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (it) =>
          it.question.toLowerCase().includes(q) ||
          it.answer.toLowerCase().includes(q) ||
          it.subject.toLowerCase().includes(q) ||
          it.lesson.toLowerCase().includes(q)
      );
    }

    // Sort
    if (sortOption === "recent") {
      result.sort((a, b) => new Date(b.savedAt) - new Date(a.savedAt));
    } else if (sortOption === "oldest") {
      result.sort((a, b) => new Date(a.savedAt) - new Date(b.savedAt));
    } else if (sortOption === "az") {
      result.sort((a, b) => a.question.localeCompare(b.question));
    } else if (sortOption === "subject") {
      result.sort((a, b) => a.subject.localeCompare(b.subject));
    }

    return result;
  }, [items, starredOnly, subjectFilter, lessonFilter, searchQuery, sortOption]);

  // ─── Handlers ───
  const handleOpenDetail = (id) => {
    if (isBulkMode) {
      // In bulk mode, clicking row toggles checkbox
      toggleSelectRow(id);
      return;
    }
    setSelectedItemId(id);
    setCurrentView("detail");
    setActiveMenuId(null);
  };

  const handleBackToList = () => {
    setCurrentView("list");
  };

  const toggleSelectRow = (id, e) => {
    if (e) e.stopPropagation();
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleToggleSelectAll = () => {
    if (selectedIds.size === filteredItems.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredItems.map((it) => it.id)));
    }
  };

  const handleEnterBulkMode = () => {
    setIsBulkMode(true);
    setSelectedIds(new Set());
    setActiveMenuId(null);
  };

  const handleExitBulkMode = () => {
    setIsBulkMode(false);
    setSelectedIds(new Set());
  };

  // ─── Delete Actions ───
  const promptDeleteSingle = (item, from = "list", e) => {
    if (e) e.stopPropagation();
    setActiveMenuId(null);
    setDeleteModalState({
      type: "single",
      id: item.id,
      title: item.question,
      from
    });
  };

  const promptDeleteBulk = () => {
    if (selectedIds.size === 0) return;
    setDeleteModalState({
      type: "bulk",
      ids: Array.from(selectedIds)
    });
  };

  const confirmDelete = () => {
    if (!deleteModalState) return;

    if (deleteModalState.type === "single") {
      const remaining = items.filter((it) => it.id !== deleteModalState.id);
      updateItems(remaining);
      if (deleteModalState.from === "detail") {
        setCurrentView("list");
        setSelectedItemId(null);
      }
    } else if (deleteModalState.type === "bulk") {
      const deleteSet = new Set(deleteModalState.ids);
      const remaining = items.filter((it) => !deleteSet.has(it.id));
      updateItems(remaining);
      setSelectedIds(new Set());
      setIsBulkMode(false);
    }

    setDeleteModalState(null);
  };

  // ─── Move Actions ───
  const promptMoveSingle = (item, e) => {
    if (e) e.stopPropagation();
    setActiveMenuId(null);
    setTargetSubject(item.subject || availableSubjects[0] || "Physics");
    setMoveModalState({ ids: [item.id] });
  };

  const promptMoveBulk = () => {
    if (selectedIds.size === 0) return;
    setTargetSubject(availableSubjects[0] || "Physics");
    setMoveModalState({ ids: Array.from(selectedIds) });
  };

  const confirmMove = () => {
    if (!moveModalState || !targetSubject) return;
    const moveSet = new Set(moveModalState.ids);
    const updated = items.map((it) => {
      if (moveSet.has(it.id)) {
        return { ...it, subject: targetSubject };
      }
      return it;
    });
    updateItems(updated);
    setMoveModalState(null);
    if (isBulkMode) {
      setSelectedIds(new Set());
      setIsBulkMode(false);
    }
  };

  // Clear filters
  const handleClearFilters = () => {
    setSearchQuery("");
    setSubjectFilter("all");
    setLessonFilter("all");
    setStarredOnly(false);
  };

  // Reset to initial mock dataset (handy for testing)
  const handleResetToMock = () => {
    updateItems(INITIAL_ARCHIVED_ITEMS);
    setCurrentView("list");
    setSelectedItemId(null);
  };

  // Format date helper
  const formatDate = (dateStr) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      });
    } catch {
      return dateStr;
    }
  };

  // ═════════════════════════════════════════════════════════════════
  // SCREEN 2 — EMPTY STATE (Zero items in archive total)
  // ═════════════════════════════════════════════════════════════════
  if (items.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center h-full p-6 text-center bg-white dark:bg-slate-900 font-sans select-none">
        <div className="max-w-md w-full flex flex-col items-center space-y-5 animate-entrance">
          {/* Centered illustration / icon placeholder */}
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-900/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shadow-sm">
            <Bookmark className="w-8 h-8 stroke-[1.75]" />
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-heading font-semibold text-slate-900 dark:text-white">
              Nothing saved yet
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Bookmark answers while you study and they'll show up here.
            </p>
          </div>

          {/* Primary CTA button */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2 w-full justify-center">
            <button
              onClick={() => {
                if (onNavigateToLibrary) onNavigateToLibrary();
                else if (onNavigateToCourse) onNavigateToCourse();
              }}
              className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              Go to Library
            </button>
            <button
              onClick={handleResetToMock}
              className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium transition-colors"
            >
              Load Sample Data
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ═════════════════════════════════════════════════════════════════
  // SCREEN 3 — ITEM DETAIL
  // ═════════════════════════════════════════════════════════════════
  if (currentView === "detail" && activeItem) {
    return (
      <div className="flex-1 flex flex-col h-full bg-white dark:bg-slate-900 overflow-y-auto font-sans">
        {/* Header */}
        <header className="sticky top-0 z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 px-6 py-3.5 flex items-center justify-between">
          {/* Back Control, top-left */}
          <button
            onClick={handleBackToList}
            className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Archive</span>
          </button>

          {/* Controls, top-right */}
          <div className="flex items-center gap-1.5 relative">
            {/* Star toggle */}
            <button
              onClick={(e) => toggleStar(activeItem.id, e)}
              className={`p-2 rounded-lg transition-colors ${
                activeItem.isStarred
                  ? "text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/30"
                  : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
              title={activeItem.isStarred ? "Remove star" : "Star answer"}
            >
              <Star
                className="w-4 h-4"
                fill={activeItem.isStarred ? "currentColor" : "none"}
              />
            </button>

            {/* Overflow menu */}
            <button
              onClick={() =>
                setActiveMenuId(activeMenuId === activeItem.id ? null : activeItem.id)
              }
              className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <MoreVertical className="w-4 h-4" />
            </button>

            {activeMenuId === activeItem.id && (
              <div className="absolute right-0 top-10 w-44 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 py-1.5 z-30 animate-entrance text-xs font-medium">
                <button
                  onClick={(e) => promptMoveSingle(activeItem, e)}
                  className="w-full text-left px-3.5 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/60 flex items-center gap-2"
                >
                  <FolderInput className="w-3.5 h-3.5" />
                  Move to subject...
                </button>
                <button
                  onClick={(e) => promptDeleteSingle(activeItem, "detail", e)}
                  className="w-full text-left px-3.5 py-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 flex items-center gap-2"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Remove from Archive
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Body */}
        <main className="max-w-4xl w-full mx-auto px-6 py-8 flex-1 space-y-6">
          {/* Metadata line */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full font-medium bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-900/50">
              {activeItem.subject}
            </span>
            <span>•</span>
            <span>{activeItem.lesson}</span>
            <span>•</span>
            <span>Saved on {formatDate(activeItem.savedAt)}</span>
          </div>

          {/* Saved Question */}
          <div className="space-y-2">
            <h1 className="text-xl sm:text-2xl font-heading font-semibold text-slate-900 dark:text-white leading-snug">
              {activeItem.question}
            </h1>
          </div>

          <hr className="border-slate-200 dark:border-slate-800" />

          {/* Saved Answer */}
          <div className="space-y-4">
            <h2 className="text-xs font-semibold tracking-wider uppercase text-slate-400 dark:text-slate-500">
              Grounded AI Response
            </h2>
            <div className="prose prose-slate dark:prose-invert max-w-none text-sm sm:text-base leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-line">
              {activeItem.answer}
            </div>
          </div>

          {/* Grounded Citations (Source Rail Pattern) */}
          {activeItem.citations && activeItem.citations.length > 0 && (
            <div className="pt-6 space-y-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-xs font-semibold tracking-wider uppercase text-slate-600 dark:text-slate-400">
                  Verified NCERT Textbook Sources ({activeItem.citations.length})
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {activeItem.citations.map((cite) => (
                  <div
                    key={cite.id}
                    className="bg-slate-50/80 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 rounded-xl p-4 space-y-2 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                        {cite.source}
                      </span>
                      {cite.confidence && (
                        <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full">
                          {cite.confidence}
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-medium text-slate-700 dark:text-slate-200">
                      {cite.chapter} — Page {cite.page}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {cite.section}
                    </div>
                    {cite.quote && (
                      <p className="text-xs italic text-slate-600 dark:text-slate-300 bg-white/70 dark:bg-slate-900/60 p-2.5 rounded-lg border border-slate-200/60 dark:border-slate-800 leading-normal">
                        "{cite.quote}"
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>

        {/* Footer actions */}
        <footer className="sticky bottom-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-t border-slate-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between z-10">
          {/* Bottom-left, secondary: Remove from Archive */}
          <button
            onClick={(e) => promptDeleteSingle(activeItem, "detail", e)}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-rose-600 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Remove from Archive</span>
          </button>

          {/* Bottom-right, primary: Ask a follow-up */}
          <button
            onClick={() => {
              if (onNavigateToCourse) onNavigateToCourse(activeItem);
            }}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-medium transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <Sparkles className="w-4 h-4" />
            <span>Ask a follow-up</span>
          </button>
        </footer>

        {/* Render Delete Modal if open */}
        {renderDeleteModal()}
        {renderMoveModal()}
      </div>
    );
  }

  // ═════════════════════════════════════════════════════════════════
  // SCREEN 1 & 4 — ARCHIVE LIST & BULK SELECTION MODE
  // ═════════════════════════════════════════════════════════════════
  return (
    <div
      onClick={() => setActiveMenuId(null)}
      className="flex-1 flex flex-col h-full bg-white dark:bg-slate-900 overflow-y-auto font-sans select-none"
    >
      <div className="max-w-5xl w-full mx-auto px-6 sm:px-8 py-8 space-y-6 flex-1 flex flex-col">
        {/* ─── Top Bar (Persistent / Swaps in Bulk Mode) ─── */}
        {isBulkMode ? (
          /* Bulk Selection Top Bar (Screen 4) */
          <div className="flex items-center justify-between bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/60 rounded-xl px-5 py-3.5 animate-entrance">
            <div className="flex items-center gap-3">
              <CheckSquare className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <span className="font-heading font-semibold text-sm text-slate-900 dark:text-white">
                {selectedIds.size} selected
              </span>
            </div>
            <button
              onClick={handleExitBulkMode}
              className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-3 py-1.5 rounded-lg hover:bg-white/60 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
          </div>
        ) : (
          /* Standard Persistent Top Bar (Screen 1) */
          <div className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h1 className="font-heading font-semibold text-2xl text-slate-900 dark:text-white tracking-normal leading-snug">
                  Archive
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  Your bookmarked answers, key equations, and study summaries.
                </p>
              </div>

              {/* Selection Entry Point & Sort Control */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handleEnterBulkMode}
                  className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors"
                >
                  Select
                </button>

                {/* Sort dropdown */}
                <div className="relative">
                  <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                    className="appearance-none bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg pl-3 pr-8 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer"
                  >
                    <option value="recent">Most recent</option>
                    <option value="oldest">Oldest</option>
                    <option value="az">A–Z</option>
                    <option value="subject">By subject</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Search Input & Filter Controls */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 pt-1">
              {/* Search input (filters as you type) */}
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search saved answers or topics..."
                  className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Filter Chips / Dropdowns */}
              <div className="flex items-center flex-wrap gap-2">
                {/* Starred filter button */}
                <button
                  onClick={() => setStarredOnly(!starredOnly)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors flex items-center gap-1.5 ${
                    starredOnly
                      ? "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
                      : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/60"
                  }`}
                >
                  <Star
                    className="w-3.5 h-3.5"
                    fill={starredOnly ? "currentColor" : "none"}
                  />
                  <span>Starred only</span>
                </button>

                {/* Subject filter dropdown */}
                <select
                  value={subjectFilter}
                  onChange={(e) => {
                    setSubjectFilter(e.target.value);
                    setLessonFilter("all");
                  }}
                  className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer"
                >
                  <option value="all">All Subjects</option>
                  {availableSubjects.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>

                {/* Lesson filter dropdown */}
                {availableLessons.length > 0 && (
                  <select
                    value={lessonFilter}
                    onChange={(e) => setLessonFilter(e.target.value)}
                    className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer max-w-[180px] truncate"
                  >
                    <option value="all">All Lessons</option>
                    {availableLessons.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ─── List Body / Empty Search State ─── */}
        {filteredItems.length === 0 ? (
          /* Empty search/filter result (Screen 1 specific, not Screen 2) */
          <div className="flex-1 flex flex-col items-center justify-center py-16 text-center space-y-3 bg-slate-50/50 dark:bg-slate-800/30 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {searchQuery
                ? `No results for "${searchQuery}"`
                : "No items match the active filters"}
            </p>
            <button
              onClick={handleClearFilters}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          /* Row list */
          <div className="space-y-3 flex-1 pb-16">
            {filteredItems.map((item) => {
              const isSelected = selectedIds.has(item.id);

              return (
                <div
                  key={item.id}
                  onClick={() => handleOpenDetail(item.id)}
                  className={`group relative rounded-xl border p-4 sm:p-5 transition-all cursor-pointer ${
                    isSelected
                      ? "bg-indigo-50/50 dark:bg-indigo-950/20 border-indigo-300 dark:border-indigo-700 shadow-sm"
                      : "bg-white dark:bg-slate-800/70 border-slate-200/90 dark:border-slate-700/80 hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-sm"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    {/* Bulk Selection Checkbox */}
                    {isBulkMode && (
                      <div
                        onClick={(e) => toggleSelectRow(item.id, e)}
                        className="pt-0.5 text-indigo-600 dark:text-indigo-400 cursor-pointer"
                      >
                        {isSelected ? (
                          <CheckSquare className="w-5 h-5 fill-indigo-600 text-white dark:fill-indigo-500" />
                        ) : (
                          <Square className="w-5 h-5 text-slate-400" />
                        )}
                      </div>
                    )}

                    {/* Card Content */}
                    <div className="flex-1 min-w-0 pr-16 sm:pr-20 space-y-1.5">
                      {/* Title / Question snippet (first line) */}
                      <h3 className="font-heading font-semibold text-sm sm:text-base text-slate-900 dark:text-white leading-snug line-clamp-2">
                        {item.question}
                      </h3>

                      {/* Answer preview snippet */}
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {item.answer}
                      </p>

                      {/* Source tag & saved date */}
                      <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-slate-400 dark:text-slate-500">
                        <span className="font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 px-2 py-0.5 rounded-md">
                          {item.subject}
                        </span>
                        <span>•</span>
                        <span className="truncate max-w-[200px]">{item.lesson}</span>
                        <span>•</span>
                        <span>{formatDate(item.savedAt)}</span>
                      </div>
                    </div>

                    {/* Top-Right Controls (Hidden during bulk selection) */}
                    {!isBulkMode && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="absolute right-4 top-4 flex items-center gap-1"
                      >
                        {/* Star/favorite toggle icon */}
                        <button
                          onClick={(e) => toggleStar(item.id, e)}
                          className={`p-1.5 rounded-lg transition-colors ${
                            item.isStarred
                              ? "text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/30"
                              : "text-slate-300 dark:text-slate-600 hover:text-slate-500 dark:hover:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"
                          }`}
                          title={item.isStarred ? "Starred" : "Star"}
                        >
                          <Star
                            className="w-4 h-4"
                            fill={item.isStarred ? "currentColor" : "none"}
                          />
                        </button>

                        {/* Overflow menu (⋯) */}
                        <div className="relative">
                          <button
                            onClick={() =>
                              setActiveMenuId(
                                activeMenuId === item.id ? null : item.id
                              )
                            }
                            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                          >
                            <MoreVertical className="w-4 h-4" />
                          </button>

                          {activeMenuId === item.id && (
                            <div className="absolute right-0 top-8 w-40 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 py-1 z-30 animate-entrance text-xs font-medium">
                              <button
                                onClick={() => handleOpenDetail(item.id)}
                                className="w-full text-left px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/60 flex items-center gap-2"
                              >
                                <BookOpen className="w-3.5 h-3.5" />
                                Open
                              </button>
                              <button
                                onClick={(e) => toggleStar(item.id, e)}
                                className="w-full text-left px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/60 flex items-center gap-2"
                              >
                                <Star className="w-3.5 h-3.5" />
                                {item.isStarred ? "Unstar" : "Star"}
                              </button>
                              <button
                                onClick={(e) => promptMoveSingle(item, e)}
                                className="w-full text-left px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/60 flex items-center gap-2"
                              >
                                <FolderInput className="w-3.5 h-3.5" />
                                Move to subject
                              </button>
                              <button
                                onClick={(e) => promptDeleteSingle(item, "list", e)}
                                className="w-full text-left px-3 py-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 flex items-center gap-2"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                Delete
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ─── Bottom Action Bar (Screen 4: appears only in Bulk Mode) ─── */}
      {isBulkMode && (
        <div className="sticky bottom-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-t border-slate-200 dark:border-slate-800 px-6 py-3.5 flex items-center justify-between z-20 shadow-md">
          {/* Bottom-left: Select All / Deselect All toggle */}
          <button
            onClick={handleToggleSelectAll}
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            {selectedIds.size === filteredItems.length
              ? "Deselect All"
              : "Select All"}
          </button>

          <div className="flex items-center gap-3">
            {/* Optional secondary: Move to... */}
            <button
              onClick={promptMoveBulk}
              disabled={selectedIds.size === 0}
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Move to…
            </button>

            {/* Bottom-right: Delete Selected */}
            <button
              onClick={promptDeleteBulk}
              disabled={selectedIds.size === 0}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-medium transition-colors shadow-sm"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete Selected ({selectedIds.size})</span>
            </button>
          </div>
        </div>
      )}

      {/* Render Delete Confirmation & Move Modals */}
      {renderDeleteModal()}
      {renderMoveModal()}
    </div>
  );

  // ═════════════════════════════════════════════════════════════════
  // SCREEN 5 — DELETE CONFIRMATION (Shared Modal)
  // ═════════════════════════════════════════════════════════════════
  function renderDeleteModal() {
    if (!deleteModalState) return null;

    const isBulk = deleteModalState.type === "bulk";
    const count = isBulk ? deleteModalState.ids.length : 1;
    const modalTitle = isBulk
      ? `Remove ${count} items from Archive?`
      : "Remove from Archive?";

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-entrance">
        <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-sm w-full p-6 shadow-xl border border-slate-200 dark:border-slate-700 space-y-4">
          <div className="space-y-1.5">
            <h3 className="text-base font-heading font-semibold text-slate-900 dark:text-white">
              {modalTitle}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              This can't be undone.
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 pt-2">
            {/* Bottom-left, secondary: Cancel */}
            <button
              onClick={() => setDeleteModalState(null)}
              className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors"
            >
              Cancel
            </button>

            {/* Bottom-right, primary/destructive: Remove / Delete */}
            <button
              onClick={confirmDelete}
              className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20"
            >
              Remove
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ═════════════════════════════════════════════════════════════════
  // MOVE TO SUBJECT MODAL
  // ═════════════════════════════════════════════════════════════════
  function renderMoveModal() {
    if (!moveModalState) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-entrance">
        <div className="bg-white dark:bg-slate-800 rounded-2xl max-w-sm w-full p-6 shadow-xl border border-slate-200 dark:border-slate-700 space-y-4">
          <div className="space-y-1.5">
            <h3 className="text-base font-heading font-semibold text-slate-900 dark:text-white">
              Move to Subject
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Choose destination subject for {moveModalState.ids.length} item(s):
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Subject
            </label>
            <select
              value={targetSubject}
              onChange={(e) => setTargetSubject(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500 cursor-pointer"
            >
              {availableSubjects.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={() => setMoveModalState(null)}
              className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={confirmMove}
              className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium transition-colors shadow-sm"
            >
              Move
            </button>
          </div>
        </div>
      </div>
    );
  }
}
