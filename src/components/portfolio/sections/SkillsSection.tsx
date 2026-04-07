import { SKILL_GROUPS } from "@/content/skills";

export function SkillsSection() {
  return (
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
  );
}
