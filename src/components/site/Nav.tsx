"use client";

import Link from "next/link";
import { copy } from "@/lib/copy";
import CTAButton from "@/components/CTAButton";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[var(--color-legacy-muted)] bg-[var(--color-legacy-bg)]/80 backdrop-blur-sm dark:bg-[#1a1a1a]/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-serif font-bold text-[var(--color-pakistan-green)] dark:text-[var(--color-cornsilk)]"
          >
            {copy.nav.logo}
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {copy.nav.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[var(--color-pakistan-green)]/80 hover:text-[var(--color-pakistan-green)] dark:text-[var(--color-cornsilk)]/80 dark:hover:text-[var(--color-cornsilk)] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <CTAButton size="sm" className="hidden sm:inline-flex">
              {copy.nav.cta}
            </CTAButton>
          </div>
        </div>
      </div>
    </nav>
  );
}

