"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { CustomCursor } from "./CustomCursor";

gsap.registerPlugin(ScrollTrigger);

const HeroThree = dynamic(
  () => import("./HeroThree").then((m) => m.HeroThree),
  { ssr: false, loading: () => <HeroCanvasFallback /> },
);

function HeroCanvasFallback() {
  return (
    <div
      className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,rgba(0,255,224,0.12),transparent_55%),linear-gradient(180deg,#050508_0%,#080808_100%)]"
      aria-hidden
    />
  );
}

const MARQUEE_SKILLS = [
  "React",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "Core Web Vitals",
  "Nx",
  "SSR",
  "Performance",
  "Docker",
  "AWS S3",
  "Cloudflare",
  "Firebase",
  "Webpack",
  "Vite",
  "Git",
  "REST APIs",
  "Leadership",
  "Collaboration",
  "Adaptability",
  "Time Management"
];

const SKILL_GROUPS = [
  {
    title: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
  },
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "Redux",
      "SCSS",
      "Tailwind CSS",
      "Styled Components",
      "GSAP",
    ],
  },
  {
    title: "Architecture",
    items: [
      "Nx Monorepo",
      "Micro-Frontends",
      "Module Federation",
      "SSR",
      "Code Splitting",
      "Core Web Vitals",
    ],
  },
  {
    title: "Tooling",
    items: [
      "REST APIs",
      "Firebase",
      "Webpack",
      "Vite",
      "Git",
      "CI/CD",
      "Docker",
      "AWS S3",
    ],
  },
  {
    title: "Soft Skills",
    items: [
      "Leadership",
      "Collaboration",
      "Adaptability",
      "Time Management",
    ],
  },
] as const;

const EXPERIENCE = [
  {
    company: "CARS24 Services Pvt Ltd",
    role: "SDE 1 (ReactJS)",
    period: "Nov 2024 – Present",
    location: "Gurugram, India",
    bullets: [
      "Cars24.ae Core Web Vitals (300k+ MAU); GA + A/B tests on AI Car Video for engagement",
      "10+ internal admin panels; Docker & AWS S3 prod deploys with DevOps — Cloudflare domains & release pipelines",
      "SmartWheels — Firebase Realtime DB, webhooks & real-time AI image status for dealers",
      "AutoPilot — led frontend; scaled B2B SaaS UX and product usability",
      "Nx monorepo unifying admin panels — standard structure, shared tooling, faster delivery",
      "REST APIs with error handling, retries & edge cases; i18n & RTL on Dealer App m-site",
      "🏆 3rd — Cars24 Techathon, team “Visionaries” (36h)",
    ],
  },
  {
    company: "Meon Technologies",
    role: "Frontend Web Developer",
    period: "Dec 2023 – Nov 2024",
    location: "Delhi NCR",
    bullets: [
      "Developer Tool to manage product data — reduced senior-engineer dependency by ~90%",
      "Full-featured PDF editor in React.js (drag-and-drop, resizing, dynamic form fields)",
    ],
  },
  {
    company: "Intvice Technologies",
    role: "Jr. Web Developer",
    period: "July 2022 – Aug 2023",
    location: "Delhi NCR / Remote",
    bullets: [
      "Official company website — responsive, interactive UI",
    ],
  }
] as const;

const SUBTITLE_FULL =
  "Software Development Engineer - 1 · React/Next.js";

export function Portfolio() {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const titleCharsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [useWebGL, setUseWebGL] = useState(false);
  const [subtitleText, setSubtitleText] = useState("");

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const apply = () => setUseWebGL(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy(document.documentElement, {
      scrollTop(value) {
        if (arguments.length && value !== undefined) {
          lenis.scrollTo(value, { immediate: true });
        }
        return lenis.animatedScroll;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    ScrollTrigger.refresh();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("load", onLoad);
      lenis.destroy();
      ScrollTrigger.refresh();
    };
  }, []);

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
  }, []);

  useEffect(() => {
    let i = 0;
    let intervalId: number | undefined;
    const start = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        i += 1;
        setSubtitleText(SUBTITLE_FULL.slice(0, i));
        if (i >= SUBTITLE_FULL.length && intervalId !== undefined) {
          window.clearInterval(intervalId);
        }
      }, 38);
    }, 650);
    return () => {
      window.clearTimeout(start);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    const magneticCleanups: (() => void)[] = [];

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

      document.querySelectorAll("[data-magnetic]").forEach((btn) => {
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
        magneticCleanups.push(() => {
          el.removeEventListener("mousemove", move);
          el.removeEventListener("mouseleave", leave);
        });
      });
    }, rootRef);

    return () => {
      magneticCleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  const title = "Shubham Dhiman";

  const heroTitleNodes = (() => {
    const words = title.split(/\s+/);
    let idx = 0;
    const nodes: React.ReactNode[] = [];
    words.forEach((word, wi) => {
      nodes.push(
        <span
          key={`word-${wi}`}
          className="block whitespace-nowrap lg:inline-block"
        >
          {word.split("").map((ch, ci) => {
            const i = idx++;
            return (
              <span
                key={`${wi}-${ci}`}
                ref={(el) => {
                  titleCharsRef.current[i] = el;
                }}
                className="inline-block will-change-transform"
                style={{ transformStyle: "preserve-3d" }}
              >
                {ch}
              </span>
            );
          })}
        </span>,
      );
      if (wi < words.length - 1) {
        const spaceIdx = idx++;
        nodes.push(
          <span
            key={`space-${wi}`}
            ref={(el) => {
              titleCharsRef.current[spaceIdx] = el;
            }}
            className="hidden shrink-0 lg:inline-block lg:w-[0.2em]"
            aria-hidden
          >
            &#160;
          </span>,
        );
      }
    });
    return nodes;
  })();

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen bg-[#080808] text-[#F5F5F0] md:cursor-none"
    >
      <CustomCursor />

      <div className="pointer-events-none fixed inset-0 z-[5] bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%220.04%22/%3E%3C/svg%3E')] opacity-60" />
      <div className="pointer-events-none fixed inset-0 z-[6] bg-[linear-gradient(rgba(0,255,224,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,224,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
      <div className="pointer-events-none fixed inset-0 z-[7] bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.12)_2px,rgba(0,0,0,0.12)_4px)] opacity-[0.15] mix-blend-overlay" />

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
          <p className="font-mono text-[.65rem] md:text-base uppercase tracking-[0.35em] text-[#00FFE0]/80">
            Software Development Engineer - 1
          </p>
          <h1 className="mt-4 flex flex-col items-start gap-1 font-heading text-[clamp(2rem,6.5vw,4rem)] font-extrabold leading-[0.95] tracking-tight [perspective:800px] lg:block lg:gap-0 lg:leading-[0.95]">
            {heroTitleNodes}
          </h1>
          <p
            ref={subtitleRef}
            className="mt-6 max-w-2xl font-mono text-[.75rem] md:text-sm text-[#F5F5F0]/75 md:text-base"
          >
            <span className="text-[#00FFE0]">&gt;</span>{" "}
            {subtitleText}
            <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-[#00FFE0] align-middle" />
          </p>
          <div ref={ctaRef} className="mt-10 flex flex-wrap gap-4">
            <a
              href="#experience"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-[#00FFE0]/40 bg-[#00FFE0]/10 px-8 py-3.5 font-medium text-[#00FFE0] transition-colors hover:bg-[#00FFE0]/15"
            >
              <span className="relative z-10">View Work</span>
            </a>
            <a
              href="https://drive.google.com/file/d/1J40v6TF1dbKeG8QGpA2HIS5vdJ0Btmbk/view?usp=sharing"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-[#F5F5F0]/20 px-8 py-3.5 text-[#F5F5F0]/90 transition-colors hover:border-[#00FFE0]/50 hover:text-[#00FFE0]"
            >
              Download Resume
            </a>
          </div>
        </div>
      </header>

      <section
        id="marquee"
        className="relative z-10 border-y border-[#00FFE0]/10 bg-[#060608]/90 py-4 backdrop-blur-sm"
      >
        <div className="overflow-hidden">
          <div className="animate-marquee flex w-max gap-12 font-mono text-sm text-[#00FFE0]/70">
            {[...MARQUEE_SKILLS, ...MARQUEE_SKILLS].map((s, i) => (
              <span key={`${s}-${i}`} className="flex items-center gap-12">
                {s}
                <span className="text-[#00FFE0]/30">/</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="relative z-10 mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32"
      >
        <h2
          data-reveal
          className="font-heading text-3xl font-bold text-[#F5F5F0] md:text-4xl"
        >
          About
        </h2>
        <p
          data-reveal
          className="mt-8 max-w-3xl text-lg leading-relaxed text-[#F5F5F0]/75 md:text-xl"
        >
          Frontend Engineer with 3+ years of experience building scalable
          React.js and Next.js applications for high-traffic platforms (300k+
          MAU). Experienced in Nx monorepo, micro-frontends (Module Federation),
          SSR optimisation, and Core Web Vitals performance engineering.
        </p>
      </section>

      <section
        id="experience"
        className="relative z-10 border-t border-[#00FFE0]/10 bg-[#050506]/50 py-24 md:py-32"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2
            data-reveal
            className="font-heading text-3xl font-bold text-[#F5F5F0] md:text-4xl"
          >
            Experience
          </h2>
          <div className="relative mt-16 md:mt-20">
            <div
              className="absolute left-[10px] top-3 bottom-3 w-px bg-gradient-to-b from-[#00FFE0]/50 via-[#00FFE0]/15 to-transparent md:left-4"
              aria-hidden
            />
            <div className="flex flex-col gap-14 md:gap-20 md:pl-4">
              {EXPERIENCE.map((job, index) => (
                <article
                  key={job.company}
                  data-timeline-card
                  data-timeline-index={index}
                  className="relative grid gap-4 pl-10 md:grid-cols-[minmax(0,240px)_1fr] md:gap-12 md:pl-8"
                >
                  <div className="absolute left-0 top-2 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#080808] bg-[#00FFE0] md:left-4 md:top-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#080808]" />
                  </div>
                  <div>
                    <span className="font-mono text-xs text-[#00FFE0]/75 md:ml-2">
                      {job.period}
                    </span>
                    <h3 className="mt-2 font-heading text-xl font-semibold text-[#F5F5F0]">
                      {job.company}
                    </h3>
                    <p className="mt-1 text-sm text-[#F5F5F0]/55">
                      {job.role} · {job.location}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#00FFE0]/15 bg-[#0c0c10]/85 p-6 shadow-[0_0_0_1px_rgba(0,255,224,0.05)_inset] backdrop-blur-sm md:-mt-1">
                    <ul className="list-none space-y-2.5 text-[#F5F5F0]/82">
                      {job.bullets.map((b) => (
                        <li
                          key={b}
                          className="relative pl-4 text-sm leading-relaxed before:absolute before:left-0 before:top-2.5 before:h-1 before:w-1 before:rounded-full before:bg-[#00FFE0]/80"
                        >
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="skills"
        className="relative z-10 mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32"
      >
        <h2
          data-reveal
          className="font-heading text-3xl font-bold text-[#F5F5F0] md:text-4xl"
        >
          Skills
        </h2>
        <div className="mt-12 space-y-12">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title}>
              <h3
                data-reveal
                className="font-mono text-xs uppercase tracking-[0.25em] text-[#00FFE0]/80"
              >
                {group.title}
              </h3>
              <div className="mt-4 flex flex-wrap gap-3">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    data-skill-tag
                    className="skill-tag rounded-full border border-[#00FFE0]/20 bg-[#0a0a0c] px-4 py-2 text-sm text-[#F5F5F0]/85 transition-[transform,box-shadow] duration-300 will-change-transform hover:scale-[1.04] hover:border-[#00FFE0]/50 hover:shadow-[0_0_24px_rgba(0,255,224,0.15)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="education"
        className="relative z-10 border-t border-[#00FFE0]/10 bg-[#050506]/40 py-24 md:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2
            data-reveal
            className="font-heading text-3xl font-bold text-[#F5F5F0] md:text-4xl"
          >
            Education
          </h2>
          <div
            data-reveal
            className="mt-10 max-w-2xl rounded-2xl border border-[#00FFE0]/15 bg-[#0c0c10]/90 p-8 backdrop-blur-sm"
          >
            <h3 className="font-heading text-xl font-semibold text-[#F5F5F0]">
              Lovely Professional University
            </h3>
            <p className="mt-2 text-[#F5F5F0]/70">
              B.E. Aerospace Engineering · July 2018 – June 2022
            </p>
            <p className="mt-1 font-mono text-sm text-[#00FFE0]/70">
              Jalandhar, India
            </p>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="relative z-10 mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32"
      >
        <h2
          data-reveal
          className="font-heading text-3xl font-bold text-[#F5F5F0] md:text-4xl"
        >
          Contact
        </h2>
        <div
          data-reveal
          className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
        >
          <div className="space-y-3 font-mono text-sm md:text-base">
            <p>
              <span className="text-[#00FFE0]/70">email</span>{" "}
              <a
                href="mailto:shubham.dhiman.dev@gmail.com"
                className="text-[#F5F5F0] underline decoration-[#00FFE0]/30 underline-offset-4 hover:decoration-[#00FFE0]"
              >
                shubham.dhiman.dev@gmail.com
              </a>
            </p>
            <p>
              <span className="text-[#00FFE0]/70">mobile</span>{" "}
              <a
                href="tel:+918168951319"
                className="text-[#F5F5F0] hover:text-[#00FFE0]"
              >
                +91-8168951319
              </a>
            </p>
          </div>
          <a
            data-magnetic
            href="https://www.linkedin.com/in/shubham-dhiman-1432bb314/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-w-[200px] items-center justify-center rounded-full border-2 border-[#00FFE0] bg-[#00FFE0] px-10 py-4 text-center font-semibold text-[#080808] transition-colors hover:bg-[#33ffe8]"
          >
            LinkedIn
          </a>
        </div>
      </section>

      <footer className="relative z-10 border-t border-[#F5F5F0]/10 py-12">
        <div className="mx-auto max-w-6xl px-5 text-center md:px-8">
          <p className="font-mono text-xs text-[#F5F5F0]/45">
            Designed &amp; Developed by Shubham Dhiman ·{" "}
            {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}
