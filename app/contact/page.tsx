import type { Metadata } from "next";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Contact Demét | Business Designer",
  description:
    "Contact Demét about business design, strategic advice, operational improvement, or what's next for your business.",
};

export default function ContactPage() {
  return (
    <main className="overflow-hidden bg-[#F7F3EA] text-[#17130F]">
      <section
        aria-labelledby="contact-title"
        className="px-5 py-12 sm:px-10 sm:py-20 lg:px-16 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1320px] items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-32">
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9A713B]">
              <span className="h-px w-9 bg-[#B78B50]" />
              Contact
            </p>
            <h1
              id="contact-title"
              className="mt-6 font-serif text-[clamp(48px,7vw,82px)] leading-[0.96] tracking-[-0.06em]"
            >
              Let&apos;s make
              <span className="mt-2 block italic text-[#B78B50]">
                room to think.
              </span>
            </h1>
            <p className="mt-6 max-w-[510px] text-sm leading-7 text-[#17130F]/70 sm:text-base sm:leading-8">
              Share what feels complicated or what you would like to change.
              There is no need to have everything figured out before reaching
              out.
            </p>

            <div className="mt-8 rounded-[1.75rem] bg-[#17130F] p-6 text-white sm:p-8">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#D4AA6C]">
                Email Demét
              </p>
              <a
                className="mt-3 inline-block break-all font-serif text-xl text-white underline decoration-[#D4AA6C]/30 underline-offset-4 transition-colors hover:text-[#D4AA6C] sm:text-2xl"
                href="mailto:demet@designerprograms.com.au"
              >
                demet@designerprograms.com.au
              </a>
              <p className="mt-4 text-xs leading-6 text-white/55">
                Prefer email? Write directly, or use the form to prepare a
                message in your email app.
              </p>
            </div>
          </div>

          <div className="rounded-[2rem] border border-[#17130F]/5 bg-[#FFFDF8] p-5 shadow-[0_24px_70px_rgba(23,19,15,0.06)] sm:rounded-[2.5rem] sm:p-8 lg:p-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9A713B]">
              A useful first note
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
              What would you like to work through?
            </h2>
            <p className="mb-7 mt-3 text-sm leading-6 text-[#17130F]/60">
              Add a few details below. Your message will be prepared as an
              email for you to review and send.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
