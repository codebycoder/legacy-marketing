"use client";

import { motion } from "framer-motion";
import CTAButton from "@/components/CTAButton";
import { copy } from "@/lib/copy";

export default function FinalCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-[var(--color-cornsilk)] via-[var(--color-earth-yellow)] to-[var(--color-tigers-eye)] dark:from-[#1a1a1a] dark:via-[#2a2a2a] dark:to-[#1a1a1a]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto space-y-6"
        >
          <h2 className="text-4xl md:text-6xl font-serif font-semibold text-[var(--color-pakistan-green)] dark:text-[var(--color-cornsilk)]">
            {copy.finalCta.title}
          </h2>
          <p className="text-xl text-[var(--color-pakistan-green)]/80 dark:text-[var(--color-cornsilk)]/80">
            {copy.finalCta.subtext}
          </p>
          <div className="pt-6">
            <CTAButton size="lg" className="text-lg px-8 py-6">
              {copy.finalCta.cta}
            </CTAButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

