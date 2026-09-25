import React from "react";
import { Volume2, VolumeX, Copy, Check } from "lucide-react";

/**
 * ResponseActionButtons
 * Ghost action bar for assistant message: Text-to-Speech, Copy, and Timestamp.
 */
export default function ResponseActionButtons({
  messageId,
  text,
  timestamp,
  isSpeaking = false,
  isCopied = false,
  onSpeak = () => {},
  onCopy = () => {}
}) {
  return (
    <div className="flex items-center justify-end gap-1.5 mt-3.5 pt-1 text-[11px] text-slate-500 dark:text-slate-400">
      {/* Audio / Text-to-Speech Toggle */}
      <button
        type="button"
        data-testid={`btn-speak-${messageId}`}
        onClick={() => onSpeak(messageId, text)}
        className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
          isSpeaking
            ? "bg-indigo-600 text-white"
            : "hover:bg-slate-100 dark:hover:bg-white/10 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
        }`}
        title={isSpeaking ? "Stop Voice" : "Listen to Explanation"}
        aria-label={isSpeaking ? "Stop speech" : "Listen to explanation"}
      >
        {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
      </button>

      {/* Copy Response Button */}
      <button
        type="button"
        data-testid={`btn-copy-${messageId}`}
        onClick={() => onCopy(messageId, text)}
        className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors cursor-pointer"
        title="Copy full response"
        aria-label="Copy response"
      >
        {isCopied ? (
          <Check className="w-3.5 h-3.5 text-emerald-600" />
        ) : (
          <Copy className="w-3.5 h-3.5" />
        )}
      </button>

      {/* Message Timestamp */}
      {timestamp && (
        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono ml-1">
          {timestamp}
        </span>
      )}
    </div>
  );
}
