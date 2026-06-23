"use client";

/**
 * Signature before/after wipe slider. Two stacked images; the top ("after")
 * image is clipped to the divider position. Draggable via pointer + touch, and
 * operable from the keyboard (Arrow keys / Home / End) for accessibility.
 */
import { useCallback, useRef, useState } from "react";
import Img from "@/components/Img";
import type { BeforeAfterItem } from "@/lib/content";

interface BeforeAfterSliderProps {
  item: BeforeAfterItem;
}

export default function BeforeAfterSlider({ item }: BeforeAfterSliderProps) {
  const [pos, setPos] = useState<number>(50);
  const [dragging, setDragging] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number): void => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, ratio)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>): void => {
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>): void => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const stopDragging = (): void => setDragging(false);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>): void => {
    const step = e.shiftKey ? 10 : 4;
    if (e.key === "ArrowLeft") {
      setPos((p) => Math.max(0, p - step));
      e.preventDefault();
    } else if (e.key === "ArrowRight") {
      setPos((p) => Math.min(100, p + step));
      e.preventDefault();
    } else if (e.key === "Home") {
      setPos(0);
      e.preventDefault();
    } else if (e.key === "End") {
      setPos(100);
      e.preventDefault();
    }
  };

  return (
    <figure className="overflow-hidden rounded-card bg-ink-900">
      <div
        ref={containerRef}
        className="relative aspect-[3/2] w-full touch-none select-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDragging}
        onPointerLeave={stopDragging}
      >
        {/* BEFORE (base layer) */}
        <Img
          src={item.before.src}
          alt={item.before.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-ink-900/80 px-3 py-1 font-display text-lg tracking-[0.08em] text-white">
          Before
        </span>

        {/* AFTER (clipped overlay) */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <Img
            src={item.after.src}
            alt={item.after.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-brand-orange px-3 py-1 font-display text-lg tracking-[0.08em] text-white">
            After
          </span>
        </div>

        {/* Divider + handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-white"
          style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
        >
          <button
            type="button"
            aria-label={`${item.label}: adjust before and after comparison`}
            aria-valuenow={Math.round(pos)}
            aria-valuemin={0}
            aria-valuemax={100}
            role="slider"
            onKeyDown={handleKeyDown}
            onPointerDown={(e) => e.stopPropagation()}
            className="pointer-events-auto absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-brand-orange text-white shadow-[0_4px_16px_rgba(0,0,0,0.4)] ring-4 ring-white/90 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M9 6l-5 6 5 6M15 6l5 6-5 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
      <figcaption className="flex items-center justify-between px-5 py-4">
        <span className="font-display text-xl tracking-[0.06em] text-white">
          {item.label}
        </span>
        <span className="font-body text-xs uppercase tracking-[0.18em] text-line">
          Drag to compare
        </span>
      </figcaption>
    </figure>
  );
}
