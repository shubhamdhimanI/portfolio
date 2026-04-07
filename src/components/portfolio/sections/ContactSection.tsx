import { CONTACT } from "@/content/site";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative z-10 mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32"
    >
      <h2
        data-reveal
        className="font-heading text-3xl font-bold text-[#F5F5F0] md:text-4xl"
      >
        Contact
      </h2>
      <div
        data-reveal
        className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
      >
        <div className="space-y-3 font-mono text-sm md:text-base">
          <p>
            <span className="text-[#00FFE0]/70">email</span>{" "}
            <a
              href={`mailto:${CONTACT.email}`}
              className="text-[#F5F5F0] underline decoration-[#00FFE0]/30 underline-offset-4 hover:decoration-[#00FFE0]"
            >
              {CONTACT.email}
            </a>
          </p>
          <p>
            <span className="text-[#00FFE0]/70">mobile</span>{" "}
            <a
              href={CONTACT.phoneHref}
              className="text-[#F5F5F0] hover:text-[#00FFE0]"
            >
              {CONTACT.phone}
            </a>
          </p>
        </div>
        <a
          data-magnetic
          href={CONTACT.linkedInUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-w-[200px] items-center justify-center rounded-full border-2 border-[#00FFE0] bg-[#00FFE0] px-10 py-4 text-center font-semibold text-[#080808] transition-colors hover:bg-[#33ffe8]"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}
