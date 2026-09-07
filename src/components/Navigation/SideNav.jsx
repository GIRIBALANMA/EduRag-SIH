import React from "react";

export default function SideNav({
  activeTab,
  setActiveTab,
  onOpenAddSubject,
  onOpenSettings,
  onOpenSupport,
  onOpenFormulas,
  onOpenPyqs,
  isDarkMode,
  onToggleDarkMode,
  userProfile
}) {
  const navItems = [
    { id: "active-course", label: "Study Room", icon: "school", title: "Active Subject & AI Doubt Solver" },
    { id: "library", label: "NCERT Books", icon: "menu_book", title: "10th-12th NCERT & State Board Library" },
    { id: "extractor", label: "OCR Extractor", icon: "auto_awesome", title: "Textbook & Note OCR Extractor" },
    { id: "archive", label: "Revision Bank", icon: "inventory_2", title: "Archived Notes & High-Yield Summary" },
  ];

  return (
    <nav
      className="fixed left-0 top-0 h-screen w-[var(--sidebar-width)] bg-[#0B1120] dark:bg-[#070B14] border-r border-[#1E293B] flex flex-col justify-between py-4 items-center z-50 transition-colors duration-200"
      aria-label="Application Navigation Rail"
    >
      {/* Top Brand Monogram & High School Badge */}
      <div className="flex flex-col items-center">
        <div className="flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 shadow-[0_4px_16px_rgba(99,102,241,0.4)] text-white font-heading font-extrabold text-lg tracking-tight select-none">
          ER
        </div>
        <span className="font-heading text-[10px] text-indigo-400 font-bold mt-1 tracking-wider uppercase select-none">
          10-12th
        </span>

        {/* Study Streak Badge */}
        <div
          className="mt-2.5 px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-[10px] font-bold flex items-center gap-1 cursor-default"
          title={`${userProfile?.streakDays || 14} Day Active Study Streak`}
        >
          <span>🔥</span>
          <span>{userProfile?.streakDays || 14}d</span>
        </div>
      </div>

      {/* Primary Navigation Tabs */}
      <div className="flex flex-col gap-2 w-full px-2">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`group relative w-full h-[58px] flex flex-col items-center justify-center gap-1 rounded-xl transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-gradient-to-b from-indigo-900/60 to-indigo-950/80 text-white shadow-[inset_0_0_0_1.5px_#6366F1,0_0_16px_rgba(99,102,241,0.3)] font-semibold"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/60"
              }`}
              title={item.title}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
            >
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-indigo-500 rounded-r-full shadow-[0_0_8px_#6366F1]" />
              )}
              <span
                className="material-symbols-outlined text-[22px] transition-transform duration-200 group-hover:scale-110"
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>
              <span className="font-heading text-[10.5px] tracking-tight leading-none text-center">
                {item.label}
              </span>
            </button>
          );
        })}

        {/* Quick High School Tools: Formulas & PYQs */}
        <div className="pt-2 border-t border-slate-800/80 flex flex-col gap-1.5">
          <button
            onClick={onOpenFormulas}
            className="w-full h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-indigo-400 hover:bg-slate-800 transition-all cursor-pointer group"
            title="Formula & Law Cheat-Sheet"
            aria-label="Formulas"
          >
            <span className="material-symbols-outlined text-xl group-hover:scale-110 transition-transform">
              functions
            </span>
          </button>

          <button
            onClick={onOpenPyqs}
            className="w-full h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-amber-400 hover:bg-slate-800 transition-all cursor-pointer group"
            title="10-Year Past Year Questions (PYQ)"
            aria-label="PYQs"
          >
            <span className="material-symbols-outlined text-xl group-hover:scale-110 transition-transform">
              history_edu
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Utility Controls */}
      <div className="flex flex-col items-center gap-2 w-full px-2 pt-3 border-t border-[#1E293B]">
        {/* Dark / Light Mode Toggle */}
        <button
          onClick={onToggleDarkMode}
          className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          aria-label="Toggle theme"
        >
          <span className="material-symbols-outlined text-xl">
            {isDarkMode ? "light_mode" : "dark_mode"}
          </span>
        </button>

        {/* Add Subject */}
        <button
          onClick={onOpenAddSubject}
          className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-indigo-400 hover:bg-slate-800 transition-colors cursor-pointer"
          title="Add New Subject or NCERT Textbook"
          aria-label="Add Subject"
        >
          <span className="material-symbols-outlined text-xl">add_circle</span>
        </button>

        {/* Settings */}
        <button
          onClick={onOpenSettings}
          className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          title="EduRAG Settings"
          aria-label="Settings"
        >
          <span className="material-symbols-outlined text-xl">settings</span>
        </button>

        {/* User Profile Avatar with Grade Pill */}
        <div
          className="w-9 h-9 rounded-full overflow-hidden border-2 border-indigo-500/50 mt-1 cursor-pointer hover:border-indigo-400 transition-colors shadow-sm"
          title={`${userProfile?.name || "Student"} • ${userProfile?.grade || "Class 12"}`}
        >
          <img
            src={userProfile?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"}
            alt={userProfile?.name || "Student"}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </nav>
  );
}
