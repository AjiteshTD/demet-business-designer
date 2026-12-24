import Link from "next/link";

const exploreLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Meet Demét" },
  { href: "/services", label: "How I help" },
  { href: "/awards", label: "Awards" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
  { href: "/#experience", label: "Experience" },
  { href: "/#dare-method", label: "The DARE method" },
];

const serviceLinks = [
  { href: "/services#strategic-advisory", label: "Strategic advisory" },
  { href: "/services#business-design", label: "Business design" },
  {
    href: "/services#operational-improvement",
    label: "Operational improvement",
  },
  {
    href: "/services#transformation-implementation",
    label: "Transformation & implementation",
  },
];

const footerLinkClass =
  "w-fit text-xs text-white/60 transition-all duration-200 hover:text-[#D4AA6C]";

export default function Footer() {
  return (
    <footer className="border-t border-[#B78B50]/50 bg-[#17130F] px-5 text-[#FFFDF8] sm:px-10 lg:px-16">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-col justify-between gap-7 border-b border-white/15 py-9 sm:flex-row sm:items-end sm:py-12">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#D4AA6C]">
              Demét · Business designer
            </p>
            <p className="mt-3 max-w-[640px] font-serif text-[clamp(28px,4vw,48px)] leading-tight tracking-[-0.03em]">
              Business clarity,
              <span className="ml-2 italic text-[#D4AA6C]">
                built with heart.
              </span>
            </p>
          </div>
          <Link
            href="mailto:demet@designerprograms.com.au"
            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#D4AA6C] py-2 pl-5 pr-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#17130F] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFFDF8] hover:shadow-lg"
          >
            Start a conversation
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#17130F] text-sm text-white transition-transform duration-300 group-hover:rotate-45"
            >
              ↗
            </span>
          </Link>
        </div>

        <div className="grid gap-9 border-b border-white/15 py-9 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.8fr_1fr_1.2fr] lg:gap-12 lg:py-11">
          <div>
            <Link
              href="/"
              className="group inline-flex items-center gap-3"
              aria-label="Demét Business Designer, back to top"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AA6C]/70 bg-white/5 font-serif text-2xl text-[#D4AA6C] transition-all duration-300 group-hover:rotate-[-8deg] group-hover:bg-[#D4AA6C] group-hover:text-[#17130F]">
                D
              </span>
              <span>
                <span className="block font-serif text-xl leading-none">
                  Demét
                </span>
                <span className="mt-1 block text-[8px] font-semibold uppercase tracking-[0.2em] text-white/45">
                  Business designer
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-[250px] text-xs leading-6 text-white/55">
              Thoughtful business design for clearer decisions and lasting
              change.
            </p>
          </div>

          <div>
            <h2 className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#D4AA6C]">
              Explore
            </h2>
            <nav
              aria-label="Footer navigation"
              className="mt-4 flex flex-col gap-3"
            >
              {exploreLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`${footerLinkClass} rounded-md py-1 hover:translate-x-1`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#D4AA6C]">
              Ways I can help
            </h2>
            <nav aria-label="Services" className="mt-4 flex flex-col gap-3">
              {serviceLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`${footerLinkClass} rounded-md py-1 hover:translate-x-1`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#D4AA6C]">
              Let&apos;s connect
            </h2>
            <p className="mt-4 max-w-[260px] text-xs leading-6 text-white/55">
              Start with a conversation about what feels complicated and what
              your business needs next.
            </p>
            <Link
              href="/contact"
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:bg-[#D4AA6C] hover:text-[#17130F]"
            >
              Contact page <span aria-hidden="true">↗</span>
            </Link>
            <Link
              href="mailto:demet@designerprograms.com.au"
              className="mt-3 block break-all text-xs text-white/80 underline decoration-[#D4AA6C]/50 underline-offset-4 transition-colors hover:text-[#D4AA6C]"
            >
              demet@designerprograms.com.au
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-3 py-5 text-[10px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Designer Programs. All rights reserved.</p>
          <Link
            href="/#home"
            className="w-fit font-semibold uppercase tracking-[0.16em] transition-colors hover:text-[#D4AA6C]"
          >
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
