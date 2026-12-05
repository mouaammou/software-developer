import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { site } from "@/components/site.data";
import { themeScript } from "@/lib/theme-script";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";

const satoshi = localFont({
  src: [
    { path: "./fonts/satoshi/Satoshi-Light.woff2", weight: "300" },
    { path: "./fonts/satoshi/Satoshi-Regular.woff2", weight: "400" },
    { path: "./fonts/satoshi/Satoshi-Medium.woff2", weight: "500" },
    { path: "./fonts/satoshi/Satoshi-Bold.woff2", weight: "700" },
    { path: "./fonts/satoshi/Satoshi-Black.woff2", weight: "900" },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

/** Headings. Self-hosted from Fontshare (ITF Free Font License). */
const clash = localFont({
  src: [
    { path: "./fonts/clash-display/ClashDisplay-Medium.woff2", weight: "500" },
    { path: "./fonts/clash-display/ClashDisplay-Semibold.woff2", weight: "600" },
    { path: "./fonts/clash-display/ClashDisplay-Bold.woff2", weight: "700" },
  ],
  variable: "--font-clash",
  display: "swap",
});

const title = `${site.name} — ${site.role}`;
const description = `${site.pitch} Open to ${site.lookingFor}.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s — ${site.name}` },
  description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    site.name,
    "full-stack developer",
    "AI engineer",
    "freelance",
    "AI agents",
    "MCP",
    "Next.js",
    "Node.js",
    "42 Paris",
    "Paris",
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
  // dark is the default theme; lib/theme.ts updates this if a visitor
  // switches to light
  themeColor: "#0b0a09",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // the theme script sets class="dark" before hydration, which React would
    // otherwise report as a mismatch on this one element
    <html
      lang="en"
      className={`dark h-full antialiased ${satoshi.variable} ${clash.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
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
