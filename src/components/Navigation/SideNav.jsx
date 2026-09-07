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
    { id: "active-course", label: "Study Room", icon: "school", color: "text-indigo-400", title: "Active Subject & AI Doubt Solver" },
    { id: "library", label: "NCERT Books", icon: "menu_book", color: "text-sky-400", title: "10th-12th NCERT & State Board Library" },
    { id: "extractor", label: "OCR Extractor", icon: "auto_awesome", color: "text-amber-400", title: "Textbook & Note OCR Extractor" },
    { id: "archive", label: "Revision Bank", icon: "inventory_2", color: "text-emerald-400", title: "Archived Notes & High-Yield Summary" },
  ];

  return (
    <nav
      className="fixed left-0 top-0 h-screen w-[var(--sidebar-width)] bg-[#0B1120] border-r border-slate-800 flex flex-col justify-between py-4 items-center z-50 transition-colors duration-200"
      aria-label="Application Navigation Rail"
    >
      {/* Top Brand Monogram & High School Badge */}
      <div className="flex flex-col items-center">
        <div className="flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 shadow-[0_4px_16px_rgba(99,102,241,0.5)] text-white font-heading font-extrabold text-lg tracking-tight select-none">
          ER
        </div>
        <span className="font-heading text-[10px] text-indigo-300 font-extrabold mt-1 tracking-wider uppercase select-none">
          10-12th
        </span>

        {/* Study Streak Badge */}
        <div
          className="mt-2 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 text-[10px] font-bold flex items-center gap-1 cursor-default shadow-xs"
          title={`${userProfile?.streakDays || 14} Day Active Study Streak`}
        >
          <span className="text-xs">🔥</span>
          <span>{userProfile?.streakDays || 14}d</span>
        </div>
      </div>

      {/* Primary Navigation Tabs */}
      <div className="flex flex-col gap-2.5 w-full px-2">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`group relative w-full h-[58px] flex flex-col items-center justify-center gap-1 rounded-2xl transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-gradient-to-b from-indigo-600 to-indigo-800 text-white shadow-[0_0_20px_rgba(99,102,241,0.6)] font-bold border-2 border-indigo-400"
                  : "text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-700/80"
              }`}
              title={item.title}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
            >
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-indigo-300 rounded-r-full shadow-[0_0_10px_#818CF8]" />
              )}
              <span
                className={`material-symbols-outlined text-[24px] transition-transform duration-200 group-hover:scale-110 drop-shadow-sm ${
                  isActive ? "text-white" : item.color
                }`}
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>
              <span className={`font-heading text-[10.5px] tracking-tight leading-none text-center ${
                isActive ? "text-white font-bold" : "text-slate-200 font-medium"
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}

        {/* Quick High School Tools: Formulas (Σ) & PYQs (📝) - Vivid, High Contrast */}
        <div className="pt-2.5 border-t border-slate-800 flex flex-col gap-2">
          {/* Formulas Button */}
          <button
            onClick={onOpenFormulas}
            className="w-full h-[52px] rounded-2xl bg-indigo-900/50 hover:bg-indigo-600/90 border-2 border-indigo-400/80 hover:border-indigo-300 text-indigo-100 flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer group shadow-[0_0_12px_rgba(99,102,241,0.25)] hover:scale-102"
            title="High School Formula Cheat-Sheet (NCERT)"
            aria-label="Formula Cheat Sheet"
          >
            <span className="material-symbols-outlined text-xl text-cyan-300 group-hover:text-white transition-colors drop-shadow-[0_0_6px_rgba(103,232,249,0.8)] font-bold">
              functions
            </span>
            <span className="font-heading text-[10px] font-bold text-cyan-200 group-hover:text-white leading-none">
              Formulas
            </span>
          </button>

          {/* PYQs Button */}
          <button
            onClick={onOpenPyqs}
            className="w-full h-[52px] rounded-2xl bg-amber-900/50 hover:bg-amber-600/90 border-2 border-amber-400/80 hover:border-amber-300 text-amber-100 flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer group shadow-[0_0_12px_rgba(245,158,11,0.25)] hover:scale-102"
            title="10-Year Past Year Questions (PYQs)"
            aria-label="10-Year PYQs"
          >
            <span className="material-symbols-outlined text-xl text-amber-300 group-hover:text-white transition-colors drop-shadow-[0_0_6px_rgba(252,211,77,0.8)] font-bold">
              history_edu
            </span>
            <span className="font-heading text-[10px] font-bold text-amber-200 group-hover:text-white leading-none">
              PYQs
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Utility Controls - 100% Bright, Vivid & High Contrast */}
      <div className="flex flex-col items-center gap-2.5 w-full px-2 pt-3 border-t border-slate-800">
        {/* Dark / Light Mode Toggle */}
        <button
          onClick={onToggleDarkMode}
          className="w-11 h-11 rounded-2xl bg-slate-800 hover:bg-slate-700 border-2 border-amber-400 text-amber-300 hover:text-amber-200 flex items-center justify-center transition-all cursor-pointer shadow-[0_0_10px_rgba(251,191,36,0.3)] hover:scale-105"
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          aria-label="Toggle theme"
        >
          <span className="material-symbols-outlined text-2xl text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.7)]">
            {isDarkMode ? "light_mode" : "dark_mode"}
          </span>
        </button>

        {/* Add Subject Button */}
        <button
          onClick={onOpenAddSubject}
          className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-600 to-pink-500 hover:from-indigo-400 hover:to-pink-400 border-2 border-white/80 text-white flex items-center justify-center transition-all cursor-pointer shadow-[0_0_14px_rgba(99,102,241,0.5)] hover:scale-105"
          title="Add New Subject or NCERT Textbook"
          aria-label="Add Subject"
        >
          <span className="material-symbols-outlined text-2xl text-white font-bold drop-shadow-[0_0_6px_rgba(255,255,255,0.8)]">
            add_circle
          </span>
        </button>

        {/* Settings Button */}
        <button
          onClick={onOpenSettings}
          className="w-11 h-11 rounded-2xl bg-slate-800 hover:bg-slate-700 border-2 border-slate-400 hover:border-white text-slate-100 hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-sm hover:scale-105"
          title="EduRAG Settings"
          aria-label="Settings"
        >
          <span className="material-symbols-outlined text-2xl text-slate-100 hover:text-white font-bold drop-shadow-[0_0_6px_rgba(255,255,255,0.6)]">
            settings
          </span>
        </button>

        {/* User Profile Avatar with Grade Ring and Active Dot */}
        <div
          className="relative w-10 h-10 rounded-full overflow-visible mt-1 cursor-pointer hover:scale-105 transition-transform"
          title={`${userProfile?.name || "Student"} • ${userProfile?.grade || "Class 12"}`}
        >
          <img
            src={userProfile?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"}
            alt={userProfile?.name || "Student"}
            className="w-full h-full object-cover rounded-full border-2 border-indigo-400 shadow-md"
          />
          <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#0B1120] shadow-xs" />
        </div>
      </div>
    </nav>
  );
}
