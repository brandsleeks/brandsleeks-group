"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/container";
import { MobileMenu } from "@/components/site/mobile-menu";

const links = [
  { href: "/companies", label: "Companies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();

  // The header is fixed and transparent, so it sits directly over whatever
  // section is currently at the top of the viewport. Sections can opt in to
  // a light background via data-header-theme="light"; while one is passing
  // underneath, the header switches its logo/text/focus colors so it stays
  // legible (and WCAG-compliant) against off-white content too.
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const lightSections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-header-theme="light"]'),
    );
    if (lightSections.length === 0) return;

    // Sample whichever section currently sits behind the header's own
    // vertical midpoint (~half of its ~72-80px height), rather than its top
    // or full height — that's what the logo/nav text visually sit against,
    // and it keeps the mismatch window symmetric in both scroll directions.
    const HEADER_MIDPOINT = 40;

    let ticking = false;
    const updateTheme = () => {
      ticking = false;
      const overLight = lightSections.some((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= HEADER_MIDPOINT && rect.bottom > HEADER_MIDPOINT;
      });
      setIsLight(overLight);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateTheme);
    };

    updateTheme();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const logoSrc = isLight
    ? "/brand/logo-horizontal-light.svg"
    : "/brand/logo-horizontal-dark.svg";

  const focusRing = isLight
    ? "focus-visible:outline-inverse-foreground"
    : "focus-visible:outline-gold";

  const navLinkColor = isLight
    ? "text-muted-foreground-on-inverse hover:text-inverse-foreground"
    : "text-muted-foreground-strong hover:text-foreground";

  const ctaColor = isLight
    ? "text-inverse-foreground hover:text-muted-foreground-on-inverse"
    : "text-gold hover:text-gold-warm";

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-transparent">
      <Container className="flex items-center justify-between py-5 md:py-6">
        <Link
          href="/"
          aria-label="Brandsleeks Group Ltd — home"
          className={`focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${focusRing}`}
        >
          <Image
            src={logoSrc}
            alt="Brandsleeks Group"
            width={140}
            height={32}
            priority
          />
        </Link>

        <nav
          className="hidden items-center gap-10 md:flex"
          aria-label="Primary"
        >
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`text-body-sm underline-offset-4 transition-colors duration-(--duration-fast) ease-(--ease-standard) focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${
                  isActive
                    ? `underline ${isLight ? "text-inverse-foreground" : "text-foreground"}`
                    : navLinkColor
                } ${focusRing}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/companies"
          className={`hidden text-body-sm font-medium underline-offset-4 transition-colors duration-(--duration-fast) ease-(--ease-standard) hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 md:block ${ctaColor} ${focusRing}`}
        >
          Explore our companies
        </Link>

        <MobileMenu isLight={isLight} />
      </Container>
    </header>
  );
}
