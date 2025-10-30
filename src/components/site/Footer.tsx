import Link from "next/link";
import { copy } from "@/lib/copy";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-legacy-muted)] bg-[var(--color-legacy-bg)] dark:bg-[#1a1a1a]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-serif font-bold text-[var(--color-pakistan-green)] dark:text-[var(--color-cornsilk)] mb-2">
              {copy.site.name}
            </h3>
            <p className="text-sm text-[var(--color-pakistan-green)]/70 dark:text-[var(--color-cornsilk)]/70">
              {copy.footer.tagline}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[var(--color-pakistan-green)] dark:text-[var(--color-cornsilk)] mb-4">
              Product
            </h4>
            <ul className="space-y-2">
              {copy.footer.links.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--color-pakistan-green)]/70 hover:text-[var(--color-pakistan-green)] dark:text-[var(--color-cornsilk)]/70 dark:hover:text-[var(--color-cornsilk)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[var(--color-pakistan-green)] dark:text-[var(--color-cornsilk)] mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              {copy.footer.links.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--color-pakistan-green)]/70 hover:text-[var(--color-pakistan-green)] dark:text-[var(--color-cornsilk)]/70 dark:hover:text-[var(--color-cornsilk)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[var(--color-legacy-muted)]">
          <p className="text-xs text-[var(--color-pakistan-green)]/60 dark:text-[var(--color-cornsilk)]/60">
            {copy.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}

