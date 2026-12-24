import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Demét | Business Designer",
  description:
    "Meet Demét, an experienced business designer and embedded strategic partner helping founders and leadership teams turn complexity into practical change.",
};

const industries = [
  "Insurance",
  "Banking",
  "Taxation",
  "Manufacturing",
  "Health",
];

const waysOfWorking = [
  {
    number: "01",
    title: "See the whole system",
    description:
      "Understand how people, processes, systems and customer experience affect one another.",
  },
  {
    number: "02",
    title: "Design it together",
    description:
      "Shape practical solutions with the people who know the business best: you and your team.",
  },
  {
    number: "03",
    title: "Stay for the change",
    description:
      "Turn decisions into action and help make the improvements part of everyday work.",
  },
];

const clients = [
  {
    title: "Founders & business owners",
    description:
      "Bring structure around your vision, make the next decision clearer and reduce the feeling that everything depends on you.",
  },
  {
    title: "Leadership teams",
    description:
      "Connect your strategy with the roles, systems and ways of working needed to move the organisation forward.",
  },
  {
    title: "Purpose-led practices",
    description:
      "Practical business design for service, health, wellbeing and community-based businesses.",
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#FFFDF8] text-[#17130F]">
      <section
        id="about"
        aria-labelledby="about-title"
        className="bg-[#F7F3EA] px-5 py-12 sm:px-10 sm:py-20 lg:px-16 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div className="relative z-10">
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9A713B]">
              <span className="h-px w-9 bg-[#B78B50]" />
              A little about me
            </p>
            <h1
              id="about-title"
              className="mt-6 font-serif text-[clamp(48px,7vw,88px)] leading-[0.96] tracking-[-0.06em]"
            >
              Business Designer.
              <span className="mt-2 block italic text-[#B78B50]">
                Strategic Partner.
              </span>
            </h1>
            <p className="mt-6 font-serif text-2xl leading-snug sm:text-3xl">
              Someone who sees the whole picture.
            </p>
            <div className="mt-5 max-w-[620px] space-y-4 text-sm leading-7 text-[#17130F]/70 sm:text-base sm:leading-8">
              <p>
                I&apos;m Demét, founder of Designer Programs. For nearly four
                decades, I&apos;ve worked in senior roles across major
                organisations, shaping leadership, customer experience,
                operations, transformation and organisational design.
              </p>
              <p>
                Today, I bring that experience alongside founders and
                leadership teams: to understand what is really happening,
                find what is getting in the way and design a practical way
                forward.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="mailto:demet@designerprograms.com.au"
                className="group inline-flex items-center gap-4 rounded-full bg-[#17130F] py-2 pl-6 pr-2 text-xs font-semibold text-white shadow-lg shadow-[#17130F]/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#B78B50] hover:text-[#17130F] hover:shadow-xl"
              >
                Let&apos;s have a conversation
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AA6C] text-base text-[#17130F] transition-transform duration-300 group-hover:rotate-45"
                >
                  ↗
                </span>
              </Link>
              <Link
                href="/#dare-method"
                className="group inline-flex items-center gap-3 rounded-full bg-white/70 px-4 py-3 text-xs font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md"
              >
                Explore the DARE method
                <span
                  aria-hidden="true"
                  className="text-sm text-[#9A713B] transition-transform duration-300 group-hover:translate-x-1"
                >
                  ↗
                </span>
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[570px] lg:mr-0">
            <div className="absolute right-0 top-0 h-[88%] w-[88%] rounded-[2.5rem] bg-[#E8DDC9]" />
            <div className="relative ml-auto h-[430px] w-[88%] overflow-hidden rounded-[2.5rem] sm:h-[560px]">
              <Image
                src="https://designerprograms.com.au/wp-content/uploads/2026/08/demet-portrait-1-682x1024.webp"
                alt="Demét, founder of Designer Programs"
                fill
                priority
                unoptimized
                sizes="(max-width: 640px) 80vw, (max-width: 1024px) 60vw, 40vw"
                className="image-hover object-cover object-[center_30%]"
              />
            </div>
            <div className="float-slow absolute bottom-5 left-0 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#17130F] px-5 py-4 text-white shadow-xl sm:bottom-10 sm:left-[-18px]">
              <span className="font-serif text-4xl leading-none text-[#D4AA6C]">
                40
              </span>
              <span className="max-w-[115px] text-[9px] uppercase leading-5 tracking-[0.15em] text-white/70">
                Years of business experience
              </span>
            </div>
            <div className="absolute right-0 top-5 flex items-center gap-2 rounded-full border border-white/70 bg-[#FFFDF8]/90 px-3 py-2 text-[8px] font-semibold uppercase tracking-[0.15em] text-[#6D512E] shadow-lg sm:right-[-12px] sm:top-10">
              <span aria-hidden="true" className="text-sm text-[#B78B50]">
                ✦
              </span>
              2026 AusMumpreneur recognition
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Experience and perspective"
        className="bg-[#F2EEE5] px-5 py-7 sm:px-10 lg:px-16"
      >
        <div className="mx-auto grid max-w-[1320px] gap-3 md:grid-cols-3">
          <div className="rounded-2xl border border-[#17130F]/5 bg-white/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9A713B]">
              Experience
            </p>
            <p className="mt-2 font-serif text-2xl">Nearly four decades</p>
          </div>
          <div className="rounded-2xl border border-[#17130F]/5 bg-white/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9A713B]">
              Perspective across
            </p>
            <p className="mt-2 text-xs leading-6 text-[#17130F]/70">
              {industries.join(" · ")}
            </p>
          </div>
          <div className="rounded-2xl border border-[#17130F]/5 bg-white/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9A713B]">
              The way I work
            </p>
            <p className="mt-2 font-serif text-2xl">Embedded partnership</p>
          </div>
        </div>
      </section>

      <section
        id="approach"
        aria-labelledby="approach-title"
        className="bg-[#17130F] px-5 py-16 text-[#FFFDF8] sm:px-10 sm:py-24 lg:px-16 lg:py-28"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="grid gap-8 border-b border-white/15 pb-9 lg:grid-cols-[1fr_0.75fr] lg:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D4AA6C]">
                How I work
              </p>
              <h2
                id="approach-title"
                className="mt-4 max-w-[800px] font-serif text-[clamp(38px,6vw,72px)] leading-[1.03] tracking-[-0.05em]"
              >
                A thinking partner who stays for
                <span className="block italic text-[#D4AA6C]">
                  the doing.
                </span>
              </h2>
            </div>
            <p className="max-w-[400px] text-sm leading-7 text-white/65">
              I look at the whole system. I don&apos;t hand you a report and
              disappear. We co-design the solution, then I can stay alongside
              you through implementation until the change works in practice.
            </p>
          </div>

          <div className="grid gap-4 pt-7 sm:grid-cols-3">
            {waysOfWorking.map((item) => (
              <article
                key={item.number}
                className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AA6C]/50 hover:bg-white/[0.08] hover:shadow-xl sm:p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AA6C]/15 font-serif text-sm italic text-[#D4AA6C] transition-colors duration-300 group-hover:bg-[#D4AA6C] group-hover:text-[#17130F]">
                  {item.number}
                </span>
                <h3 className="mt-5 font-serif text-2xl">{item.title}</h3>
                <p className="mt-3 text-xs leading-6 text-white/60 sm:text-sm">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="who-i-work-with"
        aria-labelledby="who-title"
        className="bg-[#FFFDF8] px-5 py-16 sm:px-10 sm:py-24 lg:px-16 lg:py-28"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-9 flex flex-col justify-between gap-5 sm:mb-12 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9A713B]">
                Different businesses. One thoughtful approach.
              </p>
              <h2
                id="who-title"
                className="mt-4 max-w-[760px] font-serif text-[clamp(38px,5.5vw,68px)] leading-[1.04] tracking-[-0.05em]"
              >
                Your business is
                <span className="block italic text-[#B78B50]">
                  the starting point.
                </span>
              </h2>
            </div>
            <p className="max-w-[390px] text-sm leading-7 text-[#17130F]/65">
              I don&apos;t bring the same answer to every business. I bring
              experience and the ability to find the right answer with you.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {clients.map((client, index) => (
              <article
                key={client.title}
                className="group rounded-[1.5rem] border border-[#17130F]/10 bg-[#F7F3EA] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#B78B50]/50 hover:bg-white hover:shadow-xl sm:p-7"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white font-serif text-sm italic text-[#9A713B] transition-all duration-300 group-hover:bg-[#17130F] group-hover:text-[#D4AA6C]">
                  0{index + 1}
                </span>
                <h3 className="mt-5 font-serif text-2xl">{client.title}</h3>
                <p className="mt-3 text-xs leading-6 text-[#17130F]/65 sm:text-sm">
                  {client.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F2EEE5] px-5 py-12 sm:px-10 sm:py-16 lg:px-16">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-6 rounded-[2rem] border border-[#17130F]/5 bg-white/75 p-6 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-[760px]">
            <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#9A713B]">
              The DARE method™
            </p>
            <p className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
              Design a business that can carry your vision forward.
            </p>
          </div>
          <Link
            href="/#dare-method"
            className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#17130F] py-2 pl-5 pr-2 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#B78B50] hover:text-[#17130F] hover:shadow-lg"
          >
            Discover DARE
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D4AA6C] text-sm text-[#17130F] transition-transform duration-300 group-hover:rotate-45"
            >
              ↗
            </span>
          </Link>
        </div>
      </section>

      <section
        id="contact"
        className="bg-[#17130F] px-5 py-16 text-center text-[#FFFDF8] sm:px-10 sm:py-24 lg:px-16"
      >
        <div className="mx-auto max-w-[900px]">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#D4AA6C]">
            <span aria-hidden="true">✦</span>
            When you&apos;re ready
          </p>
          <h2 className="mt-5 font-serif text-[clamp(42px,7vw,78px)] leading-[1] tracking-[-0.05em]">
            Let&apos;s find clarity
            <span className="block italic text-[#D4AA6C]">
              in what comes next.
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-[560px] text-sm leading-7 text-white/65">
            You don&apos;t need to have everything figured out before we talk.
            We can start with what feels complicated.
          </p>
          <Link
            href="mailto:demet@designerprograms.com.au"
            className="group mt-8 inline-flex items-center gap-4 rounded-full bg-[#D4AA6C] py-2 pl-6 pr-2 text-xs font-semibold text-[#17130F] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
          >
            Book a conversation
            <span
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#17130F] text-base text-white transition-transform duration-300 group-hover:rotate-45"
            >
              ↗
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
