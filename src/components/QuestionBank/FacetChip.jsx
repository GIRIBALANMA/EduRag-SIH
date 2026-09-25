import React from "react";
import { Check } from "lucide-react";

/**
 * FacetChip
 * Single selectable option with live count.
 * Grays out / disables when count === 0 under current filters.
 */
export default function FacetChip({
  facetKey,
  label,
  count = 0,
  isSelected = false,
  onToggle
}) {
  const isDisabled = count === 0 && !isSelected;

  const handleClick = () => {
    if (isDisabled) return;
    onToggle(facetKey, label);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isDisabled}
      className={`group w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-all text-left ${
        isSelected
          ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-medium border border-indigo-200/80 dark:border-indigo-800/60 shadow-xs"
          : isDisabled
          ? "opacity-45 text-slate-400 dark:text-slate-600 bg-slate-50/50 dark:bg-slate-900/20 cursor-not-allowed border border-transparent"
          : "text-slate-700 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/60 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 cursor-pointer"
      }`}
      title={
        isDisabled
          ? `No matching questions available for "${label}" with current filters`
          : `${label} (${count} reachable)`
      }
    >
      <div className="flex items-center gap-2 min-w-0 pr-2">
        <span
          className={`w-3.5 h-3.5 rounded flex items-center justify-center border text-[10px] shrink-0 transition-colors ${
            isSelected
              ? "bg-indigo-600 border-indigo-600 text-white"
              : isDisabled
              ? "border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800"
              : "border-slate-300 dark:border-slate-600 group-hover:border-slate-400 dark:group-hover:border-slate-500 bg-white dark:bg-slate-900"
          }`}
        >
          {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
        </span>
        <span className="truncate">{label}</span>
      </div>

      <span
        className={`text-[11px] font-mono px-1.5 py-0.5 rounded shrink-0 transition-colors ${
          isSelected
            ? "bg-indigo-100/70 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200"
            : isDisabled
            ? "text-slate-400 dark:text-slate-600"
            : "text-slate-500 dark:text-slate-400 group-hover:bg-slate-200/60 dark:group-hover:bg-slate-700/60"
        }`}
      >
        {count}
      </span>
    </button>
  );
}
