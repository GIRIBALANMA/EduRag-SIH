import React from "react";

export default function SideNav({
  activeTab,
  setActiveTab,
  onOpenAddSubject,
  onOpenSettings,
  onOpenSupport,
  isDarkMode,
  onToggleDarkMode,
  userProfile
}) {
  return (
    <nav className="fixed left-0 top-0 h-screen w-sidebar-w bg-ivory-dim dark:bg-tertiary border-r border-line-border dark:border-outline-variant flex flex-col gap-3 py-xl items-center z-50 transition-all duration-300">
      {/* Brand Monogram */}
      <div className="mb-4 flex flex-col items-center">
        <span className="font-fraunces text-2xl font-semibold text-primary dark:text-on-primary tracking-tight">
          ER
        </span>
        <span className="font-mono text-[9px] text-amber-deep font-semibold tracking-wider mt-0.5">
          v2.4
        </span>
      </div>

      {/* Primary Navigation Tabs */}
      <div className="flex flex-col gap-3 flex-grow w-full px-3">
        {/* Active Course Tab */}
        <button
          onClick={() => setActiveTab("active-course")}
          className={`w-full aspect-square flex flex-col items-center justify-center gap-1 rounded-xl scale-95 active:scale-90 transition-all ${
            activeTab === "active-course"
              ? "bg-surface-container-high dark:bg-tertiary-container text-primary dark:text-on-primary shadow-[0_0_0_2px_rgba(201,131,42,0.55)] font-semibold"
              : "text-slate dark:text-slate-light hover:bg-surface-container-high dark:hover:bg-tertiary-container"
          }`}
          title="Active Course Workspace"
        >
          <span
            className="material-symbols-outlined text-xl"
            style={{ fontVariationSettings: activeTab === "active-course" ? "'FILL' 1" : "'FILL' 0" }}
          >
            school
          </span>
          <span className="font-mono text-[10px] tracking-tight">Course</span>
        </button>

        {/* Library Tab */}
        <button
          onClick={() => setActiveTab("library")}
          className={`w-full aspect-square flex flex-col items-center justify-center gap-1 rounded-xl scale-95 active:scale-90 transition-all ${
            activeTab === "library"
              ? "bg-surface-container-high dark:bg-tertiary-container text-primary dark:text-on-primary shadow-[0_0_0_2px_rgba(201,131,42,0.55)] font-semibold"
              : "text-slate dark:text-slate-light hover:bg-surface-container-high dark:hover:bg-tertiary-container"
          }`}
          title="Course Library & Indexed Documents"
        >
          <span
            className="material-symbols-outlined text-xl"
            style={{ fontVariationSettings: activeTab === "library" ? "'FILL' 1" : "'FILL' 0" }}
          >
            book
          </span>
          <span className="font-mono text-[10px] tracking-tight">Library</span>
        </button>

        {/* Knowledge Extractor Tab */}
        <button
          onClick={() => setActiveTab("extractor")}
          className={`w-full aspect-square flex flex-col items-center justify-center gap-1 rounded-xl scale-95 active:scale-90 transition-all ${
            activeTab === "extractor"
              ? "bg-surface-container-high dark:bg-tertiary-container text-amber-deep shadow-[0_0_0_2px_rgba(201,131,42,0.55)] font-semibold"
              : "text-slate dark:text-slate-light hover:bg-surface-container-high dark:hover:bg-tertiary-container"
          }`}
          title="Knowledge Base Extractor & LLM Enricher"
        >
          <span
            className="material-symbols-outlined text-xl text-amber-deep"
            style={{ fontVariationSettings: activeTab === "extractor" ? "'FILL' 1" : "'FILL' 0" }}
          >
            auto_awesome
          </span>
          <span className="font-mono text-[10px] tracking-tight text-center leading-tight">KB Extractor</span>
        </button>

        {/* Archive Tab */}
        <button
          onClick={() => setActiveTab("archive")}
          className={`w-full aspect-square flex flex-col items-center justify-center gap-1 rounded-xl scale-95 active:scale-90 transition-all ${
            activeTab === "archive"
              ? "bg-surface-container-high dark:bg-tertiary-container text-primary dark:text-on-primary shadow-[0_0_0_2px_rgba(201,131,42,0.55)] font-semibold"
              : "text-slate dark:text-slate-light hover:bg-surface-container-high dark:hover:bg-tertiary-container"
          }`}
          title="Archived Semesters"
        >
          <span
            className="material-symbols-outlined text-xl"
            style={{ fontVariationSettings: activeTab === "archive" ? "'FILL' 1" : "'FILL' 0" }}
          >
            inventory_2
          </span>
          <span className="font-mono text-[10px] tracking-tight">Archive</span>
        </button>
      </div>

      {/* Bottom Action Controls */}
      <div className="flex flex-col gap-2.5 w-full px-3 mt-auto">
        {/* Dark / Light Mode Toggle Button */}
        <button
          onClick={onToggleDarkMode}
          className="w-full aspect-square flex flex-col items-center justify-center gap-1 text-slate dark:text-slate-light hover:bg-surface-container-high dark:hover:bg-tertiary-container transition-colors rounded-xl scale-95 active:scale-90"
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          <span className="material-symbols-outlined text-xl">
            {isDarkMode ? "light_mode" : "dark_mode"}
          </span>
          <span className="font-mono text-[9px]">{isDarkMode ? "Light" : "Dark"}</span>
        </button>

        {/* Add Subject Button */}
        <button
          onClick={onOpenAddSubject}
          className="w-full aspect-square flex flex-col items-center justify-center gap-1 text-slate dark:text-slate-light border border-dashed border-slate-light/60 rounded-xl scale-95 active:scale-90 transition-all hover:bg-amber-deep/10 hover:border-amber-deep hover:text-amber-deep"
          title="Enroll / Upload New Subject"
        >
          <span className="material-symbols-outlined text-xl">add</span>
          <span className="font-mono text-[9px] text-center font-semibold leading-tight">
            Add Subject
          </span>
        </button>

        {/* Settings Button */}
        <button
          onClick={onOpenSettings}
          className="w-full aspect-square flex flex-col items-center justify-center gap-1 text-slate dark:text-slate-light hover:bg-surface-container-high dark:hover:bg-tertiary-container transition-colors rounded-xl scale-95 active:scale-90"
          title="Workspace Settings"
        >
          <span className="material-symbols-outlined text-xl">settings</span>
          <span className="font-mono text-[10px]">Settings</span>
        </button>

        {/* Support Button */}
        <button
          onClick={onOpenSupport}
          className="w-full aspect-square flex flex-col items-center justify-center gap-1 text-slate dark:text-slate-light hover:bg-surface-container-high dark:hover:bg-tertiary-container transition-colors rounded-xl scale-95 active:scale-90"
          title="Support & Manual"
        >
          <span className="material-symbols-outlined text-xl">help</span>
          <span className="font-mono text-[10px]">Support</span>
        </button>

        {/* User Profile Avatar */}
        <button
          onClick={onOpenSettings}
          className="w-10 h-10 rounded-full overflow-hidden border-2 border-line-border dark:border-outline-variant hover:border-amber-deep transition-colors mx-auto mt-1 relative group shadow-sm shrink-0"
          title={`${userProfile?.name || 'User'} - ${userProfile?.role || 'Admin'}`}
        >
          <img
            src={userProfile?.avatar || userProfile?.avatarUrl}
            alt={userProfile?.name || "User Avatar"}
            className="w-full h-full object-cover"
          />
        </button>
      </div>
    </nav>
  );
}
