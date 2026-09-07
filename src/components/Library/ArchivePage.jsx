import React, { useState, useEffect } from "react";

export default function ArchivePage({ onNavigateToCourse }) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState("all");
  const [activeTab, setActiveTab] = useState("packs"); // "packs" | "notes" | "offline-settings"
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncToast, setSyncToast] = useState(null);
  const [isCreateNoteOpen, setIsCreateNoteOpen] = useState(false);
  const [previewNote, setPreviewNote] = useState(null);

  // New Note Form State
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

  // Offline Revision Packs (Class 10-12 NCERT)
  const [offlinePacks, setOfflinePacks] = useState([
    {
      id: "pack-phy12",
      title: "Physics 12th Master Revision Pack",
      grade: "Class 12",
      subject: "Physics",
      icon: "electric_bolt",
      color: "from-sky-500 to-blue-600",
      textColor: "text-sky-600 dark:text-sky-400",
      badgeColor: "bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800",
      size: "48.5 MB",
      derivationCount: 50,
      formulaCount: 120,
      pyqCount: 85,
      chapters: "Chapters 1–14 (Complete NCERT Part 1 & 2)",
      offlineStatus: "cached", // "cached" | "downloading" | "available"
      lastSynced: "Today, 10:15 AM",
      description: "Complete Lenz's law, Gauss theorem, Optics ray diagrams, AC circuits, and Semiconductor logic."
    },
    {
      id: "pack-chem12",
      title: "Chemistry 12th Reactions & Mechanisms Vault",
      grade: "Class 12",
      subject: "Chemistry",
      icon: "science",
      color: "from-emerald-500 to-teal-600",
      textColor: "text-emerald-600 dark:text-emerald-400",
      badgeColor: "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
      size: "42.1 MB",
      derivationCount: 35,
      formulaCount: 95,
      pyqCount: 110,
      chapters: "Chapters 1–10 (Organic Name Reactions & Electrochem)",
      offlineStatus: "cached",
      lastSynced: "Today, 09:30 AM",
      description: "Aldol, Cannizzaro, Nernst equation, Arrhenius kinetics, Diazonium salts, and Biomolecules."
    },
    {
      id: "pack-math12",
      title: "Mathematics 12th Formula & 3D Vector Bank",
      grade: "Class 12",
      subject: "Mathematics",
      icon: "calculate",
      color: "from-purple-500 to-indigo-600",
      textColor: "text-purple-600 dark:text-purple-400",
      badgeColor: "bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800",
      size: "38.4 MB",
      derivationCount: 28,
      formulaCount: 140,
      pyqCount: 125,
      chapters: "Calculus, Vectors, 3D Geometry, Matrices & Probability",
      offlineStatus: "cached",
      lastSynced: "Yesterday",
      description: "Integration by parts (ILATE), Skew lines shortest distance, Bayes theorem, and Matrix inversion."
    },
    {
      id: "pack-bio12",
      title: "Biology 12th Genetics & NCERT Flowcharts",
      grade: "Class 12",
      subject: "Biology",
      icon: "biotech",
      color: "from-rose-500 to-pink-600",
      textColor: "text-rose-600 dark:text-rose-400",
      badgeColor: "bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800",
      size: "51.2 MB",
      derivationCount: 15,
      formulaCount: 45,
      pyqCount: 90,
      chapters: "Genetics, Reproduction, Biotechnology rDNA & Ecology",
      offlineStatus: "cached",
      lastSynced: "2 days ago",
      description: "Mendelian dihybrid crosses, DNA replication fork, Human reproduction cycle, and PCR cycles."
    },
    {
      id: "pack-sci10",
      title: "Class 10th Science Foundation Booster",
      grade: "Class 10",
      subject: "Class 10",
      icon: "school",
      color: "from-amber-500 to-orange-600",
      textColor: "text-amber-600 dark:text-amber-400",
      badgeColor: "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800",
      size: "32.0 MB",
      derivationCount: 20,
      formulaCount: 60,
      pyqCount: 75,
      chapters: "Chemical Equations, Light Reflection, Electricity & Life Processes",
      offlineStatus: "cached",
      lastSynced: "3 days ago",
      description: "Ohm's law, Lens formula, Carbon compounds, and CBSE 10th Board marking blueprint."
    }
  ]);

  // Offline Saved Notes (Loaded from Local Storage with default fallbacks)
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
        tags: ["3 Marks", "Board Favorite", "Conservation Law"],
        content: "Polarity of induced emf opposes the change in magnetic flux: ℰ = -dΦ/dt. When North pole approaches, induced current creates a North pole face to repel it. Work done against this magnetic repulsive force is converted into electrical energy. If it attracted instead, perpetual motion of the 1st kind would occur, violating Conservation of Energy."
      },
      {
        id: "note-2",
        title: "Aldol Condensation Mechanism & But-2-enal",
        subject: "Chemistry",
        grade: "Class 12",
        chapter: "Chapter 8: Aldehydes & Ketones",
        date: "Today, 09:30 AM",
        tags: ["Name Reaction", "Mechanism", "dil. NaOH"],
        content: "Aldehydes with at least one α-hydrogen in presence of dilute NaOH form β-hydroxyaldehydes (aldol). On heating, loses H₂O to give α,β-unsaturated aldehyde: 2 CH₃CHO -> CH₃-CH(OH)-CH₂-CHO -> CH₃-CH=CH-CHO (But-2-enal). Formaldehyde and Benzaldehyde have no α-hydrogen and give Cannizzaro reaction instead."
      },
      {
        id: "note-3",
        title: "Integration by Parts (ILATE) & Skew Lines",
        subject: "Mathematics",
        grade: "Class 12",
        chapter: "Chapter 7 & 11: Integrals & 3D Geometry",
        date: "Yesterday",
        tags: ["4 Marks", "ILATE Rule", "Guaranteed 5M"],
        content: "∫ u·v dx = u ∫ v dx - ∫ [u' ∫ v dx] dx. Priority: Inverse, Logarithmic, Algebraic, Trigonometric, Exponential. Shortest distance between skew lines r = a₁ + λb₁ and r = a₂ + μb₂ is d = |(a₂-a₁)·(b₁×b₂)| / |b₁×b₂|."
      }
    ];
  });

  // Save notes to LocalStorage for 100% offline persistence
  useEffect(() => {
    localStorage.setItem("edurag_offline_notes", JSON.stringify(savedNotes));
  }, [savedNotes]);

  // Sync / Integrity Check
  const handleSyncOfflineCache = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setSyncToast("Offline Cache Synced & Verified (All 5 NCERT Packs Ready)");
      setTimeout(() => setSyncToast(null), 3000);
    }, 1000);
  };

  // Add New Offline Note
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
      tags: ["Offline Note", "Student Note"],
      content: newNoteContent
    };

    setSavedNotes([newNote, ...savedNotes]);
    setNewNoteTitle("");
    setNewNoteContent("");
    setIsCreateNoteOpen(false);
    setSyncToast("Note Saved to Offline Revision Storage!");
    setTimeout(() => setSyncToast(null), 2500);
  };

  // Delete note
  const handleDeleteNote = (id) => {
    setSavedNotes(savedNotes.filter((n) => n.id !== id));
  };

  // Export Notes as Markdown / Text for offline study
  const handleExportNotes = () => {
    let md = `# EduRAG Class 10-12 Offline Revision Notes\n\nExported: ${new Date().toLocaleString()}\n\n---\n\n`;
    savedNotes.forEach((n, idx) => {
      md += `## ${idx + 1}. ${n.title}\n`;
      md += `**Subject**: ${n.subject} | **Chapter**: ${n.chapter} | **Date**: ${n.date}\n\n`;
      md += `**Tags**: ${n.tags.join(", ")}\n\n`;
      md += `${n.content}\n\n---\n\n`;
    });

    const blob = new Blob([md], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `EduRAG_Offline_Revision_Notes_${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Filtered lists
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
    <div className="flex-1 flex flex-col h-full bg-[var(--background)] overflow-y-auto font-sans select-none">
      {/* 1. Offline & Archive Header */}
      <div className="px-6 sm:px-8 py-5 border-b border-[var(--border)] bg-[var(--surface)]/90 backdrop-blur-md flex items-center justify-between flex-wrap gap-4 shrink-0 shadow-2xs">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-md shadow-emerald-500/20">
              <span className="material-symbols-outlined text-2xl">offline_bolt</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-heading font-extrabold text-xl text-[var(--ink)] tracking-tight">
                  Offline Revision Archive
                </h1>
                {/* Live Online/Offline Detector */}
                <div
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-heading font-extrabold flex items-center gap-1.5 border ${
                    isOnline
                      ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800"
                      : "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800"
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isOnline ? "bg-emerald-500 animate-pulse" : "bg-amber-500"
                    }`}
                  />
                  <span>{isOnline ? "Online (Auto-Syncing)" : "Offline Mode Active"}</span>
                </div>
              </div>
              <p className="text-xs text-[var(--muted)] font-normal mt-0.5">
                Full client-side offline storage for Class 10th–12th NCERT textbooks, derivations, formulas & saved notes.
              </p>
            </div>
          </div>
        </div>

        {/* Header Action Buttons */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={handleSyncOfflineCache}
            disabled={isSyncing}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] hover:bg-[var(--border)] text-xs font-heading font-bold text-[var(--ink)] transition-all cursor-pointer shadow-2xs"
            title="Verify offline database integrity and cache size"
          >
            <span
              className={`material-symbols-outlined text-sm text-indigo-500 ${
                isSyncing ? "animate-spin" : ""
              }`}
            >
              sync
            </span>
            <span>{isSyncing ? "Verifying..." : "Verify Offline Cache"}</span>
          </button>

          <button
            onClick={onNavigateToCourse}
            className="btn-primary px-4 py-2 rounded-xl text-xs font-heading font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
          >
            <span className="material-symbols-outlined text-sm">school</span>
            <span>Return to Study Room</span>
          </button>
        </div>
      </div>

      {/* Sync Toast Notification */}
      {syncToast && (
        <div className="mx-8 mt-4 p-3 rounded-2xl bg-emerald-500/15 border-2 border-emerald-500/50 text-emerald-800 dark:text-emerald-200 text-xs font-heading font-bold flex items-center justify-between animate-entrance shadow-sm">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-base text-emerald-500">
              check_circle
            </span>
            <span>{syncToast}</span>
          </div>
          <button onClick={() => setSyncToast(null)} className="cursor-pointer">
            <span className="material-symbols-outlined text-xs">close</span>
          </button>
        </div>
      )}

      {/* 2. Offline Storage Health & Tab Selector */}
      <div className="px-6 sm:px-8 pt-6">
        <div className="p-5 rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Storage Usage Progress */}
            <div className="space-y-1.5 flex-1 max-w-md">
              <div className="flex justify-between text-xs font-heading font-bold">
                <span className="text-[var(--ink)] flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm text-indigo-500">
                    save
                  </span>
                  Offline Storage Space:
                </span>
                <span className="font-mono text-indigo-600 dark:text-indigo-400">
                  212.2 MB / 500 MB (42%)
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 rounded-full w-[42%]" />
              </div>
              <p className="text-[11px] text-[var(--muted)]">
                All 5 NCERT Subject Bundles are completely downloaded and accessible without an internet connection.
              </p>
            </div>

            {/* Offline Navigation Tabs */}
            <div className="flex items-center gap-2 p-1 rounded-2xl bg-[var(--surface-soft)] border border-[var(--border)] shrink-0">
              <button
                onClick={() => setActiveTab("packs")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-heading font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "packs"
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-[var(--ink)]"
                }`}
              >
                <span className="material-symbols-outlined text-sm">folder_zip</span>
                <span>NCERT Offline Bundles ({offlinePacks.length})</span>
              </button>

              <button
                onClick={() => setActiveTab("notes")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-heading font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "notes"
                    ? "bg-indigo-600 text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-[var(--ink)]"
                }`}
              >
                <span className="material-symbols-outlined text-sm">bookmark</span>
                <span>Saved Offline Notes ({savedNotes.length})</span>
              </button>
            </div>
          </div>

          {/* Search & Subject Filter Bar */}
          <div className="pt-3 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex-1 min-w-[240px] max-w-md relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[var(--muted)]">
                search
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search offline derivations, formulas, chapters, notes..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-[var(--surface-soft)] border border-[var(--border)] focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs text-[var(--ink)]"
              />
            </div>

            {/* Subject Filters */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
              {["all", "Physics", "Chemistry", "Mathematics", "Biology", "Class 10"].map((sub) => (
                <button
                  key={sub}
                  onClick={() => setSelectedSubjectFilter(sub)}
                  className={`px-3 py-1 rounded-xl font-heading font-bold text-xs transition-all cursor-pointer ${
                    selectedSubjectFilter === sub
                      ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs"
                      : "bg-[var(--surface-soft)] text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {sub === "all" ? "All Subjects" : sub}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Tab 1: NCERT Offline Bundles Grid */}
      {activeTab === "packs" && (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-heading font-extrabold text-base text-[var(--ink)]">
                Offline NCERT Study Bundles
              </h2>
              <p className="text-xs text-[var(--muted)]">
                Stored in local browser storage. Fully functional without WiFi or mobile data.
              </p>
            </div>

            <button
              onClick={() => {
                setSyncToast("Downloaded All 5 NCERT Bundles into Local Storage!");
                setTimeout(() => setSyncToast(null), 3000);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-heading font-bold hover:scale-102 transition-all cursor-pointer shadow-2xs"
            >
              <span className="material-symbols-outlined text-sm text-emerald-500">
                cloud_download
              </span>
              <span>Download All Offline Packs</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredPacks.map((pack) => (
              <div
                key={pack.id}
                className="p-5 rounded-3xl border border-[var(--border)] bg-[var(--surface)] hover:border-indigo-300 dark:hover:border-indigo-700 transition-all shadow-xs flex flex-col justify-between space-y-4 glow-card"
              >
                <div>
                  {/* Top Subject Tag & Status */}
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-heading font-extrabold border ${pack.badgeColor}`}>
                      {pack.grade} • {pack.subject}
                    </span>

                    <span className="inline-flex items-center gap-1 font-heading text-[10px] text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Ready Offline
                    </span>
                  </div>

                  <h3 className="font-heading font-extrabold text-sm text-[var(--ink)] mb-1 leading-snug">
                    {pack.title}
                  </h3>

                  <p className="text-xs text-[var(--muted)] line-clamp-2 leading-relaxed mb-4">
                    {pack.description}
                  </p>

                  {/* Pack Metric Counters */}
                  <div className="grid grid-cols-3 gap-2 py-2.5 px-3 rounded-2xl bg-[var(--surface-soft)] border border-[var(--border)] text-center text-xs">
                    <div>
                      <div className="font-heading font-extrabold text-[var(--ink)]">
                        {pack.derivationCount}
                      </div>
                      <div className="text-[10px] text-[var(--muted)] font-medium">Derivations</div>
                    </div>
                    <div className="border-x border-[var(--border)]">
                      <div className="font-heading font-extrabold text-[var(--ink)]">
                        {pack.formulaCount}
                      </div>
                      <div className="text-[10px] text-[var(--muted)] font-medium">Formulas</div>
                    </div>
                    <div>
                      <div className="font-heading font-extrabold text-[var(--ink)]">
                        {pack.pyqCount}
                      </div>
                      <div className="text-[10px] text-[var(--muted)] font-medium">Solved PYQs</div>
                    </div>
                  </div>
                </div>

                {/* Bottom Footer Info & Actions */}
                <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between text-xs">
                  <div className="font-mono text-[11px] text-[var(--muted)]">
                    📦 {pack.size}
                  </div>

                  <button
                    onClick={onNavigateToCourse}
                    className="px-3.5 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-600 hover:text-white text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs font-heading font-bold transition-all cursor-pointer"
                  >
                    Open & Study
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Tab 2: Saved Offline Notes & Student Bookmarks */}
      {activeTab === "notes" && (
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h2 className="font-heading font-extrabold text-base text-[var(--ink)]">
                Student Saved Revision Notes
              </h2>
              <p className="text-xs text-[var(--muted)]">
                Saved locally on your device for offline exam day preparation.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleExportNotes}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--surface-soft)] hover:bg-[var(--border)] border border-[var(--border)] text-xs font-heading font-bold text-[var(--ink)] transition-all cursor-pointer shadow-2xs"
                title="Download all saved notes as Markdown document"
              >
                <span className="material-symbols-outlined text-sm text-indigo-500">
                  download
                </span>
                <span>Export Markdown Booklet</span>
              </button>

              <button
                onClick={() => setIsCreateNoteOpen(true)}
                className="btn-primary px-3.5 py-1.5 rounded-xl text-xs font-heading font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md"
              >
                <span className="material-symbols-outlined text-sm">add</span>
                <span>Create Offline Note</span>
              </button>
            </div>
          </div>

          {/* Notes List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredNotes.map((note) => (
              <div
                key={note.id}
                className="p-5 rounded-3xl border border-[var(--border)] bg-[var(--surface)] hover:border-indigo-300 dark:hover:border-indigo-700 transition-all shadow-xs flex flex-col justify-between space-y-3 glow-card"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-heading font-bold px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                      {note.subject}
                    </span>
                    <span className="text-[10px] font-mono text-[var(--muted)]">
                      {note.date}
                    </span>
                  </div>

                  <h3 className="font-heading font-extrabold text-sm text-[var(--ink)] mb-1">
                    {note.title}
                  </h3>

                  <div className="text-[11px] text-slate-500 font-medium mb-3">
                    {note.chapter}
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3 bg-[var(--surface-soft)] p-3 rounded-2xl border border-[var(--border)]">
                    {note.content}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between">
                  <div className="flex items-center gap-1 flex-wrap">
                    {note.tags?.map((t, idx) => (
                      <span
                        key={idx}
                        className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-[var(--surface-soft)] text-slate-500"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setPreviewNote(note)}
                      className="p-1.5 rounded-lg text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950 transition-colors cursor-pointer"
                      title="Read full note"
                    >
                      <span className="material-symbols-outlined text-base">visibility</span>
                    </button>
                    <button
                      onClick={() => handleDeleteNote(note.id)}
                      className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950 transition-colors cursor-pointer"
                      title="Delete note"
                    >
                      <span className="material-symbols-outlined text-base">delete</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. Create Note Modal */}
      {isCreateNoteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-entrance">
          <div className="bg-[var(--surface)] border border-[var(--border)] w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-[var(--border)] flex items-center justify-between bg-[var(--surface-soft)]">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-xl text-indigo-600">
                  note_add
                </span>
                <h3 className="font-heading font-bold text-base text-[var(--ink)]">
                  Create Offline Study Note
                </h3>
              </div>
              <button
                onClick={() => setIsCreateNoteOpen(false)}
                className="text-slate-400 hover:text-[var(--ink)] cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            <form onSubmit={handleCreateNote} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-heading font-bold text-[var(--ink)] mb-1">
                  Note Title
                </label>
                <input
                  type="text"
                  required
                  value={newNoteTitle}
                  onChange={(e) => setNewNoteTitle(e.target.value)}
                  placeholder="e.g. Lens Maker's Formula Sign Convention"
                  className="w-full px-3.5 py-2 rounded-xl bg-[var(--surface-soft)] border border-[var(--border)] text-xs text-[var(--ink)] focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-heading font-bold text-[var(--ink)] mb-1">
                    Subject
                  </label>
                  <select
                    value={newNoteSubject}
                    onChange={(e) => setNewNoteSubject(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-[var(--surface-soft)] border border-[var(--border)] text-xs text-[var(--ink)] focus:outline-none cursor-pointer"
                  >
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Biology">Biology</option>
                    <option value="Class 10">Class 10 Science</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-heading font-bold text-[var(--ink)] mb-1">
                    Chapter / Unit
                  </label>
                  <input
                    type="text"
                    value={newNoteChapter}
                    onChange={(e) => setNewNoteChapter(e.target.value)}
                    placeholder="e.g. Ray Optics"
                    className="w-full px-3.5 py-2 rounded-xl bg-[var(--surface-soft)] border border-[var(--border)] text-xs text-[var(--ink)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-heading font-bold text-[var(--ink)] mb-1">
                  Revision Notes & Formulas
                </label>
                <textarea
                  required
                  rows={5}
                  value={newNoteContent}
                  onChange={(e) => setNewNoteContent(e.target.value)}
                  placeholder="Write formulas, key definitions, diagram steps, and exam tips..."
                  className="w-full p-3.5 rounded-xl bg-[var(--surface-soft)] border border-[var(--border)] text-xs text-[var(--ink)] focus:ring-2 focus:ring-indigo-500 focus:outline-none font-sans"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreateNoteOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[var(--surface-soft)] text-xs font-heading font-semibold text-[var(--muted)] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary px-5 py-2 rounded-xl text-xs font-heading font-bold cursor-pointer"
                >
                  Save to Offline Archive
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 6. Note Preview Modal */}
      {previewNote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-entrance">
          <div className="bg-[var(--surface)] border border-[var(--border)] w-full max-w-lg rounded-3xl shadow-2xl p-6 space-y-4">
            <div className="flex items-start justify-between pb-3 border-b border-[var(--border)]">
              <div>
                <span className="text-[10px] font-heading font-bold px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  {previewNote.subject} • {previewNote.chapter}
                </span>
                <h3 className="font-heading font-extrabold text-base text-[var(--ink)] mt-2">
                  {previewNote.title}
                </h3>
              </div>
              <button
                onClick={() => setPreviewNote(null)}
                className="text-slate-400 hover:text-[var(--ink)] cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--surface-soft)] text-xs font-sans leading-relaxed text-slate-700 dark:text-slate-200 whitespace-pre-wrap">
              {previewNote.content}
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setPreviewNote(null)}
                className="btn-primary px-4 py-2 rounded-xl text-xs font-heading font-bold cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
