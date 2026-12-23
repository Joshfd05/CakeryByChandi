"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { business, defaultInquiry, navigation, whatsappHref } from "@/data/business";
import { seasonal } from "@/data/seasonal";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { whatsappButtonCompactClass } from "@/components/ui/button-styles";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const solid = scrolled || open;
  const links = navigation.filter(
    (item) => !("seasonal" in item && item.seasonal) || seasonal.isActive,
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-[height,background-color,color,border-color] duration-300 ${
          solid
            ? "h-[60px] border-accent/40 bg-linen/94 text-deep backdrop-blur-md"
            : "h-[66px] border-transparent bg-transparent text-white"
        }`}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-6">
          <a href="#home" className="flex items-center gap-2.5">
            <BrandLogo variant="mark" className="h-10 w-auto" priority />
            <span className="font-serif text-lg tracking-tight">
              Cakery <span className="italic">by {business.shortName}</span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-serif text-[15px] transition-opacity hover:opacity-70"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={whatsappHref(defaultInquiry)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${whatsappButtonCompactClass} max-sm:hidden`}
            >
              WhatsApp
            </a>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <nav
          id="mobile-nav"
          className="fixed inset-x-0 bottom-0 top-[60px] z-40 overflow-y-auto bg-linen px-6 py-8 text-deep lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-5">
            {links.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-serif text-3xl"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={whatsappHref(defaultInquiry)}
            target="_blank"
            rel="noopener noreferrer"
            className={`${whatsappButtonCompactClass} mt-8`}
            onClick={() => setOpen(false)}
          >
            WhatsApp {business.phoneDisplay}
          </a>
        </nav>
      ) : null}
    </>
  );
}
