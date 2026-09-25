import React, { useState, useEffect, useRef, useMemo } from "react";
import ResultCard from "./ResultCard";

const LIST_ITEM_HEIGHT = 175; // Approx px per list item
const GRID_ROW_HEIGHT = 220; // Approx px per grid row (2 columns)
const OVERSCAN = 4;

/**
 * ResultsList
 * Virtualized (windowed) rendering for question & paper cards.
 * Renders only visible items + overscan buffer, keeping DOM lightweight at scale.
 */
export default function ResultsList({
  items = [],
  resultMode = "questions",
  viewMode = "list",
  onItemClick
}) {
  const containerRef = useRef(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [containerHeight, setContainerHeight] = useState(800);

  // Monitor scroll position on parent/container
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Use closest scrollable ancestor if container itself isn't scrollable
    const scrollParent = el.closest(".overflow-y-auto") || window;

    const handleScroll = () => {
      if (scrollParent === window) {
        setScrollTop(window.scrollY);
      } else {
        setScrollTop(scrollParent.scrollTop);
      }
    };

    const handleResize = () => {
      if (scrollParent === window) {
        setContainerHeight(window.innerHeight);
      } else {
        setContainerHeight(scrollParent.clientHeight);
      }
    };

    scrollParent.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    handleResize();

    return () => {
      scrollParent.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // For grid mode, group items in pairs of 2
  const isGrid = viewMode === "grid";
  const rowHeight = isGrid ? GRID_ROW_HEIGHT : LIST_ITEM_HEIGHT;

  const rows = useMemo(() => {
    if (!isGrid) {
      return items.map((item) => [item]);
    }
    const chunked = [];
    for (let i = 0; i < items.length; i += 2) {
      chunked.push(items.slice(i, i + 2));
    }
    return chunked;
  }, [items, isGrid]);

  const totalRows = rows.length;
  const totalHeight = totalRows * rowHeight;

  // Window calculation
  const startIndex = Math.max(0, Math.floor(scrollTop / rowHeight) - OVERSCAN);
  const visibleCount = Math.ceil(containerHeight / rowHeight) + OVERSCAN * 2;
  const endIndex = Math.min(totalRows, startIndex + visibleCount);

  const visibleRows = rows.slice(startIndex, endIndex);
  const topOffset = startIndex * rowHeight;

  return (
    <div ref={containerRef} className="relative w-full" style={{ minHeight: `${totalHeight}px` }}>
      <div
        className="w-full space-y-3"
        style={{
          transform: `translateY(${topOffset}px)`,
          position: "absolute",
          top: 0,
          left: 0,
          right: 0
        }}
      >
        {visibleRows.map((rowGroup, rowIdx) => {
          const actualRowIndex = startIndex + rowIdx;

          if (isGrid) {
            return (
              <div key={`row-${actualRowIndex}`} className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {rowGroup.map((item) => (
                  <ResultCard
                    key={item.id}
                    item={item}
                    resultMode={resultMode}
                    viewMode="grid"
                    onClick={onItemClick}
                  />
                ))}
              </div>
            );
          }

          const item = rowGroup[0];
          return (
            <ResultCard
              key={item.id}
              item={item}
              resultMode={resultMode}
              viewMode="list"
              onClick={onItemClick}
            />
          );
        })}
      </div>
    </div>
  );
}
