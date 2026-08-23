"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/container";

const primaryLinks = [
  { href: "/companies", label: "Companies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const legalLinks = [
  { href: "/legal", label: "Legal" },
  { href: "/privacy", label: "Privacy" },
];

const companyLinks = [
  { href: "https://ordirix.fr", label: "ORDIRIX" },
];

function footerLinkClassName(isActive: boolean) {
  return `text-body-sm underline-offset-4 transition-colors duration-(--duration-fast) ease-(--ease-standard) focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
    isActive
      ? "text-foreground underline"
      : "text-muted-foreground-strong hover:text-foreground"
  }`;
}

export function Footer() {
  const pathname = usePathname();

  return (
    <footer className="bg-background text-foreground">
      <Container>
        <div className="border-t border-border py-(--spacing-section-sm)">
          <div className="flex flex-col gap-10 md:flex-row md:flex-wrap md:items-start md:gap-x-16 md:gap-y-10">
            <div className="max-w-xs">
              <Image
                src="/brand/logo-horizontal-dark.svg"
                alt="Brandsleeks Group"
                width={210}
                height={48}
              />
              <p className="mt-6 text-body-sm text-muted-foreground-strong">
                The home of ORDIRIX, HYPETELL and future specialised
                businesses built for clear commercial and operational needs.
              </p>
            </div>

            <nav aria-label="Footer" className="flex flex-col gap-3">
              {primaryLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={footerLinkClassName(pathname === link.href)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <nav aria-label="Legal" className="flex flex-col gap-3">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={footerLinkClassName(pathname === link.href)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div>
              <p className="text-caption font-medium uppercase tracking-[0.18em] text-muted-foreground">Companies</p>
              <nav aria-label="Company websites" className="mt-4 flex flex-col gap-3">
                {companyLinks.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={footerLinkClassName(false)}>
                    {link.label}
                  </a>
                ))}
                <span className="text-body-sm text-muted-foreground">HYPETELL — website to follow</span>
              </nav>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-2 text-caption text-muted-foreground sm:flex-row sm:items-center sm:gap-4">
            <p>© 2026 Brandsleeks Group Ltd. All rights reserved.</p>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <p>Registered in the United Kingdom.</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
