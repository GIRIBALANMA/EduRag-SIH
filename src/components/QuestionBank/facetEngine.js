// src/components/QuestionBank/facetEngine.js
// Pure faceted search, live reachability counts, cascading rules, and empty-state relaxation ranker.

import { SUBJECT_CHAPTER_MAP } from "../../data/questionBankDataset";

/**
 * Checks whether an item matches all active multi-select filters and search query.
 */
export function matchesFilters(item, filters, searchQuery = "", isPaper = false) {
  // Free-text search match
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    if (isPaper) {
      const matchTitle = item.title?.toLowerCase().includes(q);
      const matchSubject = item.subject?.toLowerCase().includes(q);
      const matchDesc = item.description?.toLowerCase().includes(q);
      if (!matchTitle && !matchSubject && !matchDesc) return false;
    } else {
      const matchQ = item.question?.toLowerCase().includes(q);
      const matchChapter = item.chapter?.toLowerCase().includes(q);
      const matchSummary = item.solutionSummary?.toLowerCase().includes(q);
      const matchRef = item.ncertReference?.toLowerCase().includes(q);
      if (!matchQ && !matchChapter && !matchSummary && !matchRef) return false;
    }
  }

  // Multi-select facet matches
  for (const [key, selectedValues] of Object.entries(filters)) {
    if (!selectedValues || selectedValues.length === 0) continue;

    const itemValue = item[key];
    if (itemValue === undefined || itemValue === null) return false;

    // Check if itemValue is included in selectedValues (case-insensitive for safety)
    const matches = selectedValues.some(
      (v) => String(v).toLowerCase() === String(itemValue).toLowerCase()
    );
    if (!matches) return false;
  }

  return true;
}

/**
 * Filter an array of items (questions or papers)
 */
export function filterItems(items, filters, searchQuery = "", isPaper = false) {
  return items.filter((item) => matchesFilters(item, filters, searchQuery, isPaper));
}

/**
 * Computes live reachable counts for each option in each facet category.
 * Follows disjunctive/faceted search reachability rules:
 * Live count for option V in facet F = items matching all other active filters (except F) AND item[F] == V.
 */
export function computeFacetCounts(items, activeFilters, searchQuery, allFacetsConfig, isPaper = false) {
  const counts = {};

  for (const facet of allFacetsConfig) {
    const facetKey = facet.key;
    counts[facetKey] = {};

    // Base filter set for this facet category excludes this facet itself
    const otherFilters = { ...activeFilters, [facetKey]: [] };

    // Find items that match all other filters + search query
    const reachableSubset = items.filter((item) =>
      matchesFilters(item, otherFilters, searchQuery, isPaper)
    );

    // Get all candidate options for this facet
    let candidateOptions = facet.options || [];

    // Cascading rule: if facet is 'chapter', filter candidate options by selected subjects
    if (facetKey === "chapter") {
      const selectedSubjects = activeFilters.subject || [];
      if (selectedSubjects.length === 0) {
        candidateOptions = [];
      } else {
        candidateOptions = selectedSubjects.flatMap(
          (subj) => SUBJECT_CHAPTER_MAP[subj] || []
        );
      }
    }

    // Count occurrences of each option in the reachable subset
    for (const opt of candidateOptions) {
      const optStr = String(opt).toLowerCase();
      const count = reachableSubset.filter(
        (item) => String(item[facetKey] || "").toLowerCase() === optStr
      ).length;
      counts[facetKey][opt] = count;
    }
  }

  return counts;
}

/**
 * Generates relaxation suggestions when 0 items match active filters.
 * Computes for each applied filter how many items would be unlocked if removed,
 * and sorts them by yield descending.
 */
export function generateRelaxationSuggestions(items, activeFilters, searchQuery, isPaper = false) {
  const suggestions = [];

  for (const [facetKey, values] of Object.entries(activeFilters)) {
    if (!values || values.length === 0) continue;

    for (const value of values) {
      // Simulate removing this single filter value
      const relaxedFilters = {
        ...activeFilters,
        [facetKey]: values.filter((v) => v !== value)
      };

      const matchCount = filterItems(items, relaxedFilters, searchQuery, isPaper).length;

      if (matchCount > 0) {
        suggestions.push({
          facetKey,
          value,
          count: matchCount,
          gain: matchCount
        });
      }
    }
  }

  // Also check if clearing search query would unlock results if search is active
  if (searchQuery.trim()) {
    const withoutSearchCount = filterItems(items, activeFilters, "", isPaper).length;
    if (withoutSearchCount > 0) {
      suggestions.push({
        facetKey: "searchQuery",
        value: `"${searchQuery.trim()}"`,
        count: withoutSearchCount,
        gain: withoutSearchCount,
        isSearch: true
      });
    }
  }

  // Sort by highest gain descending
  return suggestions.sort((a, b) => b.gain - a.gain);
}

/**
 * Sort questions or papers
 */
export function sortItems(items, sortKey, searchQuery = "") {
  const sorted = [...items];

  switch (sortKey) {
    case "relevance":
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        return sorted.sort((a, b) => {
          const aText = (a.question || a.title || "").toLowerCase();
          const bText = (b.question || b.title || "").toLowerCase();
          const aExact = aText.includes(q) ? 1 : 0;
          const bExact = bText.includes(q) ? 1 : 0;
          if (aExact !== bExact) return bExact - aExact;
          return (b.attemptsCount || 0) - (a.attemptsCount || 0);
        });
      }
      return sorted.sort((a, b) => (b.attemptsCount || 0) - (a.attemptsCount || 0));

    case "newest":
      return sorted.sort((a, b) => {
        const yearA = parseInt(String(a.year).replace(/\D/g, ""), 10) || 0;
        const yearB = parseInt(String(b.year).replace(/\D/g, ""), 10) || 0;
        return yearB - yearA;
      });

    case "most_attempted":
      return sorted.sort((a, b) => (b.attemptsCount || 0) - (a.attemptsCount || 0));

    default:
      return sorted;
  }
}
