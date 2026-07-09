"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { pricingPlans } from "@/lib/data";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export function Pricing() {
  return (
    <section id="pricing" className="px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-sm font-medium text-evergreen-600 dark:text-evergreen-300">Pricing</p>
          <h2 className="mt-3 text-balance font-display text-3xl text-ink sm:text-4xl">
            An engagement shaped to your stage
          </h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Card
                className={`flex h-full flex-col p-8 ${
                  plan.highlighted ? "border-2 border-evergreen-500 shadow-glow" : ""
                }`}
              >
                {plan.highlighted && (
                  <span className="mb-4 inline-flex w-fit items-center rounded-full bg-evergreen-50 px-3 py-1 text-xs font-medium text-evergreen-600 dark:bg-evergreen-900/50 dark:text-evergreen-300">
                    Most common
                  </span>
                )}
                <h3 className="font-display text-xl text-ink">{plan.name}</h3>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="font-display text-3xl text-ink">{plan.price}</span>
                  <span className="text-sm text-ink-soft">/ {plan.cadence}</span>
                </div>
                <p className="mt-3 text-sm text-ink-soft">{plan.description}</p>

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-ink">
                      <Check size={16} className="mt-0.5 shrink-0 text-evergreen-500" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Button
                  href="/contact"
                  variant={plan.highlighted ? "primary" : "secondary"}
                  className="mt-8 w-full"
                >
                  Get started
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
