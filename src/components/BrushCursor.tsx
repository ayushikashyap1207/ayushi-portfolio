import { useEffect, useRef } from "react";

export default function BrushCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduceMotion.matches) return;

    const element = cursorRef.current;
    if (!element) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      element.classList.add("is-visible");
    };

    const onOver = (event: Event) => {
      const target = event.target as HTMLElement | null;
      element.classList.toggle(
        "is-hovering",
        Boolean(target?.closest("a, button, [role='button']")),
      );
    };

    const onLeave = () => {
      element.classList.remove("is-visible");
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      const rotation = Math.sin(currentX * 0.014) * 10;
      element.style.transform = `translate3d(${currentX - 15}px, ${currentY - 15}px, 0) rotate(${rotation}deg)`;
      frame = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    tick();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={cursorRef} className="brush-cursor" aria-hidden="true">
      <svg viewBox="0 0 30 30" fill="none">
        <path
          d="M5.8 20.7c-.5-3.9.8-8 4-10.6 2.6-2.1 6.4-2.5 8.5-.1 2.2 2.4-.2 5.4-2.9 6.7-2.9 1.4-6.1 1.1-7.7-1.2"
          stroke="rgb(var(--lavender))"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity=".7"
        />
        <path
          d="M17.9 8.6c2.2-1.2 4.5-1.4 6.1-.4"
          stroke="rgb(var(--terracotta))"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity=".55"
        />
        <circle cx="9.4" cy="23.2" r="1.2" fill="rgb(var(--teal))" opacity=".8" />
      </svg>
    </div>
  );
}
