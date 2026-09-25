import React from "react";
import { Lightbulb } from "lucide-react";

/**
 * HintDrawer
 * Collapsible hint panel. Only renders if a hint string is provided.
 */
export default function HintDrawer({
  hint = "",
  isOpen = false,
  onToggle = () => {}
}) {
  if (!hint) return null;

  return (
    <div className="mt-6 pt-4 border-t border-border/60">
      <button
        type="button"
        data-testid="btn-toggle-hint"
        onClick={onToggle}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-accent transition-colors"
      >
        <Lightbulb className="w-4 h-4 text-amber-500" />
        <span>{isOpen ? "Hide Pedagogical Hint" : "Need a Hint? (Does not penalize score)"}</span>
      </button>

      {isOpen && (
        <div className="mt-2.5 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs leading-relaxed animate-in fade-in duration-200">
          <span className="font-bold mr-1">Hint:</span>
          {hint}
        </div>
      )}
    </div>
  );
}
