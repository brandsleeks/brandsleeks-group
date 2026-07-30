import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { MobileMenu } from "@/components/site/mobile-menu";

const links = [
  { href: "/companies", label: "Companies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-transparent">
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

        <Link
          href="/companies"
          className="hidden text-body-sm font-medium text-gold underline-offset-4 transition-colors duration-(--duration-fast) ease-(--ease-standard) hover:text-gold-warm hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:block"
        >
          Explore our companies
        </Link>

        <MobileMenu />
      </Container>
    </header>
  );
}
