"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { copy } from "@/lib/copy";

export default function Testimonials() {
  return (
    <section className="py-20 bg-white dark:bg-[#1a1a1a]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-semibold text-[var(--color-pakistan-green)] dark:text-[var(--color-cornsilk)] mb-4">
            {copy.testimonials.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {copy.testimonials.items.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="p-6 h-full border-2 border-[var(--color-earth-yellow)]/20 hover:border-[var(--color-earth-yellow)]/40 transition-colors bg-[var(--color-legacy-bg)] dark:bg-[#1a1a1a] shadow-soft-card">
                <div className="mb-4">
                  <svg
                    className="w-8 h-8 text-[var(--color-earth-yellow)]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.984zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.432.917-3.996 3.638-3.996 5.849h4v10h-10z" />
                  </svg>
                </div>
                <p className="text-[var(--color-pakistan-green)]/80 dark:text-[var(--color-cornsilk)]/80 mb-4 italic">
                  "{testimonial.quote}"
                </p>
                <div>
                  <p className="font-semibold text-[var(--color-pakistan-green)] dark:text-[var(--color-cornsilk)]">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-[var(--color-pakistan-green)]/60 dark:text-[var(--color-cornsilk)]/60">
                    {testimonial.role}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

