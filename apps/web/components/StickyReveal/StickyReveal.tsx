"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

interface StickyRevealProps {
  children: ReactNode;
  className?: string;
}

// Keeps the preceding page content pinned at its bottom edge and gently dims
// it as the rounded footer sheet glides up over it.
export default function StickyReveal({
  children,
  className = "",
}: StickyRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let frame = 0;
    const updateSticky = () => {
      const top = Math.min(0, window.innerHeight - el.offsetHeight);
      el.style.top = `${top}px`;
    };

    const updateDim = () => {
      frame = 0;
      const scrim = scrimRef.current;
      const footer = document.getElementById("contact");
      if (!scrim || !footer) return;
      const vh = window.innerHeight;
      const rect = footer.getBoundingClientRect();
      const progress = Math.min(
        1,
        Math.max(0, (vh - rect.top) / Math.max(1, rect.height))
      );
      scrim.style.opacity = (progress * 0.45).toFixed(3);
    };

    const scheduleDim = () => {
      if (!frame) frame = requestAnimationFrame(updateDim);
    };

    updateSticky();
    updateDim();
    const ro = new ResizeObserver(() => {
      updateSticky();
      scheduleDim();
    });
    ro.observe(el);
    window.addEventListener("resize", updateSticky);
    window.addEventListener("scroll", scheduleDim, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("resize", updateSticky);
      window.removeEventListener("scroll", scheduleDim);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`sticky top-0 z-[1] min-h-svh overflow-x-clip ${className}`}
    >
      {children}
      <div
        ref={scrimRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[2] bg-black opacity-0"
      />
    </div>
  );
}
