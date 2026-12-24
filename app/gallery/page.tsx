import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteCta from "@/app/components/site-cta";

export const metadata: Metadata = {
  title: "Gallery | Demét Business Designer",
  description:
    "A visual collection of Demét, the work and the recognition behind Designer Programs.",
};

export default function GalleryPage() {
  return (
    <main className="overflow-hidden bg-[#FFFDF8] text-[#17130F]">
      <section
        aria-labelledby="gallery-title"
        className="bg-[#17130F] px-5 py-14 text-[#FFFDF8] sm:px-10 sm:py-20 lg:px-16 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1320px] gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">
          <div>
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D4AA6C]">
              <span className="h-px w-9 bg-[#D4AA6C]" />
              A closer look
            </p>
            <h1
              id="gallery-title"
              className="mt-6 font-serif text-[clamp(48px,7vw,86px)] leading-[0.96] tracking-[-0.06em]"
            >
              The people and
              <span className="mt-2 block italic text-[#D4AA6C]">
                ideas behind the work.
              </span>
            </h1>
          </div>
          <p className="max-w-[470px] text-sm leading-7 text-white/65 sm:text-base sm:leading-8 lg:justify-self-end">
            A small collection of the person, the thinking and the
            recognition behind Designer Programs.
          </p>
        </div>
      </section>

      <section
        aria-label="Gallery"
        className="px-5 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1320px]">
          <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
            <figure className="group relative isolate min-h-[440px] overflow-hidden rounded-[2rem] bg-[#E8DDC9] sm:min-h-[600px]">
              <Image
                src="https://designerprograms.com.au/wp-content/uploads/2026/08/demet-portrait-1-682x1024.webp"
                alt="Portrait of Demét, founder of Designer Programs"
                fill
                priority
                unoptimized
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="image-hover object-cover object-[center_30%] transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#17130F]/75 via-transparent to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#F0D8B3]">
                  The person behind the practice
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl">
                  Meet Demét
                </h2>
              </figcaption>
            </figure>

            <div className="grid gap-5">
              <figure className="group relative isolate min-h-[260px] overflow-hidden rounded-[2rem] bg-[#E8DDC9] sm:min-h-[310px]">
                <Image
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=85"
                  alt="A workspace set up for planning and strategy"
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="image-hover object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#17130F]/75 via-transparent to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#F0D8B3]">
                    Strategy and planning
                  </p>
                  <h2 className="mt-2 font-serif text-2xl sm:text-3xl">
                    Space to see the whole picture
                  </h2>
                </figcaption>
              </figure>

              <Link
                href="/awards"
                className="group flex min-h-[230px] items-center justify-between gap-5 overflow-hidden rounded-[2rem] bg-[#F2EEE5] p-5 transition-colors hover:bg-[#E8DDC9] sm:min-h-[270px] sm:p-7"
              >
                <div className="relative h-36 w-36 shrink-0 sm:h-48 sm:w-48">
                  <Image
                    src="https://designerprograms.com.au/wp-content/uploads/2026/09/37-removebg-preview.png"
                    alt="2026 AusMumpreneur Bronze Award for Overcoming the Odds"
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 144px, 192px"
                    className="object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9A713B]">
                    2026 · AusMumpreneur Awards
                  </p>
                  <h2 className="mt-2 font-serif text-2xl leading-tight sm:text-3xl">
                    Bronze recognition
                  </h2>
                  <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#6D512E]">
                    Overcoming the Odds
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    >
                      ↗
                    </span>
                  </span>
                </div>
              </Link>
            </div>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <figure className="group relative isolate min-h-[280px] overflow-hidden rounded-[2rem] bg-[#E8DDC9] sm:min-h-[360px]">
              <Image
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=85"
                alt="Colleagues working together around a table"
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 50vw"
                className="image-hover object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#17130F]/75 via-transparent to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#F0D8B3]">
                  People and progress
                </p>
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl">
                  Good work is collaborative
                </h2>
              </figcaption>
            </figure>

            <figure className="group relative isolate min-h-[280px] overflow-hidden rounded-[2rem] bg-[#E8DDC9] sm:min-h-[360px]">
              <Image
                src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&q=85"
                alt="A bright, welcoming workspace"
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 50vw"
                className="image-hover object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#17130F]/75 via-transparent to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#F0D8B3]">
                  Room for a fresh perspective
                </p>
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl">
                  Make the everyday work better
                </h2>
              </figcaption>
            </figure>
          </div>

          <p className="mt-5 text-[10px] leading-5 text-[#17130F]/50">
            Demét&apos;s portrait and award image are original. Workplace and
            team imagery is illustrative.
          </p>
        </div>
      </section>

      <SiteCta />
    </main>
  );
}
