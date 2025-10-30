"use client";

import { motion } from "framer-motion";
import { Sparkles, QrCode, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";
import { copy } from "@/lib/copy";

const icons = {
  sparkles: Sparkles,
  "qr-code": QrCode,
  shield: Shield,
};

export default function Features() {
  return (
    <section id="features" className="py-20 bg-white dark:bg-[#1a1a1a]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-semibold text-[var(--color-pakistan-green)] dark:text-[var(--color-cornsilk)] mb-4">
            {copy.features.title}
          </h2>
          <p className="text-lg text-[var(--color-pakistan-green)]/70 dark:text-[var(--color-cornsilk)]/70">
            {copy.features.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {copy.features.items.map((feature, index) => {
            const Icon = icons[feature.icon as keyof typeof icons];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-8 h-full border-[var(--color-legacy-muted)] hover:shadow-lg transition-shadow bg-[var(--color-legacy-bg)] dark:bg-[#1a1a1a]">
                  <div className="mb-4">
                    <Icon className="w-12 h-12 text-[var(--color-tigers-eye)] dark:text-[var(--color-earth-yellow)]" />
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-[var(--color-pakistan-green)] dark:text-[var(--color-cornsilk)] mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-[var(--color-pakistan-green)]/70 dark:text-[var(--color-cornsilk)]/70">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

