"use client";

import { AnimatedCounter } from "@/components/ui/animated-counter";
import { stats } from "@/lib/data";
import { motion } from "framer-motion";

export function Stats() {
  return (
    <section className="border-y border-line px-6 py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 md:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <p className="font-display text-4xl text-ink sm:text-5xl">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-2 text-sm text-ink-soft">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
