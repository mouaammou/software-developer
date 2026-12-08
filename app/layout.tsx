import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { site } from "@/components/site.data";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";

/** Body and headings. Variable weight; SIL Open Font License. */
const figtree = localFont({
  src: [
    { path: "./fonts/figtree/Figtree-Variable.woff2", weight: "300 900", style: "normal" },
    { path: "./fonts/figtree/Figtree-Variable-Italic.woff2", weight: "300 900", style: "italic" },
  ],
  variable: "--font-figtree",
  display: "swap",
});

/** The handwritten accent. SIL Open Font License. */
const caveat = localFont({
  src: [{ path: "./fonts/caveat/Caveat-SemiBold.woff2", weight: "600" }],
  variable: "--font-caveat",
  display: "swap",
});

const title = `${site.name}: ${site.tagline}`;
const description = site.pitch;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s — ${site.name}` },
  description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    site.name,
    "fix Lovable app",
    "Bolt app production",
    "Supabase RLS audit",
    "Supabase auth login loop",
    "Stripe webhook Supabase",
    "Next.js Supabase developer",
    "AI-built app security audit",
    "freelance Supabase developer",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title,
    description,
    url: "/",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  // the hero is navy, so the browser bar matches it
  themeColor: "#0b1020",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${figtree.variable} ${caveat.variable}`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden bg-bg text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-on-ink"
        >
          Skip to content
        </a>
        <Nav />
        <div id="main" className="flex flex-1 flex-col">
          {children}
        </div>
        <Footer />
        <CommandPalette />
        <Analytics />
      </body>
    </html>
  );
}
