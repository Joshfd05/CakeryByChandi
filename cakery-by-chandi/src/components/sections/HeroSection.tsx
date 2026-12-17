"use client";

import { motion, useReducedMotion } from "framer-motion";
import { business, whatsappHref } from "@/data/business";
import { seasonal } from "@/data/seasonal";
import {
  outlineOnDarkClass,
  whatsappButtonClass,
} from "@/components/ui/button-styles";

export function HeroSection() {
  const reduce = useReducedMotion();
  const nextHref = seasonal.isActive ? "#christmas" : "#creations";

  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(171,146,191,0.38),transparent_52%),linear-gradient(180deg,#4a3f58_0%,#2d2638_52%,#241e2e_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(45,38,56,0.28),rgba(36,28,24,0.62))]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_115%,rgba(253,241,226,0.16),transparent_42%)]"
      />

      <motion.div
        className="relative z-10 mx-auto max-w-3xl px-6 py-24 text-center text-white"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <p className="text-[11px] font-medium tracking-[0.32em] text-white/80 uppercase">
          Wennappuwa · Sri Lanka
        </p>
        <h1 className="mt-6 font-serif text-[clamp(2.75rem,6vw,5.25rem)] leading-[1.05] font-normal tracking-tight">
          Custom cakes
          <span className="mt-1 block text-accent italic">& wedding structures</span>
        </h1>
        <p className="mt-6 font-serif text-xl text-white/90 italic sm:text-2xl">
          By {business.founder}
        </p>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed font-light text-white/80 sm:text-base">
          Handmade cakes, sugar florals, and shorteats from Wennappuwa, arranged
          directly on WhatsApp.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={whatsappHref("Hello Chandi, I would like to inquire about a cake.")}
            target="_blank"
            rel="noopener noreferrer"
            className={whatsappButtonClass}
          >
            WhatsApp
          </a>
          <a href={nextHref} className={outlineOnDarkClass}>
            {seasonal.isActive ? "Christmas Collection" : "View creations"}
          </a>
        </div>
      </motion.div>
    </section>
  );
}
