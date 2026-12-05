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

const title = `${site.name} — Full-Stack Software Engineer`;
const description = `${site.pitch} ${site.status}, looking for ${site.lookingFor}.`;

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
    "software engineer",
    "Next.js",
    "Supabase",
    "1337 Coding School",
    "42 Network",
    "Morocco",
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7f5" },
    { media: "(prefers-color-scheme: dark)", color: "#121211" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // the theme script sets class="dark" before hydration, which React would
    // otherwise report as a mismatch on this one element
    <html
      lang="en"
      className={`h-full antialiased ${satoshi.variable}`}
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
