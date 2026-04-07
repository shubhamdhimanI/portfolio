import { SITE } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-[#F5F5F0]/10 py-12">
      <div className="mx-auto max-w-6xl px-5 text-center md:px-8">
        <p className="font-mono text-xs text-[#F5F5F0]/45">
          Designed &amp; Developed by {SITE.heroName} ·{" "}
          {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
