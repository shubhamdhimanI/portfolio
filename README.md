# Portfolio

Personal portfolio for **Shubham Dhiman** — a dark, technical, immersive experience built with modern web tooling. The UI emphasises performance, scroll-driven motion, and a WebGL hero without sacrificing maintainability.

---

## Tech stack

| Layer | Choice |
|--------|--------|
| **Framework** | [Next.js](https://nextjs.org/) 16 (App Router, React 19) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) v4 |
| **Animation** | [GSAP](https://greensock.com/gsap/) + ScrollTrigger |
| **Smooth scroll** | [Lenis](https://lenis.darkroom.engineering/) (ScrollTrigger sync via `scrollerProxy`) |
| **3D / WebGL** | [Three.js](https://threejs.org/) — particle field + torus knot, raycast-based interaction |
| **Fonts** | [next/font](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) — Syne, DM Sans, Space Mono |

---

## Architecture & approach

The codebase is organised for **clear boundaries** between content, presentation, animation, and 3D:

```
src/
├── app/                    # Next.js routes, layout, global CSS
├── content/                # Copy & structured data (experience, skills, site config)
├── types/                  # Shared TypeScript contracts
├── hooks/                  # Lenis, hero timeline, typewriter, scroll animations, media queries
├── lib/
│   ├── gsap/               # Central GSAP + ScrollTrigger registration
│   └── animations/         # Reusable DOM helpers (e.g. magnetic buttons)
└── components/portfolio/
    ├── ambient/            # Full-screen overlays (noise, grid, scanlines)
    ├── hero/               # Hero shell, title spans, WebGL (dynamic import), gradient fallback
    ├── sections/           # Marquee, About, Experience, Skills, Education, Contact
    └── layout/             # Footer, custom cursor
```

### Principles

1. **Content lives in `src/content/`** — roles, skills, contact links, and hero copy are plain data. Updating the résumé does not require hunting through JSX.

2. **Animation is isolated** — GSAP registration happens once (`lib/gsap/register.ts`). Scroll-based behaviour sits in dedicated hooks (`useLenisScrollTrigger`, `usePortfolioScrollAnimations`, `useHeroEntrance`) so the main `Portfolio` component stays a thin composition layer.

3. **Progressive enhancement for WebGL** — `HeroThree` is loaded with `next/dynamic` and `ssr: false`. Below the `md` breakpoint, a CSS gradient fallback avoids heavy GPU work on small devices.

4. **Type-safe domain models** — `ExperienceJob`, `SkillGroup`, `ContactInfo`, etc. in `src/types/portfolio.ts` keep content modules honest.

5. **Magnetic CTAs** — Pointer-based “magnetic” hover is encapsulated in `lib/animations/magnetic.ts` and wired from the scroll-animation hook for predictable cleanup.

---

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Development server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Serve production output |
| `npm run lint` | ESLint |

---

## Deployment

Deploy anywhere that supports Next.js (e.g. [Vercel](https://vercel.com)): connect the repo, set the framework to **Next.js**, and use the default build command `next build`.

---

## License

Private / personal project — all rights reserved unless stated otherwise.
