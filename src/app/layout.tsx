import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { MotionProvider } from "@/components/shared/motion-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";
import { SmoothScroll } from "@/components/shared/scroll-animations";
import { IntroLoader, introScript } from "@/components/reveals/intro-loader";
import { PageLoader } from "@/components/reveals/page-loader";
import { siteConfig } from "@/data/site";

const mona = Mona_Sans({
  variable: "--font-mona",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

/* Runs before first paint, so a saved or system dark theme never flashes light. */
const themeScript = `(function(){var t;try{t=localStorage.getItem("tv-theme")}catch(e){}var d=t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;r.classList.add(d?"dark":"light");r.style.colorScheme=d?"dark":"light"})()`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Web, Mobile App & AI Development Company | TechVenura",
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
    title: "TechVenura | Software your business can rely on.",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "TechVenura | Software your business can rely on.",
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F8FA" },
    { media: "(prefers-color-scheme: dark)", color: "#050C18" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={mona.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript + ";" + introScript }} />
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
        <IntroLoader />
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
            <PageLoader />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
