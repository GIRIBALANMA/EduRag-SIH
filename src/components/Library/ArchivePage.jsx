import React, { useState, useEffect } from "react";
import {
  Download,
  FolderArchive,
  FileText,
  Plus,
  Trash2,
  Wifi,
  WifiOff,
  RefreshCw,
  Eye,
  X,
  Search
} from "lucide-react";

export default function ArchivePage({ onNavigateToCourse }) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("packs"); // "packs" | "notes"
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncToast, setSyncToast] = useState(null);
  const [isCreateNoteOpen, setIsCreateNoteOpen] = useState(false);
  const [previewNote, setPreviewNote] = useState(null);

  // New Note State
  const [newNoteTitle, setNewNoteTitle] = useState("");
  const [newNoteSubject, setNewNoteSubject] = useState("Physics");
  const [newNoteChapter, setNewNoteChapter] = useState("Electromagnetic Induction");
  const [newNoteContent, setNewNoteContent] = useState("");

  // Track Online / Offline Status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Offline Revision Packs
  const [offlinePacks, setOfflinePacks] = useState([
    {
      id: "pack-phy12",
      title: "Physics 12th Master Revision Pack",
      grade: "Class 12",
      subject: "Physics",
      size: "48.5 MB",
      derivationCount: 50,
      formulaCount: 120,
      pyqCount: 85,
      chapters: "Chapters 1–14 (Complete NCERT)",
      offlineStatus: "cached",
      lastSynced: "Today, 10:15 AM",
      description: "Lenz's law, Gauss theorem, Optics ray diagrams, AC circuits, and Semiconductors."
    },
    {
      id: "pack-chem12",
      title: "Chemistry 12th Mechanisms Vault",
      grade: "Class 12",
      subject: "Chemistry",
      size: "42.1 MB",
      derivationCount: 35,
      formulaCount: 95,
      pyqCount: 110,
      chapters: "Chapters 1–10 (Organic & Electrochem)",
      offlineStatus: "cached",
      lastSynced: "Today, 09:30 AM",
      description: "Aldol condensation, Cannizzaro reaction, Nernst equation, and Arrhenius kinetics."
    },
    {
      id: "pack-math12",
      title: "Mathematics 12th Formula Bank",
      grade: "Class 12",
      subject: "Mathematics",
      size: "38.4 MB",
      derivationCount: 28,
      formulaCount: 140,
      pyqCount: 125,
      chapters: "Calculus, Vectors & 3D Geometry",
      offlineStatus: "cached",
      lastSynced: "Yesterday",
      description: "Integration by parts (ILATE), Skew lines distance, and Bayes' theorem."
    },
    {
      id: "pack-bio12",
      title: "Biology 12th Genetics & Diagrams",
      grade: "Class 12",
      subject: "Biology",
      size: "51.2 MB",
      derivationCount: 15,
      formulaCount: 45,
      pyqCount: 90,
      chapters: "Genetics, Biotechnology & Ecology",
      offlineStatus: "cached",
      lastSynced: "2 days ago",
      description: "Mendelian crosses, DNA replication fork, and recombinant DNA tech."
    },
    {
      id: "pack-sci10",
      title: "Class 10th Science Booster",
      grade: "Class 10",
      subject: "Class 10",
      size: "32.0 MB",
      derivationCount: 20,
      formulaCount: 60,
      pyqCount: 75,
      chapters: "Chemical Equations, Light & Electricity",
      offlineStatus: "cached",
      lastSynced: "3 days ago",
      description: "Ohm's law, Lens formula, and Carbon compounds."
    }
  ]);

  // Offline Saved Notes with LocalStorage persistence
  const [savedNotes, setSavedNotes] = useState(() => {
    const local = localStorage.getItem("edurag_offline_notes");
    if (local) {
      try {
        return JSON.parse(local);
      } catch (e) {
        // fallback
      }
    }
    return [
      {
        id: "note-1",
        title: "Lenz's Law & Energy Conservation Proof",
        subject: "Physics",
        grade: "Class 12",
        chapter: "Chapter 6: Electromagnetic Induction",
        date: "Today, 10:15 AM",
        tags: ["3 Marks", "Board Favorite"],
        content: "Polarity of induced emf opposes the change in magnetic flux: ℰ = -dΦ/dt. When North pole approaches, induced current creates a North pole face to repel it. Work done against this magnetic repulsive force is converted into electrical energy. If it attracted instead, perpetual motion of the 1st kind would occur, violating Conservation of Energy."
      },
      {
        id: "note-2",
        title: "Aldol Condensation Mechanism & But-2-enal",
        subject: "Chemistry",
        grade: "Class 12",
        chapter: "Chapter 8: Aldehydes & Ketones",
        date: "Today, 09:30 AM",
        tags: ["Name Reaction", "Mechanism"],
        content: "Aldehydes with at least one α-hydrogen in presence of dilute NaOH form β-hydroxyaldehydes (aldol). On heating, loses H₂O to give α,β-unsaturated aldehyde: 2 CH₃CHO -> CH₃-CH(OH)-CH₂-CHO -> CH₃-CH=CH-CHO (But-2-enal)."
      },
      {
        id: "note-3",
        title: "Integration by Parts (ILATE) & Skew Lines",
        subject: "Mathematics",
        grade: "Class 12",
        chapter: "Chapter 7 & 11: Integrals & 3D Geometry",
        date: "Yesterday",
        tags: ["ILATE Rule", "5 Marks"],
        content: "∫ u·v dx = u ∫ v dx - ∫ [u' ∫ v dx] dx. Priority: Inverse, Logarithmic, Algebraic, Trigonometric, Exponential. Shortest distance between skew lines r = a₁ + λb₁ and r = a₂ + μb₂ is d = |(a₂-a₁)·(b₁×b₂)| / |b₁×b₂|."
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem("edurag_offline_notes", JSON.stringify(savedNotes));
  }, [savedNotes]);

  const handleSyncOfflineCache = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setSyncToast("Offline storage verified and cached");
      setTimeout(() => setSyncToast(null), 3000);
    }, 600);
  };

  const handleCreateNote = (e) => {
    e.preventDefault();
    if (!newNoteTitle.trim() || !newNoteContent.trim()) return;

    const newNote = {
      id: `note-${Date.now()}`,
      title: newNoteTitle,
      subject: newNoteSubject,
      grade: "Class 12",
      chapter: newNoteChapter,
      date: "Just now",
      tags: ["Student Note"],
      content: newNoteContent
    };

    setSavedNotes([newNote, ...savedNotes]);
    setNewNoteTitle("");
    setNewNoteContent("");
    setIsCreateNoteOpen(false);
    setSyncToast("Note saved to offline storage");
    setTimeout(() => setSyncToast(null), 2500);
  };

  const handleDeleteNote = (id) => {
    setSavedNotes(savedNotes.filter((n) => n.id !== id));
  };

  const handleExportNotes = () => {
    let md = `# EduRAG Offline Revision Notes\n\nExported: ${new Date().toLocaleString()}\n\n---\n\n`;
    savedNotes.forEach((n, idx) => {
      md += `## ${idx + 1}. ${n.title}\n`;
      md += `**Subject**: ${n.subject} | **Chapter**: ${n.chapter} | **Date**: ${n.date}\n\n`;
      md += `${n.content}\n\n---\n\n`;
    });

    const blob = new Blob([md], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `EduRAG_Notes_${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredPacks = offlinePacks.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.chapters.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubjectFilter === "all" || p.subject.toLowerCase() === selectedSubjectFilter.toLowerCase();
    return matchesSearch && matchesSubject;
  });

  const filteredNotes = savedNotes.filter((n) => {
    const matchesSearch =
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.chapter.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubjectFilter === "all" || n.subject.toLowerCase() === selectedSubjectFilter.toLowerCase();
    return matchesSearch && matchesSubject;
  });

  return (
    <div className="flex-1 flex flex-col h-full bg-white dark:bg-slate-900 overflow-y-auto font-sans select-none">
      <div className="max-w-5xl w-full mx-auto px-6 sm:px-10 py-8 space-y-8">
        {/* Header */}
        <div className="flex items-start justify-between flex-wrap gap-4 pb-2">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <h1 className="font-heading font-semibold text-2xl text-slate-900 dark:text-white tracking-tight">
                Offline Archive
              </h1>
              <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                {isOnline ? (
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    <Wifi className="w-3.5 h-3.5" /> Online
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                    <WifiOff className="w-3.5 h-3.5" /> Offline Mode
                  </span>
                )}
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Downloaded textbooks, formulas, and local revision notes.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSyncOfflineCache}
              disabled={isSyncing}
              className="btn-secondary px-3.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? "animate-spin text-indigo-600" : "text-slate-400"}`} />
              <span>{isSyncing ? "Verifying..." : "Verify Storage"}</span>
            </button>

            <button
              onClick={onNavigateToCourse}
              className="btn-secondary px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
            >
              Study Room
            </button>
          </div>
        </div>

        {/* Sync Toast */}
        {syncToast && (
          <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs flex items-center justify-between animate-entrance">
            <span>{syncToast}</span>
            <button onClick={() => setSyncToast(null)} className="cursor-pointer text-emerald-600">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Storage status & Tab Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-3 border-y border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Local Storage:</span>
            <span className="font-mono text-slate-700 dark:text-slate-300">212 MB / 500 MB</span>
            <div className="w-24 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden ml-1">
              <div className="h-full bg-indigo-600 rounded-full w-[42%]" />
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setActiveTab("packs")}
              className={`tab-pill ${activeTab === "packs" ? "active" : ""}`}
            >
              Revision Packs ({offlinePacks.length})
            </button>
            <button
              onClick={() => setActiveTab("notes")}
              className={`tab-pill ${activeTab === "notes" ? "active" : ""}`}
            >
              My Notes ({savedNotes.length})
            </button>
          </div>
        </div>

        {/* Tab 1: Revision Packs */}
        {activeTab === "packs" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPacks.map((pack) => (
              <div
                key={pack.id}
                className="card-flat p-5 rounded-xl flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                    <span>{pack.grade} • {pack.subject}</span>
                    <span className="text-emerald-600 dark:text-emerald-400">Cached</span>
                  </div>

                  <h2 className="font-heading font-semibold text-sm text-slate-900 dark:text-white">
                    {pack.title}
                  </h2>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {pack.description}
                  </p>

                  <div className="text-[11px] text-slate-400 pt-1">
                    {pack.derivationCount} Derivations • {pack.formulaCount} Formulas • {pack.pyqCount} PYQs
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="font-mono text-slate-400">{pack.size}</span>
                  <button
                    onClick={onNavigateToCourse}
                    className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                  >
                    Open & Study
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Tab 2: My Notes */
          <div className="space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="text-xs text-slate-400">
                Your locally stored study notes
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleExportNotes}
                  className="btn-secondary px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-slate-500" />
                  <span>Export</span>
                </button>

                <button
                  onClick={() => setIsCreateNoteOpen(true)}
                  className="btn-primary px-3.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New Note</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredNotes.map((note) => (
                <div
                  key={note.id}
                  className="card-flat p-5 rounded-xl flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                      <span>{note.subject}</span>
                      <span>{note.date}</span>
                    </div>

                    <h2 className="font-heading font-semibold text-sm text-slate-900 dark:text-white">
                      {note.title}
                    </h2>

                    <div className="text-xs text-slate-400">
                      {note.chapter}
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-3 leading-relaxed pt-1">
                      {note.content}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <button
                      onClick={() => setPreviewNote(note)}
                      className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Read Note</span>
                    </button>

                    <button
                      onClick={() => handleDeleteNote(note.id)}
                      className="p-1 rounded text-slate-400 hover:text-rose-500 cursor-pointer transition-colors"
                      title="Delete Note"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Create Note Modal */}
        {isCreateNoteOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-xs animate-entrance">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-lg rounded-xl shadow-xl overflow-hidden">
              <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <h3 className="font-heading font-medium text-sm text-slate-900 dark:text-white">
                  New Offline Note
                </h3>
                <button onClick={() => setIsCreateNoteOpen(false)} className="cursor-pointer text-slate-400">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreateNote} className="p-5 space-y-4">
                <div className="space-y-1">
                  <label className="block text-xs text-slate-500">
                    Title
                  </label>
                  <input
                    type="text"
                    required
                    value={newNoteTitle}
                    onChange={(e) => setNewNoteTitle(e.target.value)}
                    placeholder="e.g. Lenz's Law Sign Conventions"
                    className="w-full px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-xs text-slate-500">
                      Subject
                    </label>
                    <select
                      value={newNoteSubject}
                      onChange={(e) => setNewNoteSubject(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none"
                    >
                      <option value="Physics">Physics</option>
                      <option value="Chemistry">Chemistry</option>
                      <option value="Mathematics">Mathematics</option>
                      <option value="Biology">Biology</option>
                      <option value="Class 10">Class 10 Science</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs text-slate-500">
                      Chapter
                    </label>
                    <input
                      type="text"
                      value={newNoteChapter}
                      onChange={(e) => setNewNoteChapter(e.target.value)}
                      placeholder="e.g. Ray Optics"
                      className="w-full px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs text-slate-500">
                    Content
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={newNoteContent}
                    onChange={(e) => setNewNoteContent(e.target.value)}
                    placeholder="Write formulas, definitions, key points..."
                    className="w-full p-3 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsCreateNoteOpen(false)}
                    className="btn-secondary px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary px-4 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                  >
                    Save Note
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Note Preview Modal */}
        {previewNote && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-xs animate-entrance">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-lg rounded-xl shadow-xl p-6 space-y-4">
              <div className="flex items-start justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="space-y-1">
                  <div className="text-xs text-slate-400 font-mono">
                    {previewNote.subject} • {previewNote.chapter}
                  </div>
                  <h3 className="font-heading font-medium text-base text-slate-900 dark:text-white">
                    {previewNote.title}
                  </h3>
                </div>
                <button onClick={() => setPreviewNote(null)} className="cursor-pointer text-slate-400">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="text-xs leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                {previewNote.content}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => setPreviewNote(null)}
                  className="btn-secondary px-4 py-1.5 rounded-lg text-xs font-medium cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
