import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { ThemeToggle } from "@/components/theme-toggle";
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
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

// Runs before the page paints, so a saved dark theme never flashes white. With nothing saved it follows the system.
const theme = `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

const nav = [
  { href: "/", label: "Homepage" },
  { href: "/#about", label: "About" },
  { href: "/#interests", label: "Interests" },
  { href: "/#papers", label: "Papers" },
  { href: "/#projects", label: "Projects" },
  { href: "/#tools", label: "Tools" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${text.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: theme }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="top">
          <div className="top-in">
            <nav aria-label="Sections">
              <ul>
                {nav.map((item, i) => (
                  <li key={item.href}>
                    <a href={item.href} className={i === 0 ? "home" : undefined}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <ThemeToggle />
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
