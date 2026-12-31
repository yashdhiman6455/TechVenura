"use client";

import * as React from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { socialIcons } from "@/components/brand/social-icons";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const WhatsAppIcon = socialIcons.WhatsApp;

export function FloatingWhatsApp() {
  const href = siteConfig.whatsappHref;
  const reduceMotion = useReducedMotion();
  const [hiddenDuringHero, setHiddenDuringHero] = React.useState(true);

  React.useEffect(() => {
    const syncScroll = () => {
      const threshold = window.innerWidth < 1024 ? 260 : 180;
      setHiddenDuringHero(window.scrollY < threshold);
    };

    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    window.addEventListener("resize", syncScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", syncScroll);
      window.removeEventListener("resize", syncScroll);
    };
  }, []);

  const showFloating = reduceMotion || !hiddenDuringHero;

  return (
    <div
      className={cn(
        "pointer-events-none fixed right-4 bottom-4 z-40 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] sm:right-6 sm:bottom-6 xl:right-8 xl:bottom-8",
        showFloating ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
      )}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={showFloating ? 0 : -1}
        aria-hidden={!showFloating}
        aria-label="Chat with TechVenura on WhatsApp"
        className={cn(
          "flex size-11 items-center justify-center rounded-full border border-[#1DA851] bg-[#25D366] text-white shadow-[0_14px_32px_-12px_rgba(37,211,102,0.55)] transition-[transform,border-color,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[#1EBE5D] focus-visible:outline-none",
          showFloating ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <WhatsAppIcon className="size-5" />
      </a>
    </div>
  );
}
