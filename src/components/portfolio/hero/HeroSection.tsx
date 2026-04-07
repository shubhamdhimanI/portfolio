"use client";

import dynamic from "next/dynamic";
import type { RefObject } from "react";
import { HeroCanvasFallback } from "./HeroCanvasFallback";
import { HeroTitle } from "./HeroTitle";
import { SITE } from "@/content/site";

const HeroThree = dynamic(
  () => import("./HeroThree").then((m) => m.HeroThree),
  { ssr: false, loading: () => <HeroCanvasFallback /> },
);

type HeroSectionProps = {
  heroRef: RefObject<HTMLElement | null>;
  titleCharsRef: RefObject<(HTMLSpanElement | null)[]>;
  subtitleRef: RefObject<HTMLParagraphElement | null>;
  ctaRef: RefObject<HTMLDivElement | null>;
  subtitleText: string;
  useWebGL: boolean;
};

export function HeroSection({
  heroRef,
  titleCharsRef,
  subtitleRef,
  ctaRef,
  subtitleText,
  useWebGL,
}: HeroSectionProps) {
  return (
    <header
      ref={heroRef}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-16 pt-28 md:pb-24 md:pt-32"
    >
      <div className="absolute inset-0 z-0 min-h-[100svh]">
        {useWebGL ? (
          <HeroThree className="absolute inset-0 h-full w-full" />
        ) : (
          <HeroCanvasFallback />
        )}
      </div>

      <div
        data-hero-fade
        className="relative z-10 mx-auto w-full max-w-6xl px-5 md:px-8"
      >
        <p className="font-mono text-[.65rem] uppercase tracking-[0.35em] text-[#00FFE0]/80 md:text-base">
          {SITE.heroRole}
        </p>
        <h1 className="mt-4 flex flex-col items-start gap-1 font-heading text-[clamp(2rem,6.5vw,4rem)] font-extrabold leading-[0.95] tracking-tight [perspective:800px] lg:block lg:gap-0 lg:leading-[0.95]">
          <HeroTitle title={SITE.heroName} titleCharsRef={titleCharsRef} />
        </h1>
        <p
          ref={subtitleRef}
          className="mt-6 max-w-2xl font-mono text-[.75rem] text-[#F5F5F0]/75 md:text-sm md:text-base"
        >
          <span className="text-[#00FFE0]">&gt;</span> {subtitleText}
          <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-[#00FFE0] align-middle" />
        </p>
        <div ref={ctaRef} className="mt-10 flex flex-wrap gap-4">
          <a
            href="#experience"
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-[#00FFE0]/40 bg-[#00FFE0]/10 px-4 py-1.5 text-sm md:px-8 md:py-3.5 md:text-base font-medium text-[#00FFE0] transition-colors hover:bg-[#00FFE0]/15"
          >
            <span className="relative z-10">View Work</span>
          </a>
          <a
            href={SITE.resumeUrl}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-[#F5F5F0]/20 px-4 py-1.5 text-sm md:px-8 md:py-3.5 md:text-base text-[#F5F5F0]/90 transition-colors hover:border-[#00FFE0]/50 hover:text-[#00FFE0]"
          >
            Download Resume
          </a>
        </div>
      </div>
    </header>
  );
}
