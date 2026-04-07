import type { SkillGroup } from "@/types/portfolio";

export const MARQUEE_SKILLS: readonly string[] = [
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
  "Time Management",
];

export const SKILL_GROUPS: readonly SkillGroup[] = [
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
];
