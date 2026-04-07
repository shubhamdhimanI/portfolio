"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const quickX = useRef<ReturnType<typeof gsap.quickTo> | null>(null);
  const quickY = useRef<ReturnType<typeof gsap.quickTo> | null>(null);
  const ringX = useRef<ReturnType<typeof gsap.quickTo> | null>(null);
  const ringY = useRef<ReturnType<typeof gsap.quickTo> | null>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) {
      dot.style.display = "none";
      ring.style.display = "none";
      return;
    }

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });
    quickX.current = gsap.quickTo(dot, "x", { duration: 0.01, ease: "none" });
    quickY.current = gsap.quickTo(dot, "y", { duration: 0.01, ease: "none" });
    ringX.current = gsap.quickTo(ring, "x", { duration: 0.35, ease: "power3.out" });
    ringY.current = gsap.quickTo(ring, "y", { duration: 0.35, ease: "power3.out" });

    const setPos = (e: MouseEvent) => {
      quickX.current?.(e.clientX);
      quickY.current?.(e.clientY);
      ringX.current?.(e.clientX);
      ringY.current?.(e.clientY);
    };

    const onDown = () => {
      gsap.to(ring, { scale: 0.75, duration: 0.2 });
      gsap.to(dot, { scale: 0.85, duration: 0.15 });
    };
    const onUp = () => {
      gsap.to(ring, { scale: 1, duration: 0.25 });
      gsap.to(dot, { scale: 1, duration: 0.2 });
    };

    window.addEventListener("mousemove", setPos);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      window.removeEventListener("mousemove", setPos);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-2 w-2 rounded-full bg-[#00FFE0] md:block will-change-transform"
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden h-9 w-9 rounded-full border border-[#00FFE0]/50 md:block will-change-transform"
      />
    </>
  );
}
