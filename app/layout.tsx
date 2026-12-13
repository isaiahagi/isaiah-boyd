import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { Background } from "@/components/background";
import { SmoothScroll } from "@/components/scroll";
import { site } from "@/lib/content";
import "./globals.css";

const text = Geist({ subsets: ["latin"], variable: "--font-text", display: "swap" });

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
  themeColor: "#061225",
  viewportFit: "cover",
};

const nav = [
  { href: "/", label: "Homepage" },
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#publications", label: "Publications" },
  { href: "/#games", label: "Games" },
  { href: "/#languages", label: "Languages" },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={text.variable}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Background />
        <header className="top">
          <nav aria-label="Sections">
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </header>
        {children}
        <SmoothScroll />
      </body>
    </html>
  );
}
