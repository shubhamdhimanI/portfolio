import type { ExperienceJob } from "@/types/portfolio";

export const EXPERIENCE: readonly ExperienceJob[] = [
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
    bullets: ["Official company website — responsive, interactive UI"],
  },
];
