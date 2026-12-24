"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/awards", label: "Awards" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);
  const isContactPage = usePathname().replace(/\/$/, "") === "/contact";
  const closeMobileMenu = () => {
    if (mobileMenuRef.current) {
      mobileMenuRef.current.open = false;
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#17130F]/10 bg-[#F7F3EA]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-5 px-5 py-3 sm:px-10 lg:px-16">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3"
          aria-label="Demét Business Designer, home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B78B50]/70 bg-white/60 font-serif text-2xl text-[#9A713B] transition-all duration-300 group-hover:rotate-[-8deg] group-hover:bg-[#17130F] group-hover:text-[#D4AA6C]">
            D
          </span>
          <span>
            <span className="block font-serif text-xl leading-none tracking-tight">
              Demét
            </span>
            <span className="mt-1 block text-[8px] font-semibold uppercase tracking-[0.2em] text-[#17130F]/55">
              Business designer
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-2 xl:flex xl:gap-3 2xl:gap-5"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#17130F]/65 transition-all duration-300 hover:bg-white hover:text-[#9A713B]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {!isContactPage && (
            <Link
              href="mailto:demet@designerprograms.com.au"
              className="group hidden items-center gap-3 rounded-full bg-[#17130F] py-2 pl-5 pr-2 text-[8px] font-semibold uppercase tracking-[0.12em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B78B50] hover:text-[#17130F] hover:shadow-lg xl:inline-flex"
            >
              Book a conversation
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D4AA6C] text-sm text-[#17130F] transition-transform duration-300 group-hover:rotate-45"
              >
                ↗
              </span>
            </Link>
          )}

          <details ref={mobileMenuRef} className="relative xl:hidden">
            <summary
              aria-label="Toggle navigation menu"
              className="flex h-10 cursor-pointer list-none items-center gap-3 rounded-full border border-[#17130F]/20 bg-white/60 px-4 text-[9px] font-semibold uppercase tracking-[0.15em] transition-all duration-300 hover:bg-[#17130F] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A713B]"
            >
              Menu
              <span aria-hidden="true" className="flex flex-col gap-[5px]">
                <span className="h-px w-4 bg-current" />
                <span className="h-px w-4 bg-current" />
              </span>
            </summary>
            <nav
              aria-label="Mobile navigation"
              className="absolute right-0 top-[calc(100%+0.75rem)] flex w-[min(18rem,calc(100vw-2.5rem))] flex-col rounded-2xl border border-[#17130F]/10 bg-[#F7F3EA] p-3 shadow-xl"
            >
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobileMenu}
                  className="rounded-xl px-4 py-3 text-xs font-medium transition-all duration-200 hover:translate-x-1 hover:bg-white hover:text-[#9A713B]"
                >
                  {link.label}
                </Link>
              ))}
              {!isContactPage && (
                <Link
                  href="mailto:demet@designerprograms.com.au"
                  onClick={closeMobileMenu}
                  className="mx-2 mt-2 inline-flex items-center justify-center gap-3 rounded-full bg-[#17130F] px-4 py-3 text-[9px] font-semibold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:bg-[#9A713B]"
                >
                  Book a conversation <span aria-hidden="true">↗</span>
                </Link>
              )}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}