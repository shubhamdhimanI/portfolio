import type { ContactInfo, EducationEntry } from "@/types/portfolio";

export const SITE = {
  heroName: "Shubham Dhiman",
  heroRole: "Software Development Engineer - 1",
  subtitleTypewriter:
    "Software Development Engineer - 1 · React/Next.js" as const,
  resumeUrl:
    "https://drive.google.com/file/d/1J40v6TF1dbKeG8QGpA2HIS5vdJ0Btmbk/view?usp=sharing" as const,
  about:
    "Frontend Engineer with 3+ years of experience building scalable React.js and Next.js applications for high-traffic platforms (300k+ MAU). Experienced in Nx monorepo, micro-frontends (Module Federation), SSR optimisation, and Core Web Vitals performance engineering.",
} as const;

export const EDUCATION: EducationEntry = {
  school: "Lovely Professional University",
  degree: "B.E. Aerospace Engineering · July 2018 – June 2022",
  location: "Jalandhar, India",
};

export const CONTACT: ContactInfo = {
  email: "shubham.dhiman.dev@gmail.com",
  phone: "+91-8168951319",
  phoneHref: "tel:+918168951319",
  linkedInUrl: "https://www.linkedin.com/in/shubham-dhiman-1432bb314/",
};
