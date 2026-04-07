"use client";

import { gsap } from "@/lib/gsap/register";

export function attachMagneticElements(root: HTMLElement | null): () => void {
  if (!root) return () => {};

  const cleanups: (() => void)[] = [];

  root.querySelectorAll("[data-magnetic]").forEach((btn) => {
    const el = btn as HTMLElement;
    const move = (e: Event) => {
      const me = e as MouseEvent;
      const rect = el.getBoundingClientRect();
      const dx = me.clientX - (rect.left + rect.width / 2);
      const dy = me.clientY - (rect.top + rect.height / 2);
      gsap.to(el, {
        x: dx * 0.22,
        y: dy * 0.22,
        duration: 0.35,
        ease: "power2.out",
      });
    };
    const leave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.55,
        ease: "elastic.out(1,0.5)",
      });
    };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    cleanups.push(() => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    });
  });

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
