import React, { useState } from "react";
import { ChevronDown, ChevronRight, X } from "lucide-react";
import FacetChip from "./FacetChip";

/**
 * FacetGroup
 * Collapsible facet category container.
 * Supports active badge, clear-group action, and cascading disabled states.
 */
export default function FacetGroup({
  facetKey,
  label,
  options = [],
  counts = {},
  selectedValues = [],
  defaultOpen = false,
  isCascading = false,
  isDisabled = false,
  disabledHint = "",
  onToggle,
  onClearGroup
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const activeCount = selectedValues.length;

  return (
    <div className="border-b border-slate-200/70 dark:border-slate-800/80 py-3 last:border-b-0">
      {/* Category Header */}
      <div className="flex items-center justify-between gap-1 select-none">
        <button
          type="button"
          onClick={() => !isDisabled && setIsOpen(!isOpen)}
          disabled={isDisabled}
          className={`flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase transition-colors text-left flex-1 py-1 ${
            isDisabled
              ? "text-slate-400 dark:text-slate-600 cursor-not-allowed"
              : "text-slate-800 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer"
          }`}
        >
          {isOpen && !isDisabled ? (
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          ) : (
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          )}
          <span>{label}</span>

          {activeCount > 0 && (
            <span className="ml-1.5 inline-flex items-center px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-indigo-600 text-white leading-tight">
              {activeCount}
            </span>
          )}
        </button>

        {/* Clear Group Button */}
        {activeCount > 0 && (
          <button
            type="button"
            onClick={() => onClearGroup(facetKey)}
            title={`Clear all ${label} filters`}
            className="text-[11px] text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 transition-colors p-1"
          >
            <X className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Cascading Disabled Notice */}
      {isDisabled && (
        <div className="mt-1.5 text-[11px] text-slate-400 dark:text-slate-500 italic px-2 py-1 bg-slate-50 dark:bg-slate-900/40 rounded border border-dashed border-slate-200 dark:border-slate-800">
          {disabledHint || "Not available under current selection"}
        </div>
      )}

      {/* Options List */}
      {!isDisabled && isOpen && (
        <div className="mt-2 space-y-1 pl-1 max-h-56 overflow-y-auto pr-1">
          {options.length === 0 ? (
            <div className="text-[11px] text-slate-400 py-1 pl-2">No options found.</div>
          ) : (
            options.map((option) => {
              const count = counts[option] ?? 0;
              const isSelected = selectedValues.some(
                (v) => String(v).toLowerCase() === String(option).toLowerCase()
              );

              return (
                <FacetChip
                  key={option}
                  facetKey={facetKey}
                  label={option}
                  count={count}
                  isSelected={isSelected}
                  onToggle={onToggle}
                />
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
