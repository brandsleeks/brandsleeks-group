import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";

const links = [
  { href: "/companies", label: "Companies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/legal", label: "Legal" },
  { href: "/privacy", label: "Privacy" },
];

export function Footer() {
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
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-body-sm text-muted-foreground-strong transition-colors duration-(--duration-fast) ease-(--ease-standard) hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  {link.label}
                </Link>
              ))}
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
