import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
<<<<<<< Updated upstream
import { SmoothScroll, ScrollAnimations } from "@/components/shared/scroll-animations";
import { PageTransition } from "@/components/shared/page-transition";
=======
import { SmoothScroll } from "@/components/shared/scroll-animations";
>>>>>>> Stashed changes
import { siteConfig } from "@/data/site";

const mona = Mona_Sans({
  variable: "--font-mona",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

<<<<<<< Updated upstream
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});
=======
/* Runs before first paint, so a saved or system dark theme never flashes light. */
const themeScript = `(function(){var t;try{t=localStorage.getItem("tv-theme")}catch(e){}var d=t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;r.classList.add(d?"dark":"light");r.style.colorScheme=d?"dark":"light"})()`;
>>>>>>> Stashed changes

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "TechVenura | Software Engineering, Design & AI",
    template: "%s | TechVenura",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "software agency",
    "web development",
    "mobile apps",
    "UI/UX design",
    "AI automation",
    "cloud and DevOps",
    "TechVenura",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "TechVenura | Flowing ideas into powerful software",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "TechVenura | Flowing ideas into powerful software",
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
<<<<<<< Updated upstream
    { media: "(prefers-color-scheme: light)", color: "#F4FAFF" },
    { media: "(prefers-color-scheme: dark)", color: "#041826" },
=======
    { media: "(prefers-color-scheme: light)", color: "#F5F8FA" },
    { media: "(prefers-color-scheme: dark)", color: "#050C18" },
>>>>>>> Stashed changes
  ],
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  ...(siteConfig.address.trim() ? { address: siteConfig.address } : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
<<<<<<< Updated upstream
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <ThemeProvider>
          <SmoothScroll />
          <ScrollAnimations />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-ocean focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to content
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <FloatingWhatsApp />
=======
    <html
      lang="en"
      className={mona.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-screen flex-col antialiased selection:bg-accent/20 selection:text-foreground">
        <svg aria-hidden="true" className="pointer-events-none absolute size-0 overflow-hidden">
          <defs>
            <filter id="tv-sharpen">
              <feConvolveMatrix
                order="3"
                kernelMatrix="0 -0.3 0 -0.3 2.2 -0.3 0 -0.3 0"
                preserveAlpha="true"
              />
            </filter>
          </defs>
        </svg>
        <ThemeProvider>
          <MotionProvider>
            <SmoothScroll />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
            >
              Skip to content
            </a>
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <FloatingWhatsApp />
          </MotionProvider>
>>>>>>> Stashed changes
        </ThemeProvider>
      </body>
    </html>
  );
}
