
"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    const move = (event: PointerEvent) => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
    };

    const handleHover = (event: PointerEvent) => {
      const target = event.target;

      if (!(target instanceof Element)) return;

      cursor.classList.toggle(
        "cursor-hover",
        Boolean(target.closest("a, button, [data-cursor='interactive']"))
      );
    };

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", handleHover);

    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", handleHover);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="custom-cursor"
      aria-hidden="true"
    >
      <span />
    </div>
  );
}
