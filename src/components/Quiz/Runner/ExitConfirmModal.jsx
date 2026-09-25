import React from "react";

/**
 * ExitConfirmModal
 * Full-screen overlay modal asking the user to confirm quiz exit.
 */
export default function ExitConfirmModal({
  onKeepGoing = () => {},
  onConfirmExit = () => {}
}) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-surface rounded-2xl border border-border max-w-sm w-full p-6 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-ink">Exit quiz?</h3>
        <p className="text-sm text-muted leading-relaxed">
          Your active progress in this session will be discarded. Are you sure you want to leave?
        </p>
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            data-testid="btn-cancel-exit"
            onClick={onKeepGoing}
            className="px-4 py-2 text-xs font-semibold rounded-xl border border-border text-muted hover:text-ink hover:bg-surface-hover"
          >
            Keep Going
          </button>
          <button
            type="button"
            data-testid="btn-confirm-exit"
            onClick={onConfirmExit}
            className="px-4 py-2 text-xs font-bold rounded-xl bg-missing text-white hover:bg-missing/90 shadow-xs"
          >
            Yes, Exit
          </button>
        </div>
      </div>
    </div>
  );
}
