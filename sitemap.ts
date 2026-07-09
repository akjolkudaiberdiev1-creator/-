import { Cta } from "@/components/sections/cta";
import { Faq } from "@/components/sections/faq";
import { Features } from "@/components/sections/features";
import { Hero } from "@/components/sections/hero";
import { MethodTimeline } from "@/components/sections/method-timeline";
import { Pricing } from "@/components/sections/pricing";
import { Stats } from "@/components/sections/stats";
import { Testimonials } from "@/components/sections/testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Features />

      <section id="method" className="px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-evergreen-600 dark:text-evergreen-300">The framework</p>
            <h2 className="mt-3 text-balance font-display text-3xl text-ink sm:text-4xl">
              Four stages, one continuous structure
            </h2>
            <p className="mt-4 text-ink-soft">
              Every organization moves through the same four inflection points. Select a stage to see what
              typically breaks, and what to build before it does.
            </p>
          </div>
          <div className="mt-14">
            <MethodTimeline compact />
          </div>
        </div>
      </section>

      <Testimonials />
      <Pricing />
      <Faq />
      <Cta />
    </>
  );
}
