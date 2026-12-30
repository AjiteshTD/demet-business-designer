
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import SiteCta from "@/app/components/site-cta";

const services = [
  {
    id: "strategic-advisory",
    number: "01",
    title: "Strategic advisory",
    subtitle: "See the bigger picture.",
    description:
      "Sometimes you don't need another consultant. You need an experienced thinking partner who can stand outside the noise, see what is hard to see from inside the business, and help you make sense of what comes next.",
    points: [
      "Clarifying what is happening and what needs attention",
      "Sorting priorities and weighing important decisions",
      "Turning a broad challenge into a practical next step",
    ],
    fit: "When you need perspective, direction or a confident next move.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1600&q=90",
    alt: "Strategic business planning on a desk",
    imageLabel: "Clarity creates possibility",
  },
  {
    id: "business-design",
    number: "02",
    title: "Business design & tailored programs",
    subtitle: "Make the vision work.",
    description:
      "I design around the business in front of me—connecting strategy, people, processes, systems and customer experience into a practical roadmap for change.",
    points: [
      "Shaping a clear business or service model",
      "Connecting the customer journey with everyday delivery",
      "Building a tailored program and roadmap for change",
    ],
    fit: "When your vision is clear, but the way to deliver it is not.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1600&q=90",
    alt: "A team collaborating on a business design project",
    imageLabel: "Designed around your business",
  },
  {
    id: "operational-improvement",
    number: "03",
    title: "Operational improvement",
    subtitle: "Better ways of working.",
    description:
      "I identify inefficiencies, duplicated effort, unclear roles, bottlenecks and gaps in systems or processes, then redesign the way work flows through the business.",
    points: [
      "Finding friction, duplication and process gaps",
      "Clarifying roles, responsibilities and handoffs",
      "Making systems and everyday work simpler to manage",
    ],
    fit: "When the business feels harder to run than it should.",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1600&q=90",
    alt: "Business team reviewing operational processes",
    imageLabel: "Simplify. Improve. Progress.",
  },
  {
    id: "transformation-implementation",
    number: "04",
    title: "Transformation & implementation",
    subtitle: "Turn ideas into action.",
    description:
      "Good ideas mean very little if they never become reality. I stay alongside your business through implementation, translating strategy into action and helping make sure the change works.",
    points: [
      "Turning decisions into achievable actions",
      "Supporting teams as new ways of working take shape",
      "Addressing practical barriers during implementation",
    ],
    fit: "When you're ready to move from recommendation to real change.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1600&q=90",
    alt: "Team working together to implement business transformation",
    imageLabel: "Make meaningful change happen",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" as const },
  },
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-9 bg-[#B78B50]" />
      <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9A713B]">
        {children}
      </span>
    </div>
  );
}

function Arrow() {
  return (
    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#D4AA6C] text-xl text-[#17130F] transition-transform duration-500 group-hover:rotate-45">
      ↗
    </span>
  );
}

export default function ServicesPage() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="overflow-hidden bg-[#F9F6EE] text-[#17130F]">

        {/* HERO */}
        <section className="relative w-full bg-[#F9F6EE]">
          <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-5 pb-20 pt-16 sm:px-10 sm:pb-28 sm:pt-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-16 lg:py-28">

            <motion.div
              initial="hidden"
              animate="visible"
              variants={reveal}
              className="relative z-10"
            >
              <Eyebrow>Services & expertise</Eyebrow>

              <h1 className="mt-8 max-w-[850px] font-serif text-[clamp(52px,7.5vw,104px)] leading-[0.91] tracking-[-0.065em]">
                Business
                <br />
                deserves
                <br />
                <span className="italic text-[#B78B50]">
                  better thinking.
                </span>
              </h1>

              <p className="mt-9 max-w-[520px] text-sm leading-8 text-[#17130F]/65 sm:text-base">
                Thoughtful business design, strategic perspective and
                practical support to help you make sense of complexity
                and move forward with confidence.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <Link
                  href="#services"
                  className="group inline-flex items-center gap-4 rounded-full bg-[#17130F] py-2 pl-6 pr-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#B78B50] hover:text-[#17130F]"
                >
                  Explore the services
                  <Arrow />
                </Link>

                <Link
                  href="mailto:demet@designerprograms.com.au"
                  className="border-b border-[#17130F]/30 pb-2 text-xs transition-colors hover:border-[#B78B50] hover:text-[#9A713B]"
                >
                  Start a conversation ↗
                </Link>
              </div>

              <div className="mt-16 grid max-w-[480px] grid-cols-4 border-t border-[#17130F]/15 pt-6">
                {[
                  ["01", "Understand"],
                  ["02", "Design"],
                  ["03", "Improve"],
                  ["04", "Transform"],
                ].map(([number, label]) => (
                  <div key={number}>
                    <span className="font-serif text-xl text-[#B78B50]">
                      {number}
                    </span>
                    <p className="mt-2 text-[8px] uppercase tracking-[0.13em] text-[#17130F]/55 sm:text-[9px]">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative mx-auto w-full max-w-[650px] lg:ml-auto"
            >
              <div className="absolute -right-3 -top-3 h-[85%] w-[85%] border border-[#B78B50]/50 sm:-right-5 sm:-top-5" />

              <div className="relative h-[390px] overflow-hidden rounded-t-[48%] rounded-b-[2rem] sm:h-[540px] lg:h-[650px]">
                <Image
                  src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1500&q=90"
                  alt="Beautifully designed creative workspace"
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[1500ms] hover:scale-105"
                />
              </div>

              <div className="absolute -bottom-5 left-3 max-w-[250px] rounded-2xl bg-[#17130F] p-6 text-white shadow-2xl sm:-left-8 sm:bottom-12">
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#D4AA6C]">
                  The philosophy
                </p>
                <p className="mt-3 font-serif text-2xl italic leading-tight">
                  Thoughtful ideas. Meaningful outcomes.
                </p>
              </div>

              <div className="absolute right-5 top-5 flex h-16 w-16 items-center justify-center rounded-full border border-white/50 bg-white/20 font-serif text-lg italic text-white backdrop-blur-md">
                D.
              </div>
            </motion.div>

          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="w-full border-y border-[#17130F]/10 bg-[#F2EDE3] px-5 py-20 sm:px-10 sm:py-28 lg:px-16">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={reveal}
            className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-24"
          >
            <div>
             <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A66D50]">A considered approach</span>
              <p className="mt-8 max-w-[280px] font-serif text-3xl italic leading-tight text-[#17130F]/65">
                No templates. No unnecessary complexity.
              </p>
            </div>

            <div>
              <h2 className="max-w-[950px] font-serif text-[clamp(38px,5.5vw,72px)] leading-[1.02] tracking-[-0.055em]">
                Your business is unique.
                <span className="block italic text-[#B78B50]">
                  Your solution should be too.
                </span>
              </h2>

              <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <p className="text-sm leading-8 text-[#17130F]/65">
                  Every business has its own ambitions, challenges and
                  opportunities. Understanding the whole picture is where
                  meaningful progress begins.
                </p>
                <p className="text-sm leading-8 text-[#17130F]/65">
                  We connect the strategic view with practical action,
                  creating a way forward that makes sense for your people,
                  your customers and your business.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* SERVICE INDEX */}
        <section className="w-full bg-[#F9F6EE] px-5 py-10 sm:px-10 sm:py-10 lg:px-16">
          <div className="mx-auto max-w-[1400px]">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={reveal}
              className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A66D50]">Explore the possibilities</span>
                <h2 className="mt-6 font-serif text-5xl tracking-[-0.05em] sm:text-6xl lg:text-7xl">
                  What we can do.
                </h2>
              </div>
              <p className="max-w-[320px] text-xs leading-7 text-[#17130F]/55">
                Four connected areas of expertise. One considered approach
                to making your business work better.
              </p>
            </motion.div>

          </div>
        </section>

        {/* DETAILED SERVICES */}
        <section id="services" className="w-full bg-[#F9F6EE]">
          {services.map((service, index) => {
            const reverse = index % 2 !== 0;

            return (
              <article
                id={service.id}
                key={service.id}
                className="scroll-mt-24 border-t border-[#17130F]/15"
              >
                <div
                  className={`mx-auto grid max-w-[1600px] items-center gap-10 px-5 py-20 sm:px-10 sm:py-28 lg:grid-cols-2 lg:gap-20 lg:px-16 lg:py-32 ${
                    reverse ? "lg:[&>div:first-child]:order-2" : ""
                  }`}
                >
                  {/* IMAGE */}
                  <motion.div
                    initial={{ opacity: 0, x: reverse ? 45 : -45 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative"
                  >
                    <div className="relative h-[340px] overflow-hidden rounded-[2rem] sm:h-[480px] lg:h-[570px]">
                      <Image
                        src={service.image}
                        alt={service.alt}
                        fill
                        unoptimized
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-[1200ms] hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-[#17130F]/45 via-transparent to-transparent" />

                      <div className="absolute left-6 top-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#F9F6EE] font-serif text-xl italic text-[#9A713B]">
                        {service.number}
                      </div>

                      <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between gap-4">
                        <p className="max-w-[250px] font-serif text-2xl italic text-white sm:text-3xl">
                          {service.imageLabel}
                        </p>
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/50 text-xl text-white">
                          ↗
                        </span>
                      </div>
                    </div>

                    <div className="absolute -bottom-4 -right-4 -z-0 h-24 w-24 border-b border-r border-[#B78B50]/50" />
                  </motion.div>

                  {/* CONTENT */}
                  <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="relative z-10"
                  >
                    

                    <p className="mt-8 text-[10px] font-medium uppercase tracking-[0.2em] text-[#9A713B]">
                      {service.subtitle}
                    </p>

                    <h2 className="mt-4 max-w-[650px] font-serif text-[clamp(40px,5vw,68px)] leading-[0.98] tracking-[-0.055em]">
                      {service.title}
                    </h2>

                    <p className="mt-7 max-w-[610px] text-sm leading-8 text-[#17130F]/65">
                      {service.description}
                    </p>

                    <div className="mt-9 border-t border-[#17130F]/15 pt-7">
                      <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#9A713B]">
                        What this can look like
                      </p>

                      <ul className="mt-6 space-y-5">
                        {service.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-4 text-xs leading-7 text-[#17130F]/70 sm:text-sm"
                          >
                            <span className="mt-1 text-sm text-[#B78B50]">
                              ✳
                            </span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 border-l-2 border-[#B78B50] pl-5">
                      <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9A713B]">
                        This is for you when
                      </p>
                      <p className="mt-2 max-w-[550px] text-xs leading-7 text-[#17130F]/65">
                        {service.fit}
                      </p>
                    </div>

                    <Link
                      href={`mailto:demet@designerprograms.com.au?subject=${encodeURIComponent(
                        `Enquiry about ${service.title}`
                      )}`}
                      className="group mt-9 inline-flex items-center gap-5 rounded-full bg-[#17130F] py-2 pl-6 pr-2 text-[9px] font-semibold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#B78B50] hover:text-[#17130F]"
                    >
                      Let&apos;s talk about this
                      <Arrow />
                    </Link>
                  </motion.div>
                </div>
              </article>
            );
          })}
        </section>



        {/* EXISTING CTA COMPONENT */}
        <SiteCta />

      </main>
    </MotionConfig>
  );
}
