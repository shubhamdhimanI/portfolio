import { EDUCATION } from "@/content/site";

export function EducationSection() {
  return (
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
            {EDUCATION.school}
          </h3>
          <p className="mt-2 text-[#F5F5F0]/70">{EDUCATION.degree}</p>
          <p className="mt-1 font-mono text-sm text-[#00FFE0]/70">
            {EDUCATION.location}
          </p>
        </div>
      </div>
    </section>
  );
}
