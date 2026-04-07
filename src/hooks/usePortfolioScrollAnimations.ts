"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "@/lib/gsap/register";
import { attachMagneticElements } from "@/lib/animations/magnetic";

export function usePortfolioScrollAnimations(
  rootRef: RefObject<HTMLDivElement | null>,
): void {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let magneticCleanup: () => void = () => {};

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
          y: 48,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
        });
      });

      gsap.utils
        .toArray<HTMLElement>("[data-timeline-card]")
        .forEach((card) => {
          const i = Number(card.dataset.timelineIndex ?? 0);
          const fromX = i % 2 === 0 ? -56 : 56;
          gsap.from(card, {
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
            x: fromX,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
          });
        });

      gsap.utils.toArray<HTMLElement>("[data-skill-tag]").forEach((tag, i) => {
        gsap.from(tag, {
          scrollTrigger: {
            trigger: tag,
            start: "top 92%",
            toggleActions: "play none none reverse",
          },
          y: 28,
          opacity: 0,
          duration: 0.5,
          delay: (i % 8) * 0.03,
          ease: "power2.out",
        });
      });

      magneticCleanup = attachMagneticElements(root);
    }, root);

    return () => {
      magneticCleanup();
      ctx.revert();
    };
    // Mount-only scroll setup; rootRef is stable
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
