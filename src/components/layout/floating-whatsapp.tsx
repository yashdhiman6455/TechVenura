"use client";

<<<<<<< Updated upstream
import Link from "next/link";
import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";
=======
import * as React from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { socialIcons } from "@/components/brand/social-icons";
>>>>>>> Stashed changes
import { siteConfig } from "@/data/site";

export function FloatingWhatsApp() {
  const href = siteConfig.whatsappHref;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6, duration: 0.3 }}
      className="fixed right-5 bottom-5 z-40 sm:right-7 sm:bottom-7"
    >
      <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.96 }}>
        <Link
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with TechVenura on WhatsApp"
          className="tv-ripple flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(6,40,61,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
        >
          <MessageCircle className="size-7" aria-hidden="true" />
        </Link>
      </motion.div>
    </motion.div>
  );
}
