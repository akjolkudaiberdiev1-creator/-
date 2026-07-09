"use client";

import { Card } from "@/components/ui/card";
import { testimonials } from "@/lib/data";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section id="testimonials" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-evergreen-600 dark:text-evergreen-300">Client stories</p>
          <h2 className="mt-3 text-balance font-display text-3xl text-ink sm:text-4xl">
            Leaders who found their next structure
          </h2>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Card className="flex h-full flex-col p-7">
                <Quote size={22} className="text-evergreen-500" aria-hidden="true" />
                <p className="mt-5 flex-1 text-[15px] leading-relaxed text-ink">{t.quote}</p>
                <div className="mt-6 border-t border-line pt-4">
                  <p className="text-sm font-medium text-ink">{t.name}</p>
                  <p className="text-xs text-ink-soft">{t.role}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
