import Link from "next/link";

const columns = [
  {
    title: "Company",
    links: [
      { href: "/method", label: "Framework" },
      { href: "/#pricing", label: "Pricing" },
      { href: "/contact", label: "Contact" }
    ]
  },
  {
    title: "Resources",
    links: [
      { href: "/#faq", label: "FAQ" },
      { href: "/#testimonials", label: "Client stories" }
    ]
  }
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2">
            <p className="font-display text-lg text-ink">Strata</p>
            <p className="mt-3 max-w-xs text-sm text-ink-soft">
              Structural advisory for organizations navigating growth from ten people to a thousand.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-medium text-ink">{col.title}</p>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-ink-soft transition-colors hover:text-ink">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-8 text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Strata Advisory. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/" className="hover:text-ink-soft">
              Privacy
            </Link>
            <Link href="/" className="hover:text-ink-soft">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
