"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type Screenshot = { src: string; alt: string };

type ProjectLightboxProps = {
  open: boolean;
  onClose: () => void;
  screenshots: Screenshot[];
  title: string;
  /** short label under the title, e.g. the project tagline */
  subtitle?: string;
  /** screenshot to open on (default: the first) */
  initialIndex?: number;
};

const SWIPE_THRESHOLD = 60;
const EXIT_MS = 220;

export default function ProjectLightbox({
  open,
  onClose,
  screenshots,
  title,
  subtitle,
  initialIndex = 0,
}: ProjectLightboxProps) {
  const [index, setIndex] = useState(0);

  // `inDom` keeps the modal mounted through its exit animation;
  // `shown` drives the actual enter/exit transition.
  const [inDom, setInDom] = useState(false);
  const [shown, setShown] = useState(false);

  /**
   * Drag state lives entirely in refs and is applied straight to the
   * DOM. Putting the drag offset in React state re-renders the whole
   * modal (every <Image>, every thumbnail) on each pointermove — that
   * was the source of the lag. Direct style writes cost ~nothing.
   */
  const drag = useRef({ active: false, startX: 0, delta: 0 });
  const rafId = useRef(0);

  const dialogRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const restoreFocusTo = useRef<HTMLElement | null>(null);

  // Open/close state transitions are adjusted during render (not in an
  // effect) to avoid cascading re-renders: opening mounts the dialog and
  // resets to the requested shot; closing starts the exit transition. The
  // effects below only handle the async halves (enter frames, unmount).
  //
  // Each setter is guarded by a value check. A setState whose value already
  // matches skips the re-render but is still parked in the hook's update
  // queue and replayed on the next render — a stale no-op like that is
  // exactly what used to tear the dialog down again right after it opened.
  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      if (index !== initialIndex) setIndex(initialIndex);
      if (!inDom) setInDom(true);
    } else if (shown) {
      setShown(false);
    }
  }

  const count = screenshots.length;
  const atStart = index === 0;
  const atEnd = index === count - 1;

  const goTo = useCallback(
    (next: number) => setIndex(Math.max(0, Math.min(count - 1, next))),
    [count]
  );

  /* ————— enter: flip `shown` once the closed state has been painted ————— */
  useEffect(() => {
    if (!open) return;
    restoreFocusTo.current = document.activeElement as HTMLElement | null;

    // Two frames, not one. React can flush this effect before the browser
    // has painted the just-mounted closed state, and flipping `shown` in
    // the very next frame would then skip the transition entirely — the
    // modal would pop in. The second frame guarantees a painted "from".
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setShown(true));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [open]);

  /* ————— exit: unmount once the closing transition has played ————— */
  useEffect(() => {
    // Only ever arm this while the dialog is actually mounted. Arming it on
    // mount (when the modal has never been opened) queues a setInDom(false)
    // that React replays on a later render, unmounting the dialog a frame
    // after it opens and wedging `open` true so nothing opens again.
    if (open || !inDom) return;
    const timer = setTimeout(() => setInDom(false), EXIT_MS);
    return () => clearTimeout(timer);
  }, [open, inDom]);

  /* ————— lock the page behind the modal ————— */
  useEffect(() => {
    if (!inDom) return;
    const previousOverflow = document.body.style.overflow;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = "";
    };
  }, [inDom]);

  /* ————— move focus in, then hand it back on close ————— */
  useEffect(() => {
    if (shown) {
      dialogRef.current?.focus();
    } else if (!inDom) {
      restoreFocusTo.current?.focus?.();
    }
  }, [shown, inDom]);

  /* ————— cleanup any pending frame ————— */
  useEffect(() => () => cancelAnimationFrame(rafId.current), []);

  function trackTransform(extraPx = 0) {
    // translate3d keeps the track on the compositor (GPU) layer
    return `translate3d(calc(${-index * 100}% + ${extraPx}px), 0, 0)`;
  }

  function handleKeyDown(e: ReactKeyboardEvent<HTMLDivElement>) {
    if (e.key === "Escape") {
      e.stopPropagation();
      onClose();
      return;
    }
    if (e.key === "ArrowRight") goTo(index + 1);
    if (e.key === "ArrowLeft") goTo(index - 1);
    if (e.key === "Home") goTo(0);
    if (e.key === "End") goTo(count - 1);

    // keep Tab inside the dialog
    if (e.key === "Tab" && dialogRef.current) {
      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  function handlePointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (count < 2) return;
    const track = trackRef.current;
    if (!track) return;
    drag.current = { active: true, startX: e.clientX, delta: 0 };
    track.setPointerCapture(e.pointerId);
    // freeze the CSS transition while the finger is down
    track.style.transition = "none";
    track.style.willChange = "transform";
  }

  function handlePointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    if (!drag.current.active) return;
    const delta = e.clientX - drag.current.startX;
    // rubber-band at the ends so the edges feel like edges
    drag.current.delta =
      (atStart && delta > 0) || (atEnd && delta < 0) ? delta / 3.5 : delta;

    // one style write per frame, no React involved
    cancelAnimationFrame(rafId.current);
    rafId.current = requestAnimationFrame(() => {
      const track = trackRef.current;
      if (track) track.style.transform = trackTransform(drag.current.delta);
    });
  }

  function handlePointerUp() {
    if (!drag.current.active) return;
    const { delta } = drag.current;
    drag.current.active = false;
    cancelAnimationFrame(rafId.current);

    const track = trackRef.current;
    if (track) {
      // hand control back to the React-driven style + transition
      track.style.transition = "";
      track.style.transform = "";
      track.style.willChange = "";
    }

    if (delta < -SWIPE_THRESHOLD) goTo(index + 1);
    else if (delta > SWIPE_THRESHOLD) goTo(index - 1);
    // if neither, the restored React transform snaps it back smoothly
  }

  if (!inDom || count === 0) return null;
  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6"
      role="presentation"
    >
      {/* backdrop — plain dark overlay; a full-screen backdrop-blur is
          expensive to composite and was part of the jank */}
      <button
        type="button"
        aria-label="Close screenshots"
        tabIndex={-1}
        onClick={onClose}
        className={`absolute inset-0 cursor-default bg-black/85 transition-opacity duration-200 motion-reduce:transition-none ${
          shown ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* dialog */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${title} — screenshots`}
        tabIndex={-1}
        onKeyDown={handleKeyDown}
        className={`relative flex h-full w-full flex-col overflow-hidden border-line bg-bg-elevated outline-none transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:h-auto sm:max-h-[92vh] sm:max-w-6xl sm:rounded-[1.5rem] sm:border sm:shadow-[0_40px_120px_rgba(0,0,0,0.6)] ${
          shown
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-3 scale-[0.98] opacity-0"
        }`}
      >
        {/* header */}
        <div className="flex shrink-0 items-center gap-4 border-b border-line px-5 py-4 sm:px-6">
          <span
            aria-hidden="true"
            className="h-8 w-1 shrink-0 rounded-full bg-accent"
          />
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-base font-bold tracking-normal text-ink sm:text-lg">
              {title}
            </h2>
            {subtitle && (
              <p className="truncate text-[11px] font-medium uppercase tracking-widest text-muted-dim">
                {subtitle}
              </p>
            )}
          </div>
          <span className="hidden rounded-full border border-line bg-bg px-3 py-1.5 text-[11px] font-semibold tabular-nums text-muted sm:block">
            {index + 1} / {count}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close screenshots"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
          >
            <X size={17} />
          </button>
        </div>

        {/* stage */}
        <div className="relative flex-1 overflow-hidden bg-bg">
          <div
            ref={trackRef}
            className="flex h-full touch-pan-y select-none transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{ transform: trackTransform() }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            {screenshots.map((shot, i) => (
              <div
                key={shot.src}
                className="relative h-full w-full shrink-0 sm:aspect-video sm:h-auto"
                aria-hidden={i !== index}
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  draggable={false}
                  /* contain, not cover: never crop a UI screenshot */
                  className="object-contain"
                  /* the stage is never wider than the 6xl dialog, so cap
                     what next/image serves instead of shipping originals */
                  sizes="(min-width: 1152px) 1152px, 100vw"
                  loading={Math.abs(i - index) <= 1 ? "eager" : "lazy"}
                />
              </div>
            ))}
          </div>

          {count > 1 && (
            <>
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                disabled={atStart}
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-bg/85 text-ink transition-all duration-200 hover:scale-105 hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none disabled:pointer-events-none disabled:opacity-0 sm:left-5"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                disabled={atEnd}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-bg/85 text-ink transition-all duration-200 hover:scale-105 hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none disabled:pointer-events-none disabled:opacity-0 sm:right-5"
              >
                <ChevronRight size={18} />
              </button>

              <div className="absolute right-3 top-3 rounded-full border border-line bg-bg/85 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-muted sm:hidden">
                {index + 1} / {count}
              </div>
            </>
          )}
        </div>

        {/* thumbnail rail — jump straight to any shot */}
        {count > 1 && (
          <div className="shrink-0 border-t border-line px-4 py-3 sm:px-6">
            <div className="flex gap-2 overflow-x-auto pb-1">
              {screenshots.map((shot, i) => {
                const isCurrent = i === index;
                return (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Show screenshot ${i + 1}`}
                    aria-current={isCurrent}
                    className={`relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border transition-opacity duration-200 focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none sm:h-14 sm:w-24 ${
                      isCurrent
                        ? "border-transparent opacity-100 ring-2 ring-accent"
                        : "border-line opacity-45 hover:opacity-80"
                    }`}
                  >
                    <Image
                      src={shot.src}
                      alt=""
                      fill
                      loading={Math.abs(i - index) <= 1 ? "eager" : "lazy"}
                      draggable={false}
                      className="object-cover"
                      sizes="96px"
                      quality={50}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}