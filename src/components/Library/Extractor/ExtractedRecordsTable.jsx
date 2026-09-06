import React, { useState } from "react";

export default function ExtractedRecordsTable({
  records = [],
  onImportSelected,
  onNavigateToCourse
}) {
  const [selectedIds, setSelectedIds] = useState(() => records.map((r) => r.id));

  const toggleSelectAll = () => {
    if (selectedIds.length === records.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(records.map((r) => r.id));
    }
  };

  const toggleRecord = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleImport = () => {
    const selected = records.filter((r) => selectedIds.includes(r.id));
    if (onImportSelected) {
      onImportSelected(selected);
    }
  };

  return (
    <div className="space-y-4 font-sans">
      {/* Table Actions Header */}
      <div className="flex items-center justify-between flex-wrap gap-3 pb-2 border-b border-[var(--border)]">
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-xs font-semibold text-[var(--ink)] cursor-pointer">
            <input
              type="checkbox"
              checked={selectedIds.length === records.length && records.length > 0}
              onChange={toggleSelectAll}
              className="rounded text-[var(--verified)] focus:ring-[var(--verified)] cursor-pointer"
            />
            <span>Select All ({selectedIds.length} / {records.length})</span>
          </label>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleImport}
            disabled={selectedIds.length === 0}
            className="px-4 py-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent)]/90 text-white font-semibold text-xs transition-colors cursor-pointer disabled:opacity-40 flex items-center gap-1.5 shadow-xs"
          >
            <span className="material-symbols-outlined text-sm">cloud_download</span>
            Import Selected to Course ({selectedIds.length})
          </button>
        </div>
      </div>

      {/* 18. Structured Records Table */}
      <div className="border border-[var(--border)] rounded-2xl overflow-hidden bg-[var(--surface)] shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[var(--surface-soft)] font-mono text-[11px] text-[var(--muted)] border-b border-[var(--border)]">
              <tr>
                <th className="p-3.5 w-10"></th>
                <th className="p-3.5 font-semibold">Concept</th>
                <th className="p-3.5 font-semibold">Definition / Excerpt</th>
                <th className="p-3.5 font-semibold">Page</th>
                <th className="p-3.5 font-semibold">Type</th>
                <th className="p-3.5 font-semibold">Bloom Level</th>
                <th className="p-3.5 font-semibold">Confidence</th>
                <th className="p-3.5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] font-sans">
              {records.map((rec) => {
                const isChecked = selectedIds.includes(rec.id);
                return (
                  <tr
                    key={rec.id}
                    className={`hover:bg-[var(--surface-soft)]/60 transition-colors ${
                      isChecked ? "bg-[var(--verified-soft)]/20" : ""
                    }`}
                  >
                    <td className="p-3.5">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleRecord(rec.id)}
                        className="rounded text-[var(--verified)] focus:ring-[var(--verified)] cursor-pointer"
                      />
                    </td>
                    <td className="p-3.5 font-semibold text-[var(--ink)] whitespace-nowrap">
                      {rec.concept || rec.title || "Binary Search"}
                    </td>
                    <td className="p-3.5 text-[var(--ink-soft)] max-w-sm leading-relaxed">
                      {rec.definition || rec.summary || rec.text}
                    </td>
                    <td className="p-3.5 font-mono text-[var(--muted)] whitespace-nowrap">
                      {rec.page || `Page ${rec.page_start || 47}`}
                    </td>
                    <td className="p-3.5 whitespace-nowrap">
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[var(--surface-soft)] border border-[var(--border)] text-[var(--ink)]">
                        {rec.type || "Concept"}
                      </span>
                    </td>
                    <td className="p-3.5 whitespace-nowrap font-mono text-[11px] text-[var(--accent)] font-semibold">
                      {rec.bloom_level || "Understand"}
                    </td>
                    <td className="p-3.5 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--verified)] font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--verified)]" />
                        {rec.confidenceScore ? `${Math.round(rec.confidenceScore * 100)}%` : "94%"}
                      </span>
                    </td>
                    <td className="p-3.5 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1 font-mono text-[11px]">
                        <button
                          onClick={() => alert(`Reviewing concept schema for ${rec.concept || "Record"}`)}
                          className="px-2 py-1 rounded hover:bg-[var(--surface-soft)] text-[var(--muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                        >
                          Review
                        </button>
                        <button
                          onClick={() => {
                            if (onImportSelected) onImportSelected([rec]);
                          }}
                          className="px-2.5 py-1 rounded bg-[var(--surface-soft)] hover:bg-[var(--border)] text-[var(--ink)] font-semibold transition-colors cursor-pointer"
                        >
                          Import
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
