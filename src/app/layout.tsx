import { Footer } from "@/components/layout/Footer";
import { Scroll } from "@/components/animations/Scroll";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/layout/Header";
import { profile } from "@/data/portfolio";
import { site } from "@/lib/site";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./sections.css";
import "./projects.css";

const GeistSans = localFont({
  src: "./fonts/sans.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});
const GeistMono = localFont({
  src: "./fonts/mono.woff2",
  variable: "--font-geist-mono",
  weight: "400",
  adjustFontFallback: false,
  display: "swap",
});

const title = profile.name + " — " + profile.title;
const description =
  profile.title +
  " in " +
  profile.location +
  ". Explore " +
  profile.name +
  "’s AI, voice and web applications, education and contact information.";
export const metadata: Metadata = {
  metadataBase: site,
  title: { default: title, template: "%s — " + profile.name },
  description,
  openGraph: {
    type: "website",
    title,
    description,
    siteName: profile.name,
    images: [{ url: "/social.webp", width: 1200, height: 630, alt: title }],
  },
};
const initialTheme =
  'try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch{}';
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={GeistSans.variable + " " + GeistMono.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initialTheme }} />
      </head>
      <body id="top">
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Scroll />
      </body>
    </html>
  );
}
