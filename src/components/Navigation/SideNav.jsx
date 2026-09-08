import React, { useEffect } from "react";
import {
  BookOpen,
  MessageSquare,
  HelpCircle,
  FileQuestion,
  Archive,
  Sun,
  Moon,
  Settings,
  Flame,
  Plus,
  X
} from "lucide-react";

export default function SideNav({
  isOpen = false,
  onClose,
  activeTab,
  setActiveTab,
  onOpenAddSubject,
  onOpenSettings,
  isDarkMode,
  onToggleDarkMode,
  userProfile
}) {
  // Close drawer on Escape key
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape" && isOpen && onClose) {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const navItems = [
    {
      id: "library",
      label: "Materials",
      icon: BookOpen,
      title: "Textbooks, Guides & Subject Chapters"
    },
    {
      id: "active-course",
      label: "Study",
      icon: MessageSquare,
      title: "AI Grounded Doubt Solver & Chat"
    },
    {
      id: "quiz",
      label: "Quiz",
      icon: HelpCircle,
      title: "Active Recall Quizzes"
    },
    {
      id: "question-bank",
      label: "PYQs",
      icon: FileQuestion,
      title: "10-Year Board PYQs & Marking Schemes"
    },
    {
      id: "archive",
      label: "Archive",
      icon: Archive,
      title: "Offline Books & Notes"
    }
  ];

  return (
    <>
      {/* Backdrop overlay */}
      <div
        className={`fixed inset-0 bg-slate-900/30 dark:bg-black/50 backdrop-blur-xs z-40 transition-opacity duration-200 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <nav
        className={`fixed left-0 top-0 h-screen w-20 bg-white dark:bg-[#1E1E1E] border-r border-slate-200 dark:border-white/10 flex flex-col justify-between py-3 items-center z-50 transition-all duration-200 ease-in-out select-none shadow-xl ${
          isOpen ? "translate-x-0" : "-translate-x-full pointer-events-none"
        }`}
        aria-label="Application Navigation Drawer"
      >
        {/* Top Monogram, Close Button & Streak */}
        <div className="flex flex-col items-center gap-2.5 w-full px-2">
          <div className="flex items-center justify-between w-full px-0.5">
            <div className="flex items-center justify-center w-8 h-8 rounded-[8px] bg-indigo-600 text-white font-heading font-bold text-xs tracking-tight select-none shadow-xs">
              ER
            </div>
            <button
              onClick={onClose}
              className="w-7 h-7 flex items-center justify-center rounded-[6px] hover:bg-slate-100 dark:hover:bg-[#282828] text-slate-400 hover:text-slate-700 dark:text-white/40 dark:hover:text-white/87 transition-colors cursor-pointer"
              title="Close menu"
              aria-label="Close navigation menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Study Streak Badge */}
          <div
            className="w-full py-1 rounded-[6px] bg-slate-50 dark:bg-[#242424] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-white/60 text-[10px] font-medium flex items-center justify-center gap-1 cursor-default"
            title={`${userProfile?.streakDays || 14} Day Study Streak`}
          >
            <Flame className="w-3 h-3 text-amber-500 fill-amber-500" />
            <span>{userProfile?.streakDays || 14}d</span>
          </div>
        </div>

        {/* Primary Navigation Tabs - Soft-Cornered Rectangles */}
        <div className="flex flex-col gap-1.5 w-full px-2 items-center">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const IconComponent = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (onClose) onClose();
                }}
                className={`group relative w-full h-[54px] flex flex-col items-center justify-center gap-1 rounded-[10px] transition-all cursor-pointer ${
                  isActive
                    ? "bg-slate-100 dark:bg-[#282828] text-indigo-600 dark:text-[#A5B4FC] font-semibold border border-slate-200 dark:border-white/10 shadow-xs"
                    : "text-slate-500 dark:text-white/60 hover:text-slate-900 dark:hover:text-white/87 hover:bg-slate-50 dark:hover:bg-[#242424] border border-transparent"
                }`}
                title={item.title}
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
              >
                {isActive && (
                  <span className="absolute left-1 top-1/2 -translate-y-1/2 w-1 h-5 bg-indigo-600 dark:bg-[#A5B4FC] rounded-[2px]" />
                )}
                <IconComponent className="w-4 h-4 transition-transform group-hover:scale-105" />
                <span className="text-[10.5px] tracking-normal leading-normal text-center truncate max-w-[66px] mt-0.5 font-medium">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bottom Controls */}
        <div className="flex flex-col items-center gap-1.5 w-full px-2 pt-2.5 border-t border-slate-100 dark:border-white/10">
          {/* Dark / Light Mode Toggle */}
          <button
            onClick={onToggleDarkMode}
            className="w-full h-8 rounded-[8px] hover:bg-slate-100 dark:hover:bg-[#282828] text-slate-500 dark:text-white/60 dark:hover:text-white/87 flex items-center justify-center transition-colors cursor-pointer"
            title={isDarkMode ? "Light Mode" : "Dark Mode"}
            aria-label="Toggle theme"
          >
            {isDarkMode ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          {/* Add Subject Button */}
          <button
            onClick={() => {
              if (onClose) onClose();
              onOpenAddSubject();
            }}
            className="w-full h-8 rounded-[8px] hover:bg-slate-100 dark:hover:bg-[#282828] text-slate-500 dark:text-white/60 dark:hover:text-white/87 flex items-center justify-center transition-colors cursor-pointer"
            title="Add Subject"
            aria-label="Add Subject"
          >
            <Plus className="w-4 h-4" />
          </button>

          {/* Settings Button */}
          <button
            onClick={() => {
              if (onClose) onClose();
              onOpenSettings();
            }}
            className="w-full h-8 rounded-[8px] hover:bg-slate-100 dark:hover:bg-[#282828] text-slate-500 dark:text-white/60 dark:hover:text-white/87 flex items-center justify-center transition-colors cursor-pointer"
            title="Settings"
            aria-label="Settings"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* User Profile Avatar */}
          <div
            className="relative w-8 h-8 rounded-[8px] overflow-hidden mt-0.5 cursor-pointer border border-slate-200 dark:border-white/15"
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
    </>
  );
}
