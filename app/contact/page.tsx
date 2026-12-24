import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Demét | Business Designer",
  description:
    "Start a conversation with Demét about business design, strategic advice, operational improvement, or what's next for your business.",
};

const conversationPrompts = [
  "What feels complicated or harder than it should?",
  "What would you like to change or make possible?",
  "What kind of support might help you move forward?",
];

export default function ContactPage() {
  return (
    <main className="overflow-hidden bg-[#FFFDF8] text-[#17130F]">
      <section
        aria-labelledby="contact-title"
        className="bg-[#F7F3EA] px-5 py-12 sm:px-10 sm:py-20 lg:px-16 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9A713B]">
              <span className="h-px w-9 bg-[#B78B50]" />
              Let&apos;s start somewhere
            </p>
            <h1
              id="contact-title"
              className="mt-6 font-serif text-[clamp(48px,7vw,86px)] leading-[0.96] tracking-[-0.06em]"
            >
              Start with a
              <span className="mt-2 block italic text-[#B78B50]">
                conversation.
              </span>
            </h1>
            <p className="mt-6 max-w-[620px] text-sm leading-7 text-[#17130F]/70 sm:text-base sm:leading-8">
              You don&apos;t need to have everything figured out before we
              talk. Tell me what feels complicated, and we can explore what
              might help.
            </p>
            <Link
              href="mailto:demet@designerprograms.com.au?subject=Business%20design%20conversation"
              className="group mt-8 inline-flex items-center gap-4 rounded-full bg-[#17130F] py-2 pl-6 pr-2 text-xs font-semibold text-white shadow-lg shadow-[#17130F]/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#B78B50] hover:text-[#17130F] hover:shadow-xl"
            >
              Email Demét
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AA6C] text-base text-[#17130F] transition-transform duration-300 group-hover:rotate-45"
              >
                ↗
              </span>
            </Link>
            <p className="mt-4 break-all text-xs text-[#17130F]/60">
              <Link
                href="mailto:demet@designerprograms.com.au"
                className="underline decoration-[#B78B50]/60 underline-offset-4 transition-colors hover:text-[#9A713B]"
              >
                demet@designerprograms.com.au
              </Link>
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[570px] lg:mr-0">
            <div className="absolute right-0 top-0 h-[88%] w-[88%] rounded-[2.5rem] bg-[#E8DDC9]" />
            <div className="relative ml-auto h-[340px] w-[88%] overflow-hidden rounded-[2.5rem] sm:h-[480px]">
              <Image
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=85"
                alt="A calm, light-filled space for a thoughtful conversation"
                fill
                priority
                unoptimized
                sizes="(max-width: 640px) 80vw, (max-width: 1024px) 60vw, 40vw"
                className="image-hover object-cover"
              />
            </div>
            <div className="absolute bottom-5 left-0 max-w-[245px] rounded-2xl border border-white/10 bg-[#17130F] px-5 py-4 text-white shadow-xl sm:bottom-10 sm:left-[-18px]">
              <p className="font-serif text-2xl italic text-[#D4AA6C]">
                No perfect pitch needed.
              </p>
              <p className="mt-2 text-[10px] leading-5 text-white/65">
                Just a little room to think things through.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="prompts-title"
        className="px-5 py-16 sm:px-10 sm:py-24 lg:px-16 lg:py-28"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-9 max-w-[760px] sm:mb-12">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9A713B]">
              A useful first conversation
            </p>
            <h2
              id="prompts-title"
              className="mt-4 font-serif text-[clamp(38px,5.5vw,68px)] leading-[1.04] tracking-[-0.05em]"
            >
              Start wherever
              <span className="block italic text-[#B78B50]">
                you are right now.
              </span>
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {conversationPrompts.map((prompt, index) => (
              <article
                key={prompt}
                className="group rounded-[1.5rem] border border-[#17130F]/10 bg-[#F7F3EA] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#B78B50]/50 hover:bg-white hover:shadow-xl sm:p-7"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white font-serif text-sm italic text-[#9A713B] transition-all duration-300 group-hover:bg-[#17130F] group-hover:text-[#D4AA6C]">
                  0{index + 1}
                </span>
                <p className="mt-5 font-serif text-2xl leading-snug">
                  {prompt}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#17130F] px-5 py-14 text-[#FFFDF8] sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-8 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
          <div className="max-w-[760px]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4AA6C]">
              Want to explore first?
            </p>
            <h2 className="mt-3 font-serif text-[clamp(32px,5vw,54px)] leading-[1.05] tracking-[-0.04em]">
              Get to know the work and the person behind it.
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/60">
              Learn about Demét&apos;s approach or see the different ways
              Designer Programs can support your business.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/about"
              className="inline-flex items-center gap-3 rounded-full border border-white/20 px-5 py-3 text-xs font-semibold text-white transition-all duration-300 hover:border-[#D4AA6C] hover:bg-white/10"
            >
              About Demét <span aria-hidden="true">↗</span>
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-3 rounded-full bg-[#D4AA6C] px-5 py-3 text-xs font-semibold text-[#17130F] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg"
            >
              Explore services <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
