import { Cta } from "@/components/sections/cta";
import { MethodTimeline } from "@/components/sections/method-timeline";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Framework",
  description:
    "The four-stage organizational scaling framework Strata uses to diagnose and design company structure."
};

export default function MethodPage() {
  return (
    <>
      <section className="px-6 pb-16 pt-20 sm:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium text-evergreen-600 dark:text-evergreen-300">The framework</p>
          <h1 className="mt-3 text-balance font-display text-4xl text-ink sm:text-5xl">
            Every organization scales through the same four stages
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-ink-soft">
            Team size is a proxy, not the cause. What actually changes at each stage is how coordination,
            hiring, and decisions need to work. Explore each one below.
          </p>
        </div>
      </section>

      <section className="px-6 pb-28">
        <div className="mx-auto max-w-6xl">
          <MethodTimeline />
        </div>
      </section>

      <Cta />
    </>
  );
}
