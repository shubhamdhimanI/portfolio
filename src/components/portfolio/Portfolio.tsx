"use client";

import { useRef } from "react";
import "@/lib/gsap/register";
import { useHeroEntrance } from "@/hooks/useHeroEntrance";
import { useLenisScrollTrigger } from "@/hooks/useLenisScrollTrigger";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePortfolioScrollAnimations } from "@/hooks/usePortfolioScrollAnimations";
import { useTypewriter } from "@/hooks/useTypewriter";
import { SITE } from "@/content/site";
import { AmbientLayers } from "./ambient/AmbientLayers";
import { CustomCursor } from "./CustomCursor";
import { HeroSection } from "./hero/HeroSection";
import { SiteFooter } from "./layout/SiteFooter";
import { AboutSection } from "./sections/AboutSection";
import { ContactSection } from "./sections/ContactSection";
import { EducationSection } from "./sections/EducationSection";
import { ExperienceSection } from "./sections/ExperienceSection";
import { MarqueeSection } from "./sections/MarqueeSection";
import { SkillsSection } from "./sections/SkillsSection";

export function Portfolio() {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const titleCharsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const useWebGL = useMediaQuery("(min-width: 768px)");
  const subtitleText = useTypewriter({ text: SITE.subtitleTypewriter });

  useLenisScrollTrigger();
  useHeroEntrance({ heroRef, titleCharsRef, subtitleRef, ctaRef });
  usePortfolioScrollAnimations(rootRef);

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen bg-[#080808] text-[#F5F5F0] md:cursor-none"
    >
      <CustomCursor />
      <AmbientLayers />

      <HeroSection
        heroRef={heroRef}
        titleCharsRef={titleCharsRef}
        subtitleRef={subtitleRef}
        ctaRef={ctaRef}
        subtitleText={subtitleText}
        useWebGL={useWebGL}
      />

      <MarqueeSection />
      <AboutSection />
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
      <SiteFooter />
    </div>
  );
}
