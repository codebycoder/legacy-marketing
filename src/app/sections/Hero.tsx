"use client";

import { motion } from "framer-motion";
import CTAButton from "@/components/CTAButton";
import HonorMemoryYinYang from "@/components/HonorMemoryYinYang";
import { copy } from "@/lib/copy";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-28 bg-[var(--color-cornsilk)] dark:bg-[#1a1a1a]">
      <div className="absolute inset-0 -z-10 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-cornsilk)] via-[var(--color-earth-yellow)] to-[var(--color-tigers-eye)]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-5xl px-6 text-center"
      >
        <h1 className="text-5xl md:text-6xl font-serif font-semibold text-[var(--color-pakistan-green)] dark:text-[var(--color-cornsilk)]">
          {copy.hero.headline}
        </h1>
        <p className="mt-5 text-lg text-[var(--color-pakistan-green)]/80 dark:text-[var(--color-cornsilk)]/80 max-w-2xl mx-auto">
          {copy.hero.subtext}
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <CTAButton>{copy.hero.ctaPrimary}</CTAButton>
          <a
            href="#stories"
            className="px-5 py-3 rounded-xl border-2 border-[var(--color-legacy-muted)] text-[var(--color-pakistan-green)] dark:text-[var(--color-cornsilk)] hover:bg-[var(--color-legacy-muted)]/40 transition-colors inline-flex items-center justify-center"
          >
            {copy.hero.ctaSecondary}
          </a>
        </div>
        <div className="mt-16 flex justify-center">
          <HonorMemoryYinYang size={500} />
        </div>
      </motion.div>
    </section>
  );
}
