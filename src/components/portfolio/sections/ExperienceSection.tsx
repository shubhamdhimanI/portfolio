import { EXPERIENCE } from "@/content/experience";

export function ExperienceSection() {
  return (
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
  );
}
