import { MARQUEE_SKILLS } from "@/content/skills";

export function MarqueeSection() {
  const items = [...MARQUEE_SKILLS, ...MARQUEE_SKILLS];
  return (
    <section
      id="marquee"
      className="relative z-10 border-y border-[#00FFE0]/10 bg-[#060608]/90 py-4 backdrop-blur-sm"
    >
      <div className="overflow-hidden">
        <div className="animate-marquee flex w-max gap-12 font-mono text-sm text-[#00FFE0]/70">
          {items.map((s, i) => (
            <span key={`${s}-${i}`} className="flex items-center gap-12">
              {s}
              <span className="text-[#00FFE0]/30">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
