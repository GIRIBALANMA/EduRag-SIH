import React from "react";
import { Menu, X } from "lucide-react";

/**
 * MenuToggleButton
 * Symmetrical pill button anchored at the bottom center of the composer.
 * Toggles the input box between text input mode and the 5-item menu panel.
 */
export default function MenuToggleButton({ isOpen, onToggle }) {
  return (
    <button
      type="button"
      data-testid="btn-input-menu"
      onClick={onToggle}
      className={`absolute -bottom-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full text-[11px] font-semibold shadow-md hover:shadow-lg cursor-pointer hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5 z-20 border ${
        isOpen
          ? "bg-indigo-600 text-white border-indigo-700 dark:border-indigo-500 ring-2 ring-indigo-500/30"
          : "bg-white dark:bg-[#202020] text-slate-700 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white border-slate-200/80 dark:border-white/15"
      }`}
      title={isOpen ? "Close menu & return to input" : "Open navigation menu"}
      aria-label="Toggle navigation menu"
      aria-expanded={isOpen}
    >
      {isOpen ? (
        <>
          <X className="w-3.5 h-3.5 text-white" />
          <span>Close</span>
        </>
      ) : (
        <>
          <Menu className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
          <span>Menu</span>
        </>
      )}
    </button>
  );
}
