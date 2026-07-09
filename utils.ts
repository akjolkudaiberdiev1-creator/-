"use client";

import { Card } from "@/components/ui/card";
import { stages } from "@/lib/data";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export function MethodTimeline({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState(0);
  const stage = stages[active];

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stages.map((s, i) => (
          <button
            key={s.num}
            type="button"
            onClick={() => setActive(i)}
            className={`rounded-xl2 border px-4 py-4 text-left transition-all duration-300 ${
              i === active
                ? "border-evergreen-500 bg-evergreen-50 dark:bg-evergreen-900/40"
                : "border-line hover:border-evergreen-300"
            }`}
            aria-pressed={i === active}
          >
            <span
              className={`font-display text-2xl ${
                i === active ? "text-evergreen-600 dark:text-evergreen-300" : "text-ink-faint"
              }`}
            >
              {s.num}
            </span>
            <span className="mt-1 block text-xs font-medium text-ink-soft">{s.range}</span>
          </button>
        ))}
      </div>

      <div className="relative mt-3 h-1 overflow-hidden rounded-full bg-line">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-evergreen-500 to-teal-400"
          animate={{ width: `${((active + 1) / stages.length) * 100}%` }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={stage.num}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8"
        >
          <h3 className="font-display text-2xl text-ink">{stage.title}</h3>
          <p className="mt-2 max-w-xl text-ink-soft">{stage.focus}</p>

          <div className={`mt-8 grid gap-3 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
            {stage.items.map((it) => (
              <Card key={it.category} className="p-5">
                <p className="text-xs font-medium uppercase tracking-wide text-evergreen-600 dark:text-evergreen-300">
                  {it.category}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink">{it.detail}</p>
              </Card>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
