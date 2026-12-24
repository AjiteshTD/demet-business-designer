import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services | Demét Business Designer",
  description:
    "Explore strategic advisory, business design, operational improvement, and transformation support for founders and leadership teams.",
};

const services = [
  {
    id: "strategic-advisory",
    number: "01",
    title: "Strategic advisory",
    intro:
      "Sometimes you don’t need another consultant. You need an experienced thinking partner who can stand outside the noise, see what is hard to see from inside the business, and help you make sense of what comes next.",
    includes: [
      "Clarifying what is happening and what needs attention",
      "Sorting priorities and weighing important decisions",
      "Turning a broad challenge into a practical next step",
    ],
    fit: "When you need perspective, direction or a confident next move.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=85",
    alt: "Business planning notes and a laptop on a desk",
  },
  {
    id: "business-design",
    number: "02",
    title: "Business design & tailored programs",
    intro:
      "I design around the business in front of me—connecting strategy, people, processes, systems and customer experience into a practical roadmap for change.",
    includes: [
      "Shaping a clear business or service model",
      "Connecting the customer journey with day-to-day delivery",
      "Building a tailored program and roadmap for change",
    ],
    fit: "When your vision is clear, but the way to deliver it is not.",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=85",
    alt: "A small team discussing a business plan together",
  },
  {
    id: "operational-improvement",
    number: "03",
    title: "Operational improvement",
    intro:
      "I identify inefficiencies, duplicated effort, unclear roles, bottlenecks and gaps in systems or processes, then redesign the way work flows through the business.",
    includes: [
      "Finding friction, duplication and process gaps",
      "Clarifying roles, responsibilities and handoffs",
      "Making systems and everyday work simpler to manage",
    ],
    fit: "When the business feels harder to run than it should.",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=85",
    alt: "Colleagues reviewing how work moves through their team",
  },
  {
    id: "transformation-implementation",
    number: "04",
    title: "Transformation & implementation",
    intro:
      "Good ideas mean very little if they never become reality. I stay alongside your business through implementation, translating strategy into action and helping make sure the change works.",
    includes: [
      "Turning decisions into a sequence of achievable actions",
      "Supporting teams as new ways of working take shape",
      "Addressing practical barriers as implementation unfolds",
    ],
    fit: "When you’re ready to move from recommendation to real change.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=85",
    alt: "A team collaborating around a transformation plan",
  },
];

export default function ServicesPage() {
  return (
    <main className="overflow-hidden bg-[#FFFDF8] text-[#17130F]">
      <section
        aria-labelledby="services-title"
        className="bg-[#F7F3EA] px-5 py-12 sm:px-10 sm:py-20 lg:px-16 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1320px] items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9A713B]">
              <span className="h-px w-9 bg-[#B78B50]" />
              Ways to work together
            </p>
            <h1
              id="services-title"
              className="mt-6 max-w-[760px] font-serif text-[clamp(44px,5.4vw,70px)] leading-[0.98] tracking-[-0.06em]"
            >
              <span className="block">Thoughtful support</span>
              <span className="mt-2 block italic text-[#B78B50]">
                for what comes next.
              </span>
            </h1>
            <p className="mt-6 max-w-[620px] text-sm leading-7 text-[#17130F]/70 sm:text-base sm:leading-8">
              Every business arrives at a different point. We look at the whole
              picture, work out what needs attention, and design a practical
              way forward—with support that can continue through implementation.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="#service-list"
                className="group inline-flex items-center gap-4 rounded-full bg-[#17130F] py-2 pl-6 pr-2 text-xs font-semibold text-white shadow-lg shadow-[#17130F]/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#B78B50] hover:text-[#17130F] hover:shadow-xl"
              >
                Explore the services
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AA6C] text-base text-[#17130F] transition-transform duration-300 group-hover:rotate-45"
                >
                  ↘
                </span>
              </Link>
              <Link
                href="mailto:demet@designerprograms.com.au"
                className="group inline-flex items-center gap-3 rounded-full bg-white/70 px-4 py-3 text-xs font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md"
              >
                Talk through a challenge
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
            <div className="relative ml-auto h-[340px] w-[88%] overflow-hidden rounded-[2.5rem] sm:h-[480px]">
              <Image
                src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&q=85"
                alt="A welcoming workspace for thoughtful business planning"
                fill
                priority
                unoptimized
                sizes="(max-width: 640px) 80vw, (max-width: 1024px) 60vw, 40vw"
                className="image-hover object-cover"
              />
            </div>
            <div className="absolute bottom-5 left-0 max-w-[230px] rounded-2xl border border-white/10 bg-[#17130F] px-5 py-4 text-white shadow-xl sm:bottom-10 sm:left-[-18px]">
              <p className="font-serif text-2xl italic text-[#D4AA6C]">
                Built around your business.
              </p>
              <p className="mt-2 text-[10px] leading-5 text-white/65">
                Clear thinking. Practical action. Lasting change.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="service-list"
        aria-label="Services"
        className="px-5 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-24"
      >
        <div className="mx-auto mb-9 max-w-[1320px] sm:mb-12">
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9A713B]">
            How I can help
          </p>
          <h2 className="mt-3 max-w-[800px] font-serif text-[clamp(36px,5vw,62px)] leading-[1.05] tracking-[-0.05em]">
            Start with the challenge.
            <span className="block italic text-[#B78B50]">
              We&apos;ll shape the right response.
            </span>
          </h2>
        </div>

        <div className="mx-auto max-w-[1320px]">
          {services.map((service, index) => (
            <section
              key={service.id}
              id={service.id}
              aria-labelledby={`${service.id}-title`}
              className={`scroll-mt-24 border-t border-[#17130F]/10 py-10 sm:py-14 lg:py-16 ${
                index % 2 === 1 ? "bg-[#F7F3EA]/70" : ""
              }`}
            >
              <div
                className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${
                  index % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div className="relative min-h-[260px] overflow-hidden rounded-[2rem] sm:min-h-[360px]">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="image-hover object-cover"
                  />
                  <span className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#FFFDF8]/95 font-serif text-sm italic text-[#9A713B] shadow-lg">
                    {service.number}
                  </span>
                </div>

                <div className="py-2">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#9A713B]">
                    Service {service.number}
                  </p>
                  <h3
                    id={`${service.id}-title`}
                    className="mt-3 font-serif text-[clamp(30px,4vw,48px)] leading-[1.05] tracking-[-0.04em]"
                  >
                    {service.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#17130F]/70">
                    {service.intro}
                  </p>

                  <div className="mt-5 rounded-2xl border border-[#17130F]/10 bg-white/80 p-5 sm:p-6">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9A713B]">
                      This can include
                    </p>
                    <ul className="mt-4 space-y-3">
                      {service.includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-xs leading-6 text-[#17130F]/70"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F2EEE5] text-[10px] text-[#9A713B]"
                          >
                            ↗
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-4 text-xs leading-6 text-[#17130F]/60">
                    <span className="font-semibold text-[#17130F]">
                      Often useful when:
                    </span>{" "}
                    {service.fit}
                  </p>
                  <Link
                    href="mailto:demet@designerprograms.com.au"
                    className="group mt-5 inline-flex items-center gap-3 rounded-full bg-[#17130F] py-2 pl-5 pr-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#B78B50] hover:text-[#17130F] hover:shadow-lg"
                  >
                    Discuss this service
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4AA6C] text-sm text-[#17130F] transition-transform duration-300 group-hover:rotate-45"
                    >
                      ↗
                    </span>
                  </Link>
                </div>
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className="bg-[#17130F] px-5 py-14 text-center text-[#FFFDF8] sm:px-10 sm:py-20 lg:px-16">
        <div className="mx-auto max-w-[1000px] rounded-[2rem] border border-white/10 bg-white/[0.03] px-6 py-10 sm:px-12 sm:py-14">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D4AA6C]">
            The measure of good advice
          </p>
          <blockquote className="mt-5 font-serif text-[clamp(30px,5vw,58px)] leading-[1.08] tracking-[-0.04em]">
            “The work isn&apos;t finished when the recommendation is made.
            <span className="block italic text-[#D4AA6C]">
              It&apos;s finished when the change works.”
            </span>
          </blockquote>
          <p className="mt-5 text-xs text-white/55">— Demét</p>
        </div>
      </section>

      <section
        id="contact"
        className="bg-[#F2EEE5] px-5 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-24"
      >
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-7 rounded-[2rem] border border-[#17130F]/5 bg-white/75 p-6 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-[740px]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9A713B]">
              Not sure where to start?
            </p>
            <h2 className="mt-3 font-serif text-[clamp(32px,5vw,56px)] leading-[1.05] tracking-[-0.04em]">
              That&apos;s a good place to begin.
            </h2>
            <p className="mt-4 max-w-[560px] text-sm leading-7 text-[#17130F]/65">
              Tell me what feels complicated. We can work out together what
              support would be most useful.
            </p>
          </div>
          <Link
            href="mailto:demet@designerprograms.com.au"
            className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#17130F] py-2 pl-5 pr-2 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#B78B50] hover:text-[#17130F] hover:shadow-lg"
          >
            Start a conversation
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
