"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { business, defaultInquiry, whatsappHref } from "@/data/business";
import { seasonal } from "@/data/seasonal";
import { BrandLogo } from "@/components/ui/BrandLogo";
import {
  outlineOnDarkClass,
  whatsappButtonClass,
} from "@/components/ui/button-styles";

export function HeroSection() {
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const nextHref = seasonal.isActive ? "#christmas" : "#creations";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (reduce) {
      video.pause();
      return;
    }

    const play = () => {
      void video.play().catch(() => undefined);
    };

    play();
    video.addEventListener("canplay", play);
    return () => video.removeEventListener("canplay", play);
  }, [reduce]);

  return (
    <section
      id="home"
      className="relative flex min-h-dvh items-center justify-center overflow-hidden"
    >
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover object-[50%_45%] sm:object-[50%_58%] md:object-[50%_66%] lg:object-[50%_74%]"
        autoPlay={!reduce}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/hero/hero-poster.jpg"
        aria-hidden
      >
        <source src="/hero/hero.mp4" type="video/mp4" />
      </video>
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(28,22,34,0.62)_0%,rgba(36,28,40,0.42)_42%,rgba(24,18,28,0.78)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(45,38,56,0.18),rgba(24,18,28,0.55)_78%)]"
      />

      <motion.div
        className="relative z-10 mx-auto max-w-3xl px-6 py-16 text-center text-white"
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <BrandLogo
          className="mx-auto mb-5 h-auto w-[148px] sm:w-[176px]"
          priority
        />
        <p className="text-[11px] font-medium tracking-[0.32em] text-white/80 uppercase">
          Wennappuwa · Sri Lanka
        </p>
        <h1 className="mt-4 font-serif text-[clamp(1.85rem,6.5vw,4.75rem)] leading-[1.05] font-normal tracking-tight">
          Custom cakes
          <span className="mt-1 block text-accent italic">& wedding structures</span>
        </h1>
        <p className="mt-5 font-serif text-xl text-white/90 italic sm:text-2xl">
          By {business.founder}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={whatsappHref(defaultInquiry)}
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
