"use client";

import { motion } from "framer-motion";
import CTAButton from "@/components/CTAButton";
import HonorMemoryYinYang from "@/components/HonorMemoryYinYang";
import { copy } from "@/lib/copy";

export default function YinYang() {
  return (
    <section className="py-20 ">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-semibold text-[var(--color-pakistan-green)] dark:text-[var(--color-cornsilk)] mb-4">
            {copy.yinYang.title}
          </h2>
          <p className="text-lg text-[var(--color-pakistan-green)]/70 dark:text-[var(--color-cornsilk)]/70">
            {copy.yinYang.subtitle}
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16">
          {/* In Honor Of */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 max-w-md text-center space-y-4"
          >
            <div className="mb-6 flex justify-center">
              <HonorMemoryYinYang
                size={280}
                colorA="#dda15e"
                colorB="#606c38"
                textA="#283618"
                textB="#fefae0"
                honorText="IN HONOR"
                memoryText=""
              />
            </div>
            <h3 className="text-2xl font-serif font-semibold text-[var(--color-tigers-eye)] dark:text-[var(--color-earth-yellow)]">
              {copy.yinYang.honor.title}
            </h3>
            <p className="text-[var(--color-pakistan-green)]/80 dark:text-[var(--color-cornsilk)]/80">
              {copy.yinYang.honor.description}
            </p>
            <p className="text-sm text-[var(--color-pakistan-green)]/60 dark:text-[var(--color-cornsilk)]/60 italic">
              {copy.yinYang.honor.tone}
            </p>
            <div className="pt-4">
              <CTAButton href={copy.yinYang.honor.link}>
                {copy.yinYang.honor.cta}
              </CTAButton>
            </div>
          </motion.div>

          {/* Center Divider */}
          <div className="hidden lg:block w-px h-64 bg-[var(--color-legacy-muted)]" />

          {/* In Memory Of */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex-1 max-w-md text-center space-y-4"
          >
            <div className="mb-6 flex justify-center">
              <HonorMemoryYinYang
                size={280}
                colorA="#606c38"
                colorB="#dda15e"
                textA="#fefae0"
                textB="#283618"
                honorText=""
                memoryText="IN MEMORY"
              />
            </div>
            <h3 className="text-2xl font-serif font-semibold text-[var(--color-dark-moss-green)] dark:text-[var(--color-dark-moss-green)]">
              {copy.yinYang.memory.title}
            </h3>
            <p className="text-[var(--color-pakistan-green)]/80 dark:text-[var(--color-cornsilk)]/80">
              {copy.yinYang.memory.description}
            </p>
            <p className="text-sm text-[var(--color-pakistan-green)]/60 dark:text-[var(--color-cornsilk)]/60 italic">
              {copy.yinYang.memory.tone}
            </p>
            <div className="pt-4">
              <CTAButton href={copy.yinYang.memory.link} variant="secondary">
                {copy.yinYang.memory.cta}
              </CTAButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
