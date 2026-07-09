"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
};

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-28 pt-24 sm:pt-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[560px] w-[860px] -translate-x-1/2 rounded-full bg-gradient-to-br from-evergreen-500/25 via-teal-400/15 to-transparent blur-3xl"
      />
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto flex max-w-3xl flex-col items-center text-center"
      >
        <motion.span
          variants={item}
          className="glass rounded-full border border-line px-4 py-1.5 text-xs font-medium text-evergreen-600 dark:text-evergreen-300"
        >
          Structural advisory for growing organizations
        </motion.span>

        <motion.h1
          variants={item}
          className="mt-8 text-balance font-display text-5xl font-normal leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl"
        >
          Build the org that
          <br />
          your next stage needs
        </motion.h1>

        <motion.p variants={item} className="mt-6 max-w-xl text-balance text-lg text-ink-soft">
          Most companies scale their headcount faster than their structure. Strata designs the decision
          rights, hiring sequence, and systems that keep pace before the cracks show.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button href="/contact" size="lg">
            Book a diagnostic
            <ArrowRight size={16} />
          </Button>
          <Button href="/method" variant="secondary" size="lg">
            See the framework
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
