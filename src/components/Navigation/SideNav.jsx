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
  const navItems = [
    { id: "active-course", label: "Course", icon: "school", title: "Active Course Workspace" },
    { id: "library", label: "Library", icon: "menu_book", title: "Knowledge Library" },
    { id: "extractor", label: "KB Extractor", icon: "auto_awesome", title: "Knowledge Base Extractor" },
    { id: "archive", label: "Archive", icon: "inventory_2", title: "Archived Terms & Knowledge" },
  ];

  return (
    <nav
      className="fixed left-0 top-0 h-screen w-[var(--sidebar-width)] bg-[#111827] dark:bg-[#0d1210] border-r border-[#1f2937] dark:border-[#26302b] flex flex-col justify-between py-5 items-center z-50 transition-colors duration-200"
      aria-label="Application Navigation Rail"
    >
      {/* Top Brand Monogram */}
      <div className="flex flex-col items-center">
        <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-[#1f2937] to-[#111827] border border-[#374151] shadow-inner text-white font-bold text-lg tracking-tight select-none">
          ER
        </div>
        <span className="font-mono text-[10px] text-[var(--verified)] font-medium mt-1 select-none">
          v2.4
        </span>
      </div>

      {/* Primary Navigation Tabs */}
      <div className="flex flex-col gap-2.5 w-full px-2.5">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`group relative w-full h-[62px] flex flex-col items-center justify-center gap-1 rounded-xl transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-[#1f2937] text-white shadow-[inset_0_0_0_1.5px_var(--verified),0_0_12px_rgba(21,128,61,0.25)] font-semibold"
                  : "text-[#9ca3af] hover:text-white hover:bg-[#1f2937]/60"
              }`}
              title={item.title}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
            >
              {isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[var(--verified)] rounded-r-full" />
              )}
              <span
                className="material-symbols-outlined text-[22px] transition-transform duration-200 group-hover:scale-105"
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>
              <span className="font-sans text-[11px] tracking-tight leading-none text-center">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bottom Utility Controls */}
      <div className="flex flex-col items-center gap-2.5 w-full px-2.5 pt-3 border-t border-[#1f2937] dark:border-[#26302b]">
        {/* Dark / Light Mode Toggle */}
        <button
          onClick={onToggleDarkMode}
          className="w-10 h-10 rounded-lg flex items-center justify-center text-[#9ca3af] hover:text-white hover:bg-[#1f2937] transition-colors cursor-pointer"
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
          className="w-10 h-10 rounded-lg flex items-center justify-center text-[#9ca3af] hover:text-[var(--verified)] hover:bg-[#1f2937] transition-colors cursor-pointer"
          title="Add New Subject"
          aria-label="Add Subject"
        >
          <span className="material-symbols-outlined text-xl">add_circle</span>
        </button>

        {/* Settings */}
        <button
          onClick={onOpenSettings}
          className="w-10 h-10 rounded-lg flex items-center justify-center text-[#9ca3af] hover:text-white hover:bg-[#1f2937] transition-colors cursor-pointer"
          title="EduRAG Settings"
          aria-label="Settings"
        >
          <span className="material-symbols-outlined text-xl">settings</span>
        </button>

        {/* Support */}
        <button
          onClick={onOpenSupport}
          className="w-10 h-10 rounded-lg flex items-center justify-center text-[#9ca3af] hover:text-white hover:bg-[#1f2937] transition-colors cursor-pointer"
          title="Support & Diagnostics"
          aria-label="Support"
        >
          <span className="material-symbols-outlined text-xl">help_outline</span>
        </button>

        {/* User Profile Avatar */}
        <div
          className="w-9 h-9 rounded-full overflow-hidden border border-[#374151] mt-1 cursor-pointer hover:border-[var(--verified)] transition-colors"
          title={`${userProfile?.name || "Student"} (${userProfile?.role || "User"})`}
        >
          <img
            src={userProfile?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"}
            alt={userProfile?.name || "User profile"}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </nav>
  );
}
