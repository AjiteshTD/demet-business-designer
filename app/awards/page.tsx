
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Award,
  ArrowUpRight,
  Compass,
  Users,
  Lightbulb,
  Sprout,
} from "lucide-react";

import SiteCta from "@/app/components/site-cta";

export const metadata: Metadata = {
  title: "Awards & Recognition | Demét Business Designer",
  description:
    "Recognition is a moment to reflect, celebrate progress and keep moving forward.",
};

const reflections = [
  {
    number: "01",
    title: "Recognition",
    description:
      "A reminder that meaningful work makes a difference. This recognition celebrates the commitment, courage and determination behind the journey.",
    icon: Award,
  },
  {
    number: "02",
    title: "Experience",
    description:
      "Every challenge brings a new perspective. Real experience creates the understanding needed to help people and businesses move forward.",
    icon: Compass,
  },
  {
    number: "03",
    title: "What's next",
    description:
      "An award is not the destination. It is encouragement to keep learning, creating opportunities and making a positive impact.",
    icon: Sprout,
  },
];

const values = [
  {
    title: "People first",
    description: "Building meaningful connections and supporting people.",
    icon: Users,
  },
  {
    title: "Fresh perspective",
    description: "Looking beyond the obvious to find better possibilities.",
    icon: Lightbulb,
  },
  {
    title: "Purposeful progress",
    description: "Turning ideas into action and creating lasting progress.",
    icon: Sprout,
  },
];

export default function AwardsPage() {
  return (
    <main className="overflow-hidden bg-[#F9F6EE] text-[#17130F]">
      {/* HERO */}
      <section className="relative px-6 pb-20 pt-28 md:px-10 md:pb-28 md:pt-36">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
            <div>
              <div className="mb-8 flex items-center gap-3">
                <span className="h-px w-10 bg-[#B78B50]" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9A713B]">
                  2026 · A MOMENT TO CELEBRATE
                </span>
              </div>

              <h1 className="max-w-3xl font-serif text-5xl leading-[1.08] tracking-tight md:text-7xl">
                A moment of
                <span className="block italic text-[#B78B50]">
                  recognition.
                </span>
              </h1>

              <p className="mt-8 max-w-xl text-base leading-8 text-[#62594E] md:text-lg">
                Some moments remind us why we started. This recognition is one
                of them — a celebration of resilience, purpose and the people
                who make the journey meaningful.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-5">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#17130F] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#B78B50]"
                >
                  Discover our story
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <span className="text-sm text-[#62594E]">
                  Bronze · Overcoming the Odds
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[540px]">
              <div className="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-[#E8D8BF] blur-2xl" />

              <div className="relative overflow-hidden rounded-[28px] bg-[#F2EDE3] p-5 md:p-9">
                <div className="absolute left-8 top-8 z-10">
                  <span className="rounded-full border border-[#D4AA6C] bg-[#F9F6EE]/80 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A713B] backdrop-blur-sm">
                    A proud moment
                  </span>
                </div>

                <div className="relative flex min-h-[360px] items-center justify-center md:min-h-[470px]">
                  <Image
                    src="https://designerprograms.com.au/wp-content/uploads/2026/09/37-removebg-preview.png"
                    alt="Demét Business Designer award recognition"
                    fill
                    priority
                    unoptimized
                    className="object-contain p-8"
                    sizes="(max-width: 768px) 100vw, 540px"
                  />
                </div>
              </div>

              <div className="absolute -bottom-6 -left-5 hidden rounded-2xl border border-[#E5DCCF] bg-[#F9F6EE] px-6 py-5 shadow-lg md:block">
                <p className="font-serif text-3xl text-[#B78B50]">Bronze</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-[#62594E]">
                  Overcoming the Odds
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="border-y border-[#E5DCCF] bg-[#F2EDE3] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-end lg:gap-16">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9A713B]">
                Beyond the award
              </span>

              <h2 className="mt-6 font-serif text-4xl leading-[1.15] tracking-tight md:text-5xl">
                <span className="block whitespace-nowrap">
                  The award is a moment.
                </span>
                <span className="block whitespace-nowrap italic text-[#B78B50]">
                  The purpose continues.
                </span>
              </h2>
            </div>

            <div className="flex flex-col justify-end">
              <p className="max-w-2xl text-base leading-8 text-[#62594E] md:text-lg">
                Recognition gives us a chance to pause and appreciate how far we
                have come. But the real value lies in what we do next — the
                ideas we bring to life, the people we support and the difference
                we continue to make.
              </p>
            </div>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {reflections.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className="group rounded-2xl border border-[#E5DCCF] bg-[#F9F6EE] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#B78B50] hover:shadow-xl md:p-9"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[#B78B50]">
                      {item.number}
                    </span>
                    <Icon
                      size={25}
                      strokeWidth={1.4}
                      className="text-[#B78B50] transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  <h3 className="mt-12 font-serif text-2xl text-[#17130F]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#62594E]">
                    {item.description}
                  </p>

                  <div className="mt-8 h-px w-full bg-[#E5DCCF] transition-all duration-300 group-hover:bg-[#B78B50]" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-[#F9F6EE] px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9A713B]">
              What matters most
            </span>

            <h2 className="mt-6 font-serif text-4xl leading-tight text-[#17130F] md:text-5xl">
              Recognition is built on
              <span className="italic text-[#B78B50]">
                {" "}meaningful work.
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-[#62594E]">
              The principles behind every step forward continue to shape the
              work we do.
            </p>
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-3">
            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="relative">
                  <span className="font-serif text-5xl text-[#D8C8B0]">
                    0{index + 1}
                  </span>

                  <div className="mt-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#F2EDE3] text-[#B78B50]">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>

                  <h3 className="mt-6 font-serif text-2xl text-[#17130F]">
                    {item.title}
                  </h3>

                  <p className="mt-3 max-w-sm text-sm leading-7 text-[#62594E]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <SiteCta />
    </main>
  );
}
