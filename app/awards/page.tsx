import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteCta from "@/app/components/site-cta";

export const metadata: Metadata = {
  title: "Awards & Recognition | Demét Business Designer",
  description:
    "Explore Demét's 2026 AusMumpreneur Bronze Award for Overcoming the Odds and the purpose behind Designer Programs.",
};

const reflections = [
  {
    number: "01",
    title: "The recognition",
    description:
      "Designer Programs received the Bronze Award in the Overcoming the Odds category at the 2026 AusMumpreneur Awards.",
  },
  {
    number: "02",
    title: "The experience behind it",
    description:
      "Demét's work draws on experience across insurance, banking, taxation, manufacturing and health.",
  },
  {
    number: "03",
    title: "The work ahead",
    description:
      "The focus remains on helping business owners make sense of complexity and find practical ways forward.",
  },
];

export default function AwardsPage() {
  return (
    <main className="overflow-hidden bg-[#FFFDF8] text-[#17130F]">
      <section
        aria-labelledby="awards-title"
        className="bg-[#F7F3EA] px-5 py-12 sm:px-10 sm:py-20 lg:px-16 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <div>
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9A713B]">
              <span className="h-px w-9 bg-[#B78B50]" />
              2026 AusMumpreneur Awards
            </p>
            <h1
              id="awards-title"
              className="mt-6 max-w-[700px] font-serif text-[clamp(48px,7vw,86px)] leading-[0.96] tracking-[-0.06em]"
            >
              A moment of
              <span className="mt-2 block italic text-[#B78B50]">
                recognition.
              </span>
            </h1>
            <p className="mt-6 font-serif text-2xl leading-snug sm:text-3xl">
              Bronze · Overcoming the Odds
            </p>
            <p className="mt-4 max-w-[580px] text-sm leading-7 text-[#17130F]/70 sm:text-base sm:leading-8">
              Designer Programs received the Bronze Award in the Overcoming
              the Odds category at the 2026 AusMumpreneur Awards. It is a
              meaningful milestone for Demét and the work of helping businesses
              move forward through complexity.
            </p>
            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#17130F]/15 px-5 py-3 text-xs font-semibold transition-colors hover:border-[#B78B50] hover:bg-white"
            >
              Read Demét&apos;s story <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="relative mx-auto flex min-h-[350px] w-full max-w-[560px] items-center justify-center overflow-hidden rounded-[2.5rem] bg-[#E8DDC9] p-8 sm:min-h-[470px] sm:p-12">
            <span
              aria-hidden="true"
              className="absolute -left-3 top-1 font-serif text-[clamp(120px,24vw,260px)] leading-none tracking-[-0.1em] text-[#17130F]/[0.04]"
            >
              26
            </span>
            <Image
              src="https://designerprograms.com.au/wp-content/uploads/2026/09/37-removebg-preview.png"
              alt="2026 AusMumpreneur Bronze Award for Overcoming the Odds"
              width={500}
              height={500}
              priority
              unoptimized
              className="relative z-10 h-64 w-64 object-contain drop-shadow-[0_20px_28px_rgba(23,19,15,0.12)] sm:h-80 sm:w-80"
            />
            <span className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#FFFDF8]/90 px-4 py-2 text-[8px] font-semibold uppercase tracking-[0.18em] text-[#6D512E]">
              Bronze award · 2026
            </span>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="meaning-title"
        className="px-5 py-16 sm:px-10 sm:py-24 lg:px-16 lg:py-28"
      >
        <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9A713B]">
              What it means
            </p>
            <h2
              id="meaning-title"
              className="mt-4 max-w-[520px] font-serif text-[clamp(38px,5.5vw,68px)] leading-[1.04] tracking-[-0.05em]"
            >
              The award is a moment.
              <span className="mt-2 block italic text-[#B78B50]">
                The purpose continues.
              </span>
            </h2>
            <p className="mt-5 max-w-[440px] text-sm leading-7 text-[#17130F]/65">
              Recognition is worth celebrating. What matters most is the
              thoughtful, practical work that happens with each business.
            </p>
          </div>

          <div className="divide-y divide-[#17130F]/10 border-y border-[#17130F]/10">
            {reflections.map((reflection) => (
              <article
                key={reflection.number}
                className="grid gap-3 py-6 sm:grid-cols-[64px_0.75fr_1.25fr] sm:items-start sm:gap-5 sm:py-8"
              >
                <span className="font-serif text-sm italic text-[#9A713B]">
                  {reflection.number}
                </span>
                <h3 className="font-serif text-2xl leading-tight">
                  {reflection.title}
                </h3>
                <p className="text-sm leading-7 text-[#17130F]/65">
                  {reflection.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SiteCta />
    </main>
  );
}
