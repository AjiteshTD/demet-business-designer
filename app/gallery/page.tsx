import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Gallery | Demét Business Designer",
  description:
    "A visual collection of the people, spaces, ideas, and recognition behind Designer Programs.",
};

const galleryItems = [
  {
    title: "Meet Demét",
    category: "The person behind the practice",
    image:
      "https://designerprograms.com.au/wp-content/uploads/2026/08/demet-portrait-1-682x1024.webp",
    alt: "Portrait of Demét, founder of Designer Programs",
    layout: "col-span-2 min-h-[340px] md:col-span-2 md:row-span-2",
    imageClass: "object-cover object-[center_30%]",
    isAward: false,
  },
  {
    title: "A space to think",
    category: "Room for a fresh perspective",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&q=85",
    alt: "A bright, welcoming workspace",
    layout: "col-span-2 min-h-[240px] md:col-span-2 md:row-span-1",
    imageClass: "object-cover",
    isAward: false,
  },
  {
    title: "Recognition",
    category: "2026 AusMumpreneur Awards",
    image:
      "https://designerprograms.com.au/wp-content/uploads/2026/09/37-removebg-preview.png",
    alt: "2026 AusMumpreneur Bronze Overcoming the Odds Award",
    layout:
      "col-span-2 min-h-[260px] bg-[#F2EEE5] md:col-span-1 md:row-span-2",
    imageClass: "object-contain p-8",
    isAward: true,
  },
  {
    title: "Ideas taking shape",
    category: "Strategy and planning",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=85",
    alt: "A team member making notes beside a laptop",
    layout: "col-span-2 min-h-[240px] md:col-span-1 md:row-span-1",
    imageClass: "object-cover",
    isAward: false,
  },
  {
    title: "Good work is collaborative",
    category: "People and progress",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&q=85",
    alt: "Colleagues working together around a table",
    layout: "col-span-2 min-h-[240px] md:col-span-2 md:row-span-1",
    imageClass: "object-cover",
    isAward: false,
  },
  {
    title: "Make the everyday work better",
    category: "Operations and change",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=85",
    alt: "A team reviewing work together",
    layout: "col-span-2 min-h-[260px] md:col-span-2 md:row-span-2",
    imageClass: "object-cover",
    isAward: false,
  },
];

export default function GalleryPage() {
  return (
    <main className="overflow-hidden bg-[#FFFDF8] text-[#17130F]">
      <section
        aria-labelledby="gallery-title"
        className="bg-[#F7F3EA] px-5 py-12 sm:px-10 sm:py-20 lg:px-16 lg:py-24"
      >
        <div className="mx-auto grid max-w-[1320px] gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">
          <div>
            <p className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9A713B]">
              <span className="h-px w-9 bg-[#B78B50]" />
              A visual collection
            </p>
            <h1
              id="gallery-title"
              className="mt-6 font-serif text-[clamp(48px,7vw,86px)] leading-[0.96] tracking-[-0.06em]"
            >
              People, spaces
              <span className="mt-2 block italic text-[#B78B50]">
                and ideas in motion.
              </span>
            </h1>
          </div>
          <div>
            <p className="max-w-[480px] text-sm leading-7 text-[#17130F]/70 sm:text-base sm:leading-8">
              A glimpse of the thinking and values behind Designer Programs:
              stay curious, see the whole picture and make meaningful change
              practical.
            </p>
            <p className="mt-3 text-[10px] leading-5 text-[#17130F]/50">
              Demét&apos;s portrait and award are original. Workspace and team
              imagery is illustrative.
            </p>
            <Link
              href="/services"
              className="group mt-5 inline-flex items-center gap-3 rounded-full bg-white/80 px-4 py-3 text-xs font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md"
            >
              Explore the services
              <span
                aria-hidden="true"
                className="text-sm text-[#9A713B] transition-transform duration-300 group-hover:translate-x-1"
              >
                ↗
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-label="Gallery"
        className="px-5 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20"
      >
        <div className="mx-auto grid max-w-[1320px] grid-cols-2 gap-3 sm:gap-5 md:auto-rows-[190px] md:grid-cols-4">
          {galleryItems.map((item) => {
            const isAward = item.isAward;

            return (
              <figure
                key={item.title}
                className={`group relative isolate overflow-hidden rounded-[1.75rem] border border-[#17130F]/5 ${item.layout}`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={`image-hover transition-transform duration-700 group-hover:scale-105 ${item.imageClass}`}
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isAward
                      ? "bg-gradient-to-t from-[#F2EEE5] via-[#F2EEE5]/30 to-transparent"
                      : "bg-gradient-to-t from-[#17130F]/80 via-[#17130F]/10 to-transparent"
                  }`}
                />
                <figcaption
                  className={`absolute inset-x-0 bottom-0 p-4 sm:p-6 ${
                    isAward ? "text-[#17130F]" : "text-white"
                  }`}
                >
                  <p
                    className={`text-[8px] font-semibold uppercase tracking-[0.2em] ${
                      isAward ? "text-[#6D512E]" : "text-[#F0D8B3]"
                    }`}
                  >
                    {item.category}
                  </p>
                  <h2 className="mt-1 font-serif text-xl leading-tight sm:text-2xl">
                    {item.title}
                  </h2>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      <section className="bg-[#17130F] px-5 py-14 text-center text-[#FFFDF8] sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-[820px]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D4AA6C]">
            Have something in mind?
          </p>
          <h2 className="mt-4 font-serif text-[clamp(38px,6vw,68px)] leading-[1.04] tracking-[-0.05em]">
            Let&apos;s make your next chapter
            <span className="block italic text-[#D4AA6C]">a little clearer.</span>
          </h2>
          <Link
            href="/contact"
            className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#D4AA6C] py-2 pl-5 pr-2 text-xs font-semibold text-[#17130F] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
          >
            Get in touch
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#17130F] text-sm text-white transition-transform duration-300 group-hover:rotate-45"
            >
              ↗
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
