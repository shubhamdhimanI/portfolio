import { SITE } from "@/content/site";

export function AboutSection() {
  return (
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
        {SITE.about}
      </p>
    </section>
  );
}
