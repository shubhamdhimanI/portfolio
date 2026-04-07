"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "@/lib/gsap/register";

type Params = {
  heroRef: RefObject<HTMLElement | null>;
  titleCharsRef: RefObject<(HTMLSpanElement | null)[]>;
  subtitleRef: RefObject<HTMLParagraphElement | null>;
  ctaRef: RefObject<HTMLDivElement | null>;
};

export function useHeroEntrance({
  heroRef,
  titleCharsRef,
  subtitleRef,
  ctaRef,
}: Params): void {
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const chars = titleCharsRef.current.filter(Boolean);
    if (chars.length === 0) return;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(hero.querySelector("[data-hero-fade]"), {
      opacity: 0,
      duration: 0.8,
    })
      .from(
        chars,
        {
          y: 80,
          opacity: 0,
          rotateX: -45,
          stagger: 0.025,
          duration: 0.65,
        },
        "-=0.35",
      )
      .from(
        subtitleRef.current,
        { opacity: 0, y: 16, duration: 0.4 },
        "-=0.2",
      )
      .from(
        ctaRef.current?.children ?? [],
        { opacity: 0, y: 20, stagger: 0.1, duration: 0.5 },
        "-=0.15",
      );

    return () => {
      tl.kill();
    };
    // Mount-only entrance; ref objects are stable
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
