"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/container";

const links = [
  { href: "/companies", label: "Companies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/legal", label: "Legal" },
  { href: "/privacy", label: "Privacy" },
];

export function Footer() {
  const pathname = usePathname();

  return (
    <footer className="bg-background text-foreground">
      <Container>
        <div className="border-t border-border py-(--spacing-section-sm)">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <Image
              src="/brand/logo-horizontal-dark.svg"
              alt="Brandsleeks Group"
              width={210}
              height={48}
            />

            <nav
              aria-label="Footer"
              className="flex flex-wrap gap-x-8 gap-y-3"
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
          </div>

          <p className="mt-14 text-caption text-muted-foreground">
            © 2026 Brandsleeks Group Ltd. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
