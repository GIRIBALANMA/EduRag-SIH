import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  Plus,
  Search,
  BookOpen,
  MessageSquare,
  HelpCircle,
  FileQuestion,
  Archive,
  Settings,
  Sun,
  Moon,
  Flame,
  ChevronDown,
  ChevronRight,
  MoreVertical,
  X,
  Sparkles,
  BookMarked,
  SquarePen
} from "lucide-react";

export default function SideNav({
  isExpanded,
  onToggleExpanded,
  activeTab,
  setActiveTab,
  onNewChat,
  onOpenAddSubject,
  onOpenSettings,
  isDarkMode,
  onToggleDarkMode,
  userProfile,
  currentCourse,
  courses = []
}) {
  const [isRecentOpen, setIsRecentOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Close search on Escape key
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setIsSearchOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navItems = [
    {
      id: "library",
      label: "Materials",
      icon: BookOpen,
      tooltip: "Textbooks & Chapters",
      route: "/"
    },
    {
      id: "active-course",
      label: "Study",
      icon: MessageSquare,
      tooltip: "AI Doubt Solver",
      route: "/study"
    },
    {
      id: "quiz",
      label: "Quiz",
      icon: HelpCircle,
      tooltip: "Active Recall Quizzes",
      route: "/quiz"
    },
    {
      id: "question-bank",
      label: "PYQs",
      icon: FileQuestion,
      tooltip: "10-Yr Board PYQs",
      route: "/question-bank"
    },
    {
      id: "archive",
      label: "Archive",
      icon: Archive,
      tooltip: "Saved Bookmarks",
      route: "/archive"
    }
  ];

  // Sample recent doubts/topics for the history drawer
  const recentTopics = [
    { id: "rec-1", title: "Lenz's Law & Energy Conservation", subject: "Physics", timestamp: "Today" },
    { id: "rec-2", title: "First Order Kinetics Derivation", subject: "Chemistry", timestamp: "Yesterday" },
    { id: "rec-3", title: "Lac Operon Regulatory Mechanism", subject: "Biology", timestamp: "2d ago" },
    { id: "rec-4", title: "Scalar Triple Product Invariants", subject: "Mathematics", timestamp: "3d ago" }
  ];

  return (
    <aside
      className={`relative shrink-0 h-screen select-none transition-all duration-300 ease-in-out z-40 border-r border-slate-200/80 dark:border-slate-800/80 ${
        isExpanded ? "w-64 sm:w-72 overflow-hidden" : "w-[68px] overflow-visible"
      } bg-[#F8FAFD] dark:bg-[#1E1F20] text-slate-800 dark:text-slate-200 flex flex-col justify-between shadow-xs`}
      aria-label="Side Navigation"
    >
      {/* ─── Top Section: Hamburger & New Chat ─── */}
      <div className="flex flex-col gap-3 p-3 w-full shrink-0 overflow-visible">
        {/* Row 1: Hamburger Toggle */}
        {!isExpanded ? (
          <div className="flex items-center justify-center h-10 w-full overflow-visible">
            <div className="relative group flex justify-center">
              <button
                onClick={(e) => {
                  e.currentTarget.blur();
                  onToggleExpanded();
                }}
                className="w-10 h-10 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-[#282A2C] transition-colors duration-150 cursor-pointer"
                aria-label="Main menu"
              >
                <Menu className="w-5 h-5 stroke-[2]" />
              </button>
              <div className="m3-hover-indicator">
                Main menu
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between h-10 w-full px-1">
            <button
              onClick={(e) => {
                e.currentTarget.blur();
                onToggleExpanded();
              }}
              className="w-10 h-10 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-[#282A2C] transition-colors duration-150 cursor-pointer"
              aria-label="Collapse menu"
              title="Collapse menu"
            >
              <Menu className="w-5 h-5 stroke-[2]" />
            </button>

            <div className="flex items-center gap-1.5 pr-2 animate-entrance">
              <span className="font-heading font-bold text-sm tracking-tight text-slate-900 dark:text-white">
                EduRAG
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-semibold">
                v2
              </span>
            </div>
          </div>
        )}

        {/* Row 2: New Chat Action */}
        <div className="w-full pt-1 overflow-visible">
          {isExpanded ? (
            <Link
              to="/study"
              onClick={() => {
                if (setActiveTab) setActiveTab("active-course");
                if (onNewChat) onNewChat();
              }}
              className="w-full h-11 px-4 rounded-full bg-slate-200/70 hover:bg-slate-200 dark:bg-[#282A2C] dark:hover:bg-[#333538] text-slate-800 dark:text-slate-200 font-medium text-xs flex items-center gap-3 transition-colors duration-150 cursor-pointer shadow-xs"
              aria-label="New chat"
            >
              <SquarePen className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400 shrink-0 stroke-[2]" />
              <span className="truncate font-medium text-[13px]">New chat</span>
            </Link>
          ) : (
            <div className="flex justify-center w-full overflow-visible">
              <div className="relative group flex justify-center">
                <Link
                  to="/study"
                  onClick={() => {
                    if (setActiveTab) setActiveTab("active-course");
                    if (onNewChat) onNewChat();
                  }}
                  className="w-10 h-10 rounded-full bg-slate-200/80 hover:bg-slate-300/80 dark:bg-[#282A2C] dark:hover:bg-[#333538] text-slate-800 dark:text-slate-100 flex items-center justify-center transition-colors duration-150 cursor-pointer shadow-xs"
                  aria-label="New chat"
                >
                  <SquarePen className="w-4.5 h-4.5 stroke-[2]" />
                </Link>
                {/* Butter-Smooth M3-Style On-Hover Indicator */}
                <div className="m3-hover-indicator">
                  New chat
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ─── Middle Section: Navigation Items & History ─── */}
      <div className={`flex-1 px-3 py-2 space-y-4 ${isExpanded ? "overflow-y-auto scrollbar-none" : "overflow-visible"}`}>
        {/* Navigation Items Group */}
        <nav className="flex flex-col gap-1 w-full overflow-visible" aria-label="Main Navigation">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;

            if (!isExpanded) {
              // Collapsed Item: Icon-only centered circular button with butter-smooth hover capsule
              return (
                <div key={item.id} className="relative group flex justify-center py-0.5 overflow-visible">
                  <Link
                    to={item.route}
                    onClick={() => setActiveTab && setActiveTab(item.id)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? "bg-[#DDE3EA] dark:bg-[#004A77] text-[#041E49] dark:text-[#C2E7FF] font-semibold"
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white"
                    }`}
                    aria-label={item.label}
                  >
                    <Icon className="w-5 h-5 stroke-[1.8]" />
                  </Link>

                  {/* Butter-Smooth Pill On-Hover Indicator */}
                  <div className="m3-hover-indicator">
                    {item.label}
                  </div>
                </div>
              );
            }

            // Expanded Item: Wide row with icon and label
            return (
              <Link
                key={item.id}
                to={item.route}
                onClick={() => setActiveTab && setActiveTab(item.id)}
                className={`w-full h-11 px-3.5 rounded-full flex items-center gap-3.5 text-xs font-medium transition-all duration-200 cursor-pointer group hover:translate-x-1 ${
                  isActive
                    ? "bg-[#DDE3EA] dark:bg-[#004A77] text-[#041E49] dark:text-[#C2E7FF] font-semibold shadow-xs"
                    : "text-slate-700 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white"
                }`}
                aria-label={item.label}
                title={item.label}
              >
                <Icon className={`w-4 h-4 shrink-0 transition-transform duration-200 ease-out group-hover:scale-115 ${isActive ? "text-indigo-600 dark:text-indigo-300" : ""}`} />
                <span className="truncate text-[13px]">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Expanded Recent History Section */}
        {isExpanded && (
          <div className="pt-3 border-t border-slate-200/60 dark:border-slate-800 animate-entrance">
            {/* Header / Toggle */}
            <div className="flex items-center justify-between px-2 pb-2">
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Recent
              </span>
              <button
                onClick={() => setIsRecentOpen(!isRecentOpen)}
                className="p-1 rounded text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
              >
                {isRecentOpen ? (
                  <ChevronDown className="w-3.5 h-3.5" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            {/* List of Recent Topics */}
            {isRecentOpen && (
              <div className="space-y-0.5">
                {recentTopics.map((top) => (
                  <button
                    key={top.id}
                    onClick={() => {
                      setActiveTab("active-course");
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-white/10 hover:translate-x-1.5 transition-all duration-200 ease-out flex items-center justify-between group cursor-pointer"
                  >
                    <div className="truncate pr-2 flex-1">
                      <p className="truncate text-xs font-normal group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                        {top.title}
                      </p>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {top.subject} • {top.timestamp}
                      </span>
                    </div>
                    <div
                      className="opacity-0 group-hover:opacity-100 p-1 rounded-full hover:bg-slate-300/60 dark:hover:bg-white/20 transition-all duration-150 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 shrink-0"
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                      title="Topic options"
                    >
                      <MoreVertical className="w-3.5 h-3.5" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* ─── Bottom Section: Settings, Theme & User Account ─── */}
      <div className="p-3 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col gap-1 shrink-0 overflow-visible">
        {/* Study Streak Chip */}
        {isExpanded ? (
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/40 text-amber-800 dark:text-amber-300 text-xs mb-1 hover:shadow-xs transition-all duration-200 group cursor-default">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span className="font-semibold text-xs">
                {userProfile?.streakDays || 14} Days Streak
              </span>
            </div>
            <span className="text-[10px] font-mono opacity-80">Active</span>
          </div>
        ) : (
          <div className="relative group flex justify-center mb-1 overflow-visible">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/60 cursor-default"
            >
              <Flame className="w-4 h-4 fill-current" />
            </div>
            {/* Butter-Smooth Pill On-Hover Indicator */}
            <div className="m3-hover-indicator">
              {userProfile?.streakDays || 14} Day Streak
            </div>
          </div>
        )}

        {/* Theme Toggle Button */}
        {isExpanded ? (
          <button
            onClick={onToggleDarkMode}
            className="w-full h-10 px-3.5 rounded-full flex items-center gap-3 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-white/10 hover:translate-x-1 transition-all duration-200 cursor-pointer group active:scale-98"
          >
            {isDarkMode ? (
              <Sun className="w-4 h-4 text-amber-400 shrink-0" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600 dark:text-slate-400 shrink-0" />
            )}
            <span className="truncate text-xs">
              {isDarkMode ? "Light Mode" : "Dark Mode"}
            </span>
          </button>
        ) : (
          <div className="relative group flex justify-center overflow-visible">
            <button
              onClick={onToggleDarkMode}
              className="w-10 h-10 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-200/80 dark:hover:bg-white/10 transition-colors duration-150 cursor-pointer"
              aria-label={isDarkMode ? "Light mode" : "Dark mode"}
            >
              {isDarkMode ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
            {/* Butter-Smooth Pill On-Hover Indicator */}
            <div className="m3-hover-indicator">
              {isDarkMode ? "Light mode" : "Dark mode"}
            </div>
          </div>
        )}

        {/* Settings Button */}
        {isExpanded ? (
          <button
            onClick={onOpenSettings}
            className="w-full h-10 px-3.5 rounded-full flex items-center gap-3 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-200/80 dark:hover:bg-white/10 hover:translate-x-1 transition-all duration-200 cursor-pointer group active:scale-98"
          >
            <Settings className="w-4 h-4 text-slate-500 shrink-0" />
            <span className="truncate text-xs">Settings</span>
          </button>
        ) : (
          <div className="relative group flex justify-center overflow-visible">
            <button
              onClick={onOpenSettings}
              className="w-10 h-10 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-slate-200/80 dark:hover:bg-white/10 transition-colors duration-150 cursor-pointer"
              aria-label="Settings"
            >
              <Settings className="w-4 h-4" />
            </button>
            {/* Butter-Smooth Pill On-Hover Indicator */}
            <div className="m3-hover-indicator">
              Settings
            </div>
          </div>
        )}

        {/* User Account Profile */}
        {isExpanded ? (
          <div className="pt-2 mt-1 border-t border-slate-200/60 dark:border-slate-800 flex items-center gap-3 px-1.5 py-1 rounded-xl hover:bg-slate-200/50 dark:hover:bg-white/5 transition-all duration-200 cursor-pointer group">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 text-white flex items-center justify-center text-xs font-bold shrink-0 shadow-xs">
              {userProfile?.name?.charAt(0) || "D"}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                {userProfile?.name || "Dhanu Ragavi"}
              </p>
              <p className="text-[11px] text-slate-400 truncate">
                {userProfile?.grade || "Class 12"} • CBSE
              </p>
            </div>
          </div>
        ) : (
          <div className="relative group flex justify-center pt-1 overflow-visible">
            <div
              className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 text-white flex items-center justify-center text-xs font-bold shadow-xs cursor-pointer hover:opacity-90 transition-opacity"
            >
              {userProfile?.name?.charAt(0) || "D"}
            </div>
            {/* Butter-Smooth Pill On-Hover Indicator */}
            <div className="m3-hover-indicator">
              {userProfile?.name || "Dhanu Ragavi"}
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
