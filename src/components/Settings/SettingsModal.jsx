import React, { useState } from "react";

export default function SettingsModal({ isOpen, onClose, userProfile }) {
  const [similarityThreshold, setSimilarityThreshold] = useState(0.85);
  const [chunkSize, setChunkSize] = useState("512");
  const [enableGroundingStrictness, setEnableGroundingStrictness] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-primary/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-surface-high-contrast border border-line-border rounded-xl shadow-xl max-w-lg w-full p-6 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center pb-4 border-b border-line-border">
          <h3 className="font-fraunces text-xl font-semibold text-primary flex items-center gap-2">
            <span className="material-symbols-outlined text-amber-deep">tune</span>
            Workspace & RAG Settings
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 text-slate hover:text-primary hover:bg-surface-container rounded-lg transition-colors"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>

        <div className="py-5 flex flex-col gap-5 font-inter text-sm">
          <div className="flex items-center gap-4 bg-ivory-dim/50 p-3 rounded-lg border border-line-border">
            <img
              src={userProfile.avatar}
              alt={userProfile.name}
              className="w-12 h-12 rounded-full border border-amber-deep object-cover"
            />
            <div>
              <h4 className="font-fraunces text-sm font-semibold text-primary">
                {userProfile.name}
              </h4>
              <p className="font-mono text-xs text-slate">{userProfile.role}</p>
              <p className="font-mono text-[10px] text-amber-deep font-semibold">
                {userProfile.institution}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-mono text-xs font-bold text-primary uppercase tracking-wider">
              Retrieval & Grounding Parameters
            </h4>

            <div>
              <div className="flex justify-between text-xs font-mono mb-1">
                <span className="text-slate font-semibold">Cosine Similarity Threshold:</span>
                <span className="text-amber-deep font-bold">{similarityThreshold}</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="0.95"
                step="0.05"
                value={similarityThreshold}
                onChange={(e) => setSimilarityThreshold(parseFloat(e.target.value))}
                className="w-full accent-amber-deep cursor-pointer"
              />
            </div>

            <div className="flex justify-between items-center py-2 border-t border-line-border/50">
              <div>
                <span className="block font-mono text-xs font-semibold text-primary">
                  Token Chunk Size
                </span>
                <span className="text-xs text-slate">Determines vector snippet granularity</span>
              </div>
              <select
                value={chunkSize}
                onChange={(e) => setChunkSize(e.target.value)}
                className="font-mono text-xs bg-ivory-dim border border-line-border rounded px-2 py-1 text-primary focus:outline-none"
              >
                <option value="256">256 tokens</option>
                <option value="512">512 tokens (Default)</option>
                <option value="1024">1024 tokens</option>
              </select>
            </div>

            <div className="flex justify-between items-center py-2 border-t border-line-border/50">
              <div>
                <span className="block font-mono text-xs font-semibold text-primary">
                  Strict Grounding Enforcement
                </span>
                <span className="text-xs text-slate">Refuse answers without exact textbook citations</span>
              </div>
              <input
                type="checkbox"
                checked={enableGroundingStrictness}
                onChange={(e) => setEnableGroundingStrictness(e.target.checked)}
                className="w-4 h-4 accent-amber-deep rounded cursor-pointer"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-line-border flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 font-mono text-xs font-semibold bg-primary text-on-primary hover:bg-primary-container rounded-lg transition-colors"
          >
            Save & Apply Settings
          </button>
        </div>
      </div>
    </div>
  );
}
