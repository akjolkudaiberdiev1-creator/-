import { ContactForm } from "@/components/contact-form";
import type { Metadata } from "next";
import { Clock, Mail, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a scaling diagnostic or get in touch with the Strata advisory team."
};

const details = [
  { icon: Mail, label: "Email", value: "advisory@strata.example.com" },
  { icon: Clock, label: "Response time", value: "Within one business day" },
  { icon: MapPin, label: "Based in", value: "Remote-first, global clients" }
];

export default function ContactPage() {
  return (
    <section className="px-6 py-20 sm:py-28">
      <div className="mx-auto grid max-w-5xl gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-medium text-evergreen-600 dark:text-evergreen-300">Get in touch</p>
          <h1 className="mt-3 text-balance font-display text-4xl text-ink sm:text-5xl">
            Tell us where growth is straining your structure
          </h1>
          <p className="mt-5 max-w-md text-ink-soft">
            A short call is usually enough to tell whether you need a full diagnostic or a lighter-touch
            conversation. There's no obligation either way.
          </p>

          <div className="mt-10 space-y-5">
            {details.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-evergreen-50 text-evergreen-600 dark:bg-evergreen-900/50 dark:text-evergreen-300">
                  <Icon size={17} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-ink-faint">{label}</p>
                  <p className="text-sm text-ink">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
