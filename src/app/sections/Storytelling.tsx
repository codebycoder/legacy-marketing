"use client";

import { motion } from "framer-motion";
import CTAButton from "@/components/CTAButton";
import { copy } from "@/lib/copy";
import { Card } from "@/components/ui/card";

export default function Storytelling() {
  return (
    <section id="stories" className="py-20 bg-[var(--color-legacy-bg)] dark:bg-[#1a1a1a]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="aspect-video bg-gradient-to-br from-[var(--color-cornsilk)] via-[var(--color-earth-yellow)] to-[var(--color-tigers-eye)] border-[var(--color-legacy-muted)] flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <svg
                    className="w-12 h-12 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <p className="text-white/80 text-sm">Video Preview</p>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-semibold text-[var(--color-pakistan-green)] dark:text-[var(--color-cornsilk)]">
              {copy.storytelling.title}
            </h2>
            <p className="text-lg text-[var(--color-pakistan-green)]/80 dark:text-[var(--color-cornsilk)]/80">
              {copy.storytelling.subtitle}
            </p>
            <p className="text-[var(--color-pakistan-green)]/70 dark:text-[var(--color-cornsilk)]/70">
              {copy.storytelling.description}
            </p>
            <div className="pt-4">
              <CTAButton>{copy.storytelling.cta}</CTAButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

