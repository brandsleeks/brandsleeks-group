"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/container";
import { MobileMenu } from "@/components/site/mobile-menu";

const links = [
  { href: "/companies", label: "Companies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// A fixed masthead with a constant background and a hairline lower edge.
// It never reacts to what is scrolling beneath it — per the Design
// Constitution, structural chrome behaves identically regardless of where
// the visitor is on the page.
export function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background">
      <Container className="flex items-center justify-between py-5 md:py-6">
        <Link
          href="/"
          aria-label="Brandsleeks Group Ltd — home"
          className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <Image
            src="/brand/logo-horizontal-dark.svg"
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
                className={`text-body-sm underline-offset-4 transition-colors duration-(--duration-fast) ease-(--ease-standard) focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
                  isActive
                    ? "text-foreground underline"
                    : "text-muted-foreground-strong hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <MobileMenu />
      </Container>
    </header>
  );
}
