"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion, type Variants } from "framer-motion";

const services = [
  {
    number: "01",
    slug: "strategic-advisory",
    title: "Strategic advisory",
    description:
      "A clear-eyed partner to help you see what is happening, decide what matters and choose a confident next step.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1100&q=85",
    alt: "Planning a business strategy around a table",
  },
  {
    number: "02",
    slug: "business-design",
    title: "Business design",
    description:
      "Bring people, processes, systems and customer experience together in a way that works for your business.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1100&q=85",
    alt: "A team working together on a business plan",
  },
  {
    number: "03",
    slug: "operational-improvement",
    title: "Operational improvement",
    description:
      "Find the friction, simplify the work and make everyday operations easier to manage and sustain.",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1100&q=85",
    alt: "Colleagues reviewing an operational plan",
  },
  {
    number: "04",
    slug: "transformation-implementation",
    title: "Transformation & implementation",
    description:
      "Turn a good plan into lasting change, with practical support from the first decision through to delivery.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1100&q=85",
    alt: "A team collaborating during a business transformation",
  },
];

const experienceAreas = [
  {
    number: "01",
    title: "People & leadership",
    outcomes: [
      "Redesigned leadership and organisational structures",
      "Recruited for key roles",
    ],
  },
  {
    number: "02",
    title: "Operations & systems",
    outcomes: [
      "Improved processes and responsibilities",
      "Supported new care technology",
      "Strengthened capability and accountability",
    ],
  },
  {
    number: "03",
    title: "Strategy & growth",
    outcomes: [
      "Developed strategy and a submission for a major Commonwealth grant",
      "Worked across health, finance, manufacturing and small business",
    ],
  },
];

const dareSteps = [
  {
    number: "01",
    title: "Design",
    description:
      "See the whole business. Name what is working, what is getting in the way and what you want to create.",
  },
  {
    number: "02",
    title: "Align",
    description:
      "Connect your vision with the people, structure, systems and priorities that can support it.",
  },
  {
    number: "03",
    title: "Refine",
    description:
      "Simplify what has become complicated, strengthen what works and redesign what does not.",
  },
  {
    number: "04",
    title: "Elevate",
    description:
      "Build the capability and confidence to keep moving forward long after the first changes are made.",
  },
];

const reveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-hidden bg-[#FFFDF8] text-[#17130F]">
        <section
          id="home"
          className="relative bg-[#F7F3EA] px-5 pb-12 pt-10 sm:px-10 lg:px-16 lg:pb-16 lg:pt-14"
        >
          <div className="mx-auto grid max-w-[1320px] items-center gap-8 lg:grid-cols-[1fr_0.92fr] lg:gap-14">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={reveal}
              className="relative z-10 py-5 lg:py-12"
            >
              <p className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9A713B] sm:text-xs">
                <span className="h-px w-9 bg-[#B78B50]" />
                Demét · Business designer
              </p>

              <h1 className="max-w-[740px] font-serif text-[clamp(54px,7vw,100px)] leading-[0.94] tracking-[-0.065em]">
                Business clarity,
                <span className="mt-1 block font-serif italic font-normal text-[#B78B50]">
                  built with heart.
                </span>
              </h1>

              <p className="mt-7 max-w-[500px] text-sm leading-7 text-[#17130F]/65 sm:text-base sm:leading-8">
                When growth makes business complicated, I help founders and
                leadership teams see the whole picture and design what comes
                next.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="mailto:demet@designerprograms.com.au"
                  className="group inline-flex items-center gap-4 rounded-full bg-[#17130F] py-2 pl-6 pr-2 text-xs font-semibold text-white shadow-lg shadow-[#17130F]/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#B78B50] hover:text-[#17130F] hover:shadow-xl"
                >
                  Book a conversation
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AA6C] text-base text-[#17130F] transition-transform duration-300 group-hover:rotate-45"
                  >
                    ↗
                  </span>
                </Link>
                <Link
                  href="#about"
                  className="group inline-flex items-center gap-3 rounded-full bg-white/70 px-4 py-3 text-xs font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md"
                >
                  Get to know Demét
                  <span
                    aria-hidden="true"
                    className="text-sm text-[#9A713B] transition-transform duration-300 group-hover:translate-x-1"
                  >
                    ↗
                  </span>
                </Link>
              </div>

              <div className="mt-10 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#17130F]/50">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B78B50]/50 bg-white/60 text-base text-[#9A713B] transition-all duration-300 hover:-translate-y-1 hover:bg-[#B78B50] hover:text-white">
                  ↓
                </span>
                A thoughtful way forward
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative mx-auto w-full max-w-[570px] lg:mr-0"
            >
              <div className="absolute right-0 top-0 h-[88%] w-[88%] rounded-t-[48%] bg-[#E8DDC9]" />
              <div className="relative ml-auto h-[430px] w-[88%] overflow-hidden rounded-t-[48%] sm:h-[560px]">
                <Image
                  src="https://designerprograms.com.au/wp-content/uploads/2026/08/demet-portrait-1-682x1024.webp"
                  alt="Demét, founder of Designer Programs"
                  fill
                  priority
                  unoptimized
                  className="image-hover object-cover object-[center_30%]"
                />
              </div>

              <div className="float-slow absolute bottom-7 left-0 max-w-[175px] rounded-2xl border border-white/10 bg-[#17130F] px-5 py-4 text-white shadow-xl sm:bottom-12 sm:left-[-18px] sm:max-w-[205px] sm:px-6 sm:py-5">
                <span className="font-serif text-4xl leading-none text-[#D4AA6C] sm:text-5xl">
                  40
                </span>
                <p className="mt-2 text-[9px] uppercase leading-5 tracking-[0.15em] text-white/70 sm:text-[10px]">
                  Years of business experience
                </p>
              </div>
              <span className="absolute left-0 top-10 hidden text-[9px] font-semibold uppercase tracking-[0.25em] text-[#9A713B] [writing-mode:vertical-rl] sm:block">
                Think differently · design better
              </span>
            </motion.div>
          </div>

          <div className="mx-auto mt-12 flex max-w-[1320px] flex-col justify-between gap-4 border-t border-[#17130F]/15 pt-5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#17130F]/50 sm:flex-row sm:items-center">
            <span>A different way to approach business</span>
            <span className="text-[#17130F]">
              Design <b className="px-2 text-[#B78B50]">/</b> Align{" "}
              <b className="px-2 text-[#B78B50]">/</b> Refine{" "}
              <b className="px-2 text-[#B78B50]">/</b> Elevate
            </span>
          </div>
        </section>

        <section
          aria-label="Experience and recognition"
          className="bg-[#F2EEE5] px-5 py-7 sm:px-10 lg:px-16"
        >
          <div className="mx-auto grid max-w-[1320px] gap-3 md:grid-cols-[1fr_1.4fr_1fr] md:items-center md:gap-4">
            <div className="rounded-2xl border border-[#17130F]/5 bg-white/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#9A713B]">
                Grounded in experience
              </p>
              <p className="mt-2 font-serif text-2xl">Nearly 40 years</p>
            </div>

            <div className="rounded-2xl border border-[#17130F]/5 bg-white/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#9A713B]">
                Perspective across
              </p>
              <p className="mt-2 text-xs leading-6 text-[#17130F]/70">
                Insurance · Banking · Taxation · Manufacturing · Health
              </p>
            </div>

            <Link
              href="/awards"
              className="group flex items-center gap-4 rounded-2xl border border-[#17130F]/5 bg-white/80 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#B78B50]/40 hover:shadow-lg"
            >
              <Image
                src="https://designerprograms.com.au/wp-content/uploads/2026/09/37-removebg-preview.png"
                alt="2026 AusMumpreneur Bronze Overcoming the Odds Award"
                width={500}
                height={500}
                unoptimized
                className="h-16 w-16 shrink-0 rounded-full object-cover mix-blend-multiply"
              />
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9A713B]">
                  2026 recognition
                </p>
                <p className="mt-1 text-xs leading-5 text-[#17130F]/70">
                  AusMumpreneur Bronze · Overcoming the Odds
                </p>
              </div>
              <span
                aria-hidden="true"
                className="ml-auto flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F2EEE5] text-sm text-[#9A713B] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#17130F] group-hover:text-white"
              >
                ↗
              </span>
            </Link>
          </div>
        </section>

        <section
          id="about"
          className="scroll-mt-24 bg-[#F7F3EA] px-5 py-16 sm:px-10 sm:py-24 lg:px-16 lg:py-28"
        >
          <div className="mx-auto grid max-w-[1320px] items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={reveal}
              className="relative"
            >
              <div className="relative h-[310px] overflow-hidden rounded-[2rem] sm:h-[440px]">
                <Image
                  src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=85"
                  alt="A calm, light-filled workspace"
                  fill
                  unoptimized
                  className="image-hover object-cover"
                />
              </div>
              <div className="absolute -bottom-5 right-4 max-w-[235px] rounded-2xl border border-white/10 bg-[#17130F] px-5 py-4 text-white shadow-xl sm:-right-5 sm:px-7 sm:py-6">
                <p className="font-serif text-2xl italic text-[#D4AA6C] sm:text-3xl">
                  See the whole picture.
                </p>
                <p className="mt-2 text-[10px] leading-5 text-white/65">
                  Understand the business behind the business.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={reveal}
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9A713B]">
                Meet Demét
              </p>
              <h2 className="mt-4 max-w-[700px] font-serif text-[clamp(38px,5vw,68px)] leading-[1.05] tracking-[-0.05em]">
                A calm head for
                <span className="block italic text-[#B78B50]">
                  complicated businesses.
                </span>
              </h2>
              <p className="mt-6 max-w-[620px] text-sm leading-7 text-[#17130F]/65 sm:text-base sm:leading-8">
                I&apos;m Demét, founder of Designer Programs. After nearly four
                decades in leadership, operations and transformation, I now
                work alongside business owners to make meaningful change
                practical.
              </p>
              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {[
                  "Look at the whole system",
                  "Find what gets in the way",
                  "Stay through the change",
                ].map((point, index) => (
                  <div
                    key={point}
                    className="flex items-start gap-3 rounded-2xl border border-[#17130F]/10 bg-white/70 p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#B78B50]/50 hover:bg-white hover:shadow-md"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F2EEE5] font-serif text-xs italic text-[#9A713B]">
                      0{index + 1}
                    </span>
                    <p className="pt-1 text-xs font-medium leading-5 text-[#17130F]/75">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section
          id="services"
          className="scroll-mt-24 px-5 py-16 sm:px-10 sm:py-24 lg:px-16 lg:py-28"
        >
          <div className="mx-auto max-w-[1320px]">
            <div className="mb-9 flex flex-col justify-between gap-5 sm:mb-12 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9A713B]">
                  How I help
                </p>
                <h2 className="mt-3 font-serif text-[clamp(38px,5vw,68px)] leading-[1.05] tracking-[-0.05em]">
                  Thoughtful solutions.
                  <span className="block italic text-[#B78B50]">
                    Designed for your business.
                  </span>
                </h2>
              </div>
              <p className="max-w-[340px] text-sm leading-7 text-[#17130F]/60">
                No off-the-shelf answers. Just the right support for what your
                business needs next.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {services.map((service) => (
                <motion.article
                  key={service.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={reveal}
                  className="group grid overflow-hidden rounded-[1.75rem] border border-[#17130F]/10 bg-[#FFFDF8] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#B78B50]/50 hover:shadow-[0_24px_70px_rgba(23,19,15,0.12)] md:grid-cols-[0.92fr_1.08fr]"
                >
                  <div className="relative min-h-[220px] overflow-hidden sm:min-h-[250px]">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      unoptimized
                      className="image-hover object-cover group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFDF8] font-serif text-sm text-[#9A713B]">
                      {service.number}
                    </span>
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:p-8">
                    <h3 className="font-serif text-[26px] leading-tight sm:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 max-w-[360px] text-xs leading-6 text-[#17130F]/60 sm:text-sm">
                      {service.description}
                    </p>
                    <Link
                      href={`/services#${service.slug}`}
                      aria-label={`Discuss ${service.title}`}
                      className="group/link mt-5 inline-flex w-fit items-center gap-3 rounded-full bg-[#F2EEE5] py-2 pl-4 pr-2 text-[9px] font-semibold uppercase tracking-[0.13em] text-[#17130F] transition-all duration-300 hover:bg-[#17130F] hover:text-white"
                    >
                      Explore together
                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-[#D4AA6C] text-sm text-[#17130F] transition-transform duration-300 group-hover/link:rotate-45"
                      >
                        ↗
                      </span>
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="experience"
          className="scroll-mt-24 bg-[#17130F] px-5 py-16 text-[#FFFDF8] sm:px-10 sm:py-24 lg:px-16 lg:py-28"
        >
          <div className="mx-auto max-w-[1320px]">
            <div className="grid gap-8 border-b border-white/20 pb-9 lg:grid-cols-[1fr_0.75fr] lg:items-end">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D4AA6C]">
                  Experience in action
                </p>
                <h2 className="mt-4 max-w-[780px] font-serif text-[clamp(40px,6vw,74px)] leading-[1.02] tracking-[-0.05em]">
                  The work is done when
                  <span className="block italic text-[#D4AA6C]">
                    the change works.
                  </span>
                </h2>
              </div>
              <p className="max-w-[390px] text-sm leading-7 text-white/60">
                Practical improvements across people, operations and strategy.
                Built around the business in front of us.
              </p>
            </div>

            <div className="grid gap-0 md:grid-cols-3">
              {experienceAreas.map((area) => (
                <div
                  key={area.number}
                  className="group mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AA6C]/50 hover:bg-white/[0.08] hover:shadow-xl md:mx-2 md:mt-8 md:p-6 first:md:ml-0 last:md:mr-0"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AA6C]/15 font-serif text-sm italic text-[#D4AA6C] transition-colors duration-300 group-hover:bg-[#D4AA6C] group-hover:text-[#17130F]">
                    {area.number}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl">{area.title}</h3>
                  <ul className="mt-4 space-y-3">
                    {area.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex gap-3 text-xs leading-6 text-white/60"
                      >
                        <span className="text-[#D4AA6C]" aria-hidden="true">
                          ↗
                        </span>
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="dare-method"
          className="scroll-mt-24 bg-[#F2EEE5] px-5 py-16 sm:px-10 sm:py-24 lg:px-16 lg:py-28"
        >
          <div className="mx-auto max-w-[1320px]">
            <div className="mb-10 flex flex-col justify-between gap-5 sm:mb-14 sm:flex-row sm:items-end">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9A713B]">
                  The DARE method™
                </p>
                <h2 className="mt-4 max-w-[700px] font-serif text-[clamp(40px,6vw,74px)] leading-[1.02] tracking-[-0.05em]">
                  A clear path from
                  <span className="block italic text-[#B78B50]">
                    complexity to confidence.
                  </span>
                </h2>
              </div>
              <p className="max-w-[340px] text-sm leading-7 text-[#17130F]/60">
                Four considered steps that turn a big challenge into practical
                progress.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {dareSteps.map((step) => (
                <motion.article
                  key={step.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={reveal}
                  className="group rounded-[1.5rem] border border-[#17130F]/5 border-t-4 border-t-[#B78B50] bg-[#FFFDF8] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2EEE5] font-serif text-sm italic text-[#9A713B]">
                      {step.number}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2EEE5] text-sm text-[#9A713B] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#17130F] group-hover:text-white" aria-hidden="true">
                      ↗
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-3xl">{step.title}</h3>
                  <p className="mt-3 text-xs leading-6 text-[#17130F]/60">
                    {step.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="cta-parallax relative isolate scroll-mt-24 overflow-hidden px-5 py-12 text-white sm:px-10 sm:py-16 lg:px-16"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1600&q=85')",
          }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#17130F]/80 via-[#17130F]/65 to-[#17130F]/80"
          />
          <div
            aria-hidden="true"
            className="absolute -right-36 -top-40 h-[28rem] w-[28rem] rounded-full border border-white/10 sm:-right-20 sm:-top-48"
          />
          <div className="relative z-10 mx-auto flex min-h-[390px] max-w-[1320px] items-center justify-center rounded-[2rem] border border-white/20 bg-white/[0.06] px-5 py-12 shadow-2xl shadow-black/20 backdrop-blur-[2px] sm:min-h-[440px] sm:rounded-[2.5rem] sm:px-10 sm:py-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={reveal}
              className="max-w-[900px] text-center"
            >
              <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#F0D8B3]">
                <span aria-hidden="true" className="text-sm text-[#D4AA6C]">
                  ✦
                </span>
                Have a business challenge in mind?
              </p>
              <h2 className="mt-6 font-serif text-[clamp(42px,7vw,88px)] leading-[0.98] tracking-[-0.06em]">
                Let&apos;s talk it
                <span className="block italic text-[#D4AA6C]">
                  through together.
                </span>
              </h2>
              <p className="mx-auto mt-6 max-w-[560px] text-sm leading-7 text-white/75">
                You don&apos;t need to have everything figured out. We can
                start with what feels complicated and find a practical next
                step.
              </p>
              <Link
                href="mailto:demet@designerprograms.com.au"
                className="group mt-8 inline-flex items-center gap-4 rounded-full bg-[#D4AA6C] py-2 pl-6 pr-2 text-xs font-semibold text-[#17130F] shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
              >
                Book a conversation
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#17130F] text-base text-white transition-transform duration-300 group-hover:rotate-45"
                >
                  ↗
                </span>
              </Link>
              <p className="mt-4 text-xs text-white/70">
                Or email{" "}
                <Link
                  href="mailto:demet@designerprograms.com.au"
                  className="underline decoration-[#D4AA6C]/70 underline-offset-4 transition-colors hover:text-[#D4AA6C]"
                >
                  demet@designerprograms.com.au
                </Link>
              </p>
              <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/10 px-4 py-2 text-[8px] font-semibold uppercase tracking-[0.17em] text-white/60">
                Design <span className="text-[#D4AA6C]">·</span> Align
                <span className="text-[#D4AA6C]">·</span> Refine
                <span className="text-[#D4AA6C]">·</span> Elevate
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
