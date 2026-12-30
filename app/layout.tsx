import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import { SmoothScroll } from "@/components/scroll";
import { Dock } from "@/components/dock";
import { site } from "@/lib/content";
import "./globals.css";

const text = Instrument_Sans({ subsets: ["latin"], variable: "--font-text", display: "swap" });

const title = `${site.name} · ${site.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${site.name}` },
  description: site.description,
  icons: { icon: "/favicon.png", apple: "/img/apple-touch-icon.png" },
  openGraph: { type: "profile", url: "/", title, description: site.description },
  twitter: { card: "summary", creator: "@IsaiahSrc" },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#000000",
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={text.variable}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
        <Dock />
        <SmoothScroll />
      </body>
    </html>
  );
}
