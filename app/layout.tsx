import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/components/site.data";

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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} — ${site.role}`,
  description:
    "Portfolio of Mouad Ouaammou, a final-year Software Engineering student at 1337 Coding School (42 Network) specializing in full-stack web development.",
  openGraph: {
    type: "website",
    title: `${site.name} — ${site.role}`,
    description:
      "Full-stack web platforms built end to end — from client requirements to production.",
    url: site.url,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`h-full antialiased ${satoshi.variable}`}>
      <body className="min-h-full flex flex-col overflow-x-hidden bg-bg text-ink">
        {children}
      </body>
    </html>
  );
}
