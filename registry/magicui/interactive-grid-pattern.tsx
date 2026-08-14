"use client";

import {
  memo,
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import { cn } from "@/lib/utils";

type InteractiveGridPatternProps = {
  /** Cell width in px. */
  width?: number;
  /** Cell height in px. */
  height?: number;
  /**
   * Fixed [columns, rows]. Omit to auto-fit the nearest positioned ancestor —
   * a fixed count either leaves the container uncovered on wide viewports or
   * renders thousands of off-screen rects to compensate.
   */
  squares?: [number, number];
  className?: string;
  squaresClassName?: string;
};

export function InteractiveGridPattern({
  width = 72,
  height = 72,
  squares,
  className,
  squaresClassName,
}: InteractiveGridPatternProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const measured = useAutoFitSquares(svgRef, width, height, !squares);
  const [horizontal, vertical] = squares ?? measured;

  const [hoveredSquare, setHoveredSquare] = useState<number | null>(null);
  const handleEnter = useCallback((index: number) => setHoveredSquare(index), []);
  const handleLeave = useCallback(() => setHoveredSquare(null), []);

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      width={width * horizontal}
      height={height * vertical}
      className={cn("absolute inset-0 h-full w-full", className)}
    >
      {Array.from({ length: horizontal * vertical }, (_, index) => (
        <GridSquare
          key={index}
          index={index}
          x={(index % horizontal) * width}
          y={Math.floor(index / horizontal) * height}
          width={width}
          height={height}
          isHovered={hoveredSquare === index}
          onEnter={handleEnter}
          onLeave={handleLeave}
          className={squaresClassName}
        />
      ))}
    </svg>
  );
}

type GridSquareProps = {
  index: number;
  x: number;
  y: number;
  width: number;
  height: number;
  isHovered: boolean;
  onEnter: (index: number) => void;
  onLeave: () => void;
  className?: string;
};

/**
 * Memoised so a hover change repaints the two affected cells rather than
 * reconciling every cell in the grid.
 */
const GridSquare = memo(function GridSquare({
  index,
  x,
  y,
  width,
  height,
  isHovered,
  onEnter,
  onLeave,
  className,
}: GridSquareProps) {
  return (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      onMouseEnter={() => onEnter(index)}
      onMouseLeave={onLeave}
      className={cn(
        "stroke-line transition-all duration-100 ease-in-out not-[&:hover]:duration-1000",
        isHovered ? "fill-accent/10" : "fill-transparent",
        className,
      )}
    />
  );
});

/**
 * Tracks how many cells it takes to cover the element's box, remeasuring on
 * resize. Returns [columns, rows] — [0, 0] until the first measurement, so the
 * server render and the first client render agree.
 */
function useAutoFitSquares(
  ref: RefObject<SVGSVGElement | null>,
  width: number,
  height: number,
  enabled: boolean,
) {
  const [squares, setSquares] = useState<[number, number]>([0, 0]);

  useLayoutEffect(() => {
    const svg = ref.current;
    if (!svg || !enabled) return;

    // contentRect is the untransformed layout box — getBoundingClientRect would
    // report the skewed box and inflate the row count.
    const observer = new ResizeObserver(([entry]) => {
      const { width: boxWidth, height: boxHeight } = entry.contentRect;
      setSquares((current) => {
        const next: [number, number] = [
          Math.ceil(boxWidth / width),
          Math.ceil(boxHeight / height),
        ];
        return current[0] === next[0] && current[1] === next[1] ? current : next;
      });
    });
    observer.observe(svg);
    return () => observer.disconnect();
  }, [ref, width, height, enabled]);

  return squares;
}
