import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500"],
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://strata.example.com"),
  title: {
    default: "Strata — Structural advisory for growing organizations",
    template: "%s | Strata"
  },
  description:
    "Strata helps organizations design the structure, decision rights, and hiring sequence needed for their next stage of growth, from 10 people to 1,000.",
  keywords: [
    "organizational scaling",
    "org design consulting",
    "scaling a company",
    "management consulting",
    "org structure advisory"
  ],
  openGraph: {
    title: "Strata — Structural advisory for growing organizations",
    description:
      "Design the structure, decision rights, and hiring sequence your organization needs for its next stage of growth.",
    type: "website",
    url: "https://strata.example.com"
  },
  twitter: {
    card: "summary_large_image",
    title: "Strata — Structural advisory for growing organizations",
    description: "Structure, decision rights, and hiring sequence for your next stage of growth."
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-evergreen-600 focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
