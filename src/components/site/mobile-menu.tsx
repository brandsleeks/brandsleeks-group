"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

const links = [
  { href: "/companies", label: "Companies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileMenu({ isLight = false }: { isLight?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;

    firstLinkRef.current?.focus();
    document.body.style.overflow = "hidden";

    const getFocusable = () =>
      Array.from(
        wrapperRef.current?.querySelectorAll<HTMLElement>(
          FOCUSABLE_SELECTOR,
        ) ?? [],
      );

    // Tab/Shift+Tab wrap within the wrapper (toggle button + panel links)
    // instead of escaping into the page behind the dialog.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = getFocusable();
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    // Safety net: if focus ever lands outside the trap while open (e.g. a
    // stray programmatic focus call), pull it back in immediately.
    const onFocusIn = (event: FocusEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        getFocusable()[0]?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("focusin", onFocusIn);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("focusin", onFocusIn);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Once open, the panel behind the button is always the opaque dark
  // overlay, so the icon can always be light. Only while closed does it need
  // to react to whatever section is currently behind the (transparent)
  // header bar.
  const barColor =
    isLight && !open ? "bg-inverse-foreground" : "bg-foreground";
  const toggleFocusRing =
    isLight && !open
      ? "focus-visible:outline-inverse-foreground"
      : "focus-visible:outline-gold";

  return (
    <div className="md:hidden" ref={wrapperRef}>
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className={`relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${toggleFocusRing}`}
      >
        <span
          aria-hidden="true"
          className={`h-px w-6 transition-transform duration-(--duration-fast) ease-(--ease-standard) ${barColor} ${
            open ? "translate-y-[6px] rotate-45" : ""
          }`}
        />
        <span
          aria-hidden="true"
          className={`h-px w-6 transition-opacity duration-(--duration-fast) ${barColor} ${
            open ? "opacity-0" : "opacity-100"
          }`}
        />
        <span
          aria-hidden="true"
          className={`h-px w-6 transition-transform duration-(--duration-fast) ease-(--ease-standard) ${barColor} ${
            open ? "-translate-y-[6px] -rotate-45" : ""
          }`}
        />
      </button>

      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-modal="true"
          aria-label="Primary navigation"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-background px-6 pb-10 pt-28"
        >
          <nav className="flex flex-col gap-8" aria-label="Primary">
            {links.map((link, index) => (
              <Link
                key={link.href}
                ref={index === 0 ? firstLinkRef : undefined}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`text-display-md w-fit focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
                  pathname === link.href ? "text-gold" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/companies"
            onClick={() => setOpen(false)}
            className="w-fit text-body-sm font-medium text-gold underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            Explore our companies
          </Link>
        </div>
      )}
    </div>
  );
}
