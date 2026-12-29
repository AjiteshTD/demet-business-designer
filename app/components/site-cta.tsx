"use client";

import Link from "next/link";

export default function SiteCta() {
  return (
    <section
      id="site-cta"
      aria-labelledby="site-cta-title"
      className="cta-parallax relative isolate overflow-hidden px-5 py-12 text-white sm:px-10 sm:py-10 lg:px-16"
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
      <div className="animate-fade-up relative z-10 mx-auto flex min-h-[390px] max-w-[1320px] items-center justify-center rounded-[2rem] border border-white/20 bg-white/[0.06] px-5 py-12 shadow-2xl shadow-black/20 backdrop-blur-[2px] sm:min-h-[440px] sm:rounded-[2.5rem] sm:px-10 sm:py-16">
        <div className="max-w-[900px] text-center">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#F0D8B3]">
            <span aria-hidden="true" className="text-sm text-[#D4AA6C]">
              ✦
            </span>
            Have a business challenge in mind?
          </p>
          <h2
            id="site-cta-title"
            className="mt-5 font-serif text-[clamp(42px,7vw,88px)] leading-[0.98] tracking-[-0.06em]"
          >
            Let&apos;s talk it
            <span className="block italic text-[#D4AA6C]">
              through together.
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-[560px] text-sm leading-7 text-white/75">
            You don&apos;t need to have everything figured out. We can start
            with what feels complicated and find a practical next step.
          </p>
          <Link
            href="mailto:demet@designerprograms.com.au"
            className="group mt-8 inline-flex items-center gap-4 rounded-full bg-[#D4AA6C] py-2 pl-6 pr-2 text-xs font-semibold text-[#17130F] shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
          >
            Start a conversation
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
          <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.17em] text-white/60">
            Design <span className="text-[#D4AA6C]">·</span> Align
            <span className="text-[#D4AA6C]">·</span> Refine
            <span className="text-[#D4AA6C]">·</span> Elevate
          </div>
        </div>
      </div>
    </section>
  );
}
