import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Awards & Recognition | Demét Business Designer",
  description:
    "Explore Demét's 2026 AusMumpreneur Award recognition and the purpose behind Designer Programs.",
};

const values = [
  {
    number: "01",
    title: "Experience with purpose",
    description:
      "Decades of leadership and business experience, now focused on helping owners find clarity and a practical way forward.",
  },
  {
    number: "02",
    title: "Resilience in action",
    description:
      "A recognition of the determination it takes to keep moving through challenge and build something meaningful.",
  },
  {
    number: "03",
    title: "Business that supports people",
    description:
      "Designer Programs exists to help business owners create stronger ways of working without losing sight of their vision.",
  },
];

export default function AwardsPage() {
  return (
    <main className="overflow-hidden bg-[#FFFDF8] text-[#17130F]">
      <section
        aria-labelledby="awards-title"
        className="bg-[#17130F] px-5 py-12 text-[#FFFDF8] sm:px-10 sm:py-20 lg:px-16 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D4AA6C]">
              <span className="h-px w-9 bg-[#D4AA6C]" />
              A moment worth celebrating
            </p>
            <h1
              id="awards-title"
              className="mt-6 font-serif text-[clamp(48px,7vw,86px)] leading-[0.96] tracking-[-0.06em]"
            >
              Recognition
              <span className="mt-2 block italic text-[#D4AA6C]">
                for the journey.
              </span>
            </h1>
            <p className="mt-6 max-w-[610px] font-serif text-2xl leading-snug text-white/85 sm:text-3xl">
              2026 AusMumpreneur Awards
            </p>
            <p className="mt-4 max-w-[600px] text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
              Designer Programs was recognised with the Bronze Award for
              Overcoming the Odds—a meaningful milestone in a journey built
              around helping business owners find clarity, resilience and a
              way forward.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-4 rounded-full bg-[#D4AA6C] py-2 pl-6 pr-2 text-xs font-semibold text-[#17130F] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
              >
                Start a conversation
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#17130F] text-base text-white transition-transform duration-300 group-hover:rotate-45"
                >
                  ↗
                </span>
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-semibold text-white/80 transition-all duration-300 hover:border-[#D4AA6C] hover:bg-white/10 hover:text-white"
              >
                Meet Demét <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>

          <div className="relative mx-auto flex min-h-[330px] w-full max-w-[520px] items-center justify-center rounded-[2.5rem] border border-white/10 bg-white/[0.04] p-8 sm:min-h-[420px]">
            <div
              aria-hidden="true"
              className="absolute h-[76%] w-[76%] rounded-full border border-[#D4AA6C]/20"
            />
            <div
              aria-hidden="true"
              className="absolute h-[60%] w-[60%] rounded-full border border-[#D4AA6C]/15"
            />
            <Image
              src="https://designerprograms.com.au/wp-content/uploads/2026/09/37-removebg-preview.png"
              alt="2026 AusMumpreneur Bronze Overcoming the Odds Award"
              width={500}
              height={500}
              priority
              unoptimized
              className="relative z-10 h-56 w-56 rounded-full object-cover shadow-[0_0_70px_rgba(212,170,108,0.12)] sm:h-72 sm:w-72"
            />
            <span className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-[#17130F]/90 px-4 py-2 text-[8px] font-semibold uppercase tracking-[0.18em] text-[#D4AA6C]">
              Bronze · Overcoming the Odds
            </span>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="meaning-title"
        className="bg-[#F7F3EA] px-5 py-16 sm:px-10 sm:py-24 lg:px-16 lg:py-28"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-9 max-w-[800px] sm:mb-12">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9A713B]">
              More than a trophy
            </p>
            <h2
              id="meaning-title"
              className="mt-4 font-serif text-[clamp(38px,5.5vw,68px)] leading-[1.04] tracking-[-0.05em]"
            >
              A milestone that reflects
              <span className="block italic text-[#B78B50]">
                what the work is about.
              </span>
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.number}
                className="group rounded-[1.5rem] border border-[#17130F]/10 bg-white/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#B78B50]/50 hover:bg-white hover:shadow-xl sm:p-7"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F2EEE5] font-serif text-sm italic text-[#9A713B] transition-all duration-300 group-hover:bg-[#17130F] group-hover:text-[#D4AA6C]">
                  {value.number}
                </span>
                <h3 className="mt-5 font-serif text-2xl">{value.title}</h3>
                <p className="mt-3 text-xs leading-6 text-[#17130F]/65 sm:text-sm">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FFFDF8] px-5 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-6 rounded-[2rem] border border-[#17130F]/5 bg-[#F2EEE5] p-6 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-[740px]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9A713B]">
              The work continues
            </p>
            <p className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
              Helping business owners move from complexity to clarity.
            </p>
          </div>
          <Link
            href="/services"
            className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#17130F] py-2 pl-5 pr-2 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#B78B50] hover:text-[#17130F] hover:shadow-lg"
          >
            Explore services
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D4AA6C] text-sm text-[#17130F] transition-transform duration-300 group-hover:rotate-45"
            >
              ↗
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
