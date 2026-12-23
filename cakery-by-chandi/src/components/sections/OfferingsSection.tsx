"use client";

import { useState } from "react";
import Image from "next/image";
import { offeringTabs, type OfferingTab } from "@/data/offerings";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function OfferingsSection() {
  const [activeId, setActiveId] = useState<OfferingTab["id"]>(offeringTabs[0].id);
  const active = offeringTabs.find((tab) => tab.id === activeId) ?? offeringTabs[0];

  return (
    <section id="creations" className="border-t border-accent/25 bg-linen py-24 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="The atelier"
          title="Cakes, sweets"
          emphasis="& structures"
          subtitle="Two sides of the table — celebration cakes and the sweets that accompany them."
        />

        <div
          role="tablist"
          aria-label="Offerings"
          className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-3"
        >
          {offeringTabs.map((tab) => {
            const selected = tab.id === active.id;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`panel-${tab.id}`}
                onClick={() => setActiveId(tab.id)}
                className={`border-b pb-3 text-[12px] tracking-[0.22em] uppercase transition-colors ${
                  selected
                    ? "border-accent text-deep"
                    : "border-transparent text-muted hover:text-deep"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`panel-${active.id}`}
          aria-labelledby={`tab-${active.id}`}
          className="mt-10 grid grid-cols-1 gap-px bg-accent/40 p-px sm:grid-cols-2"
        >
          {active.items.map((item) => {
            const external = item.action.href.startsWith("http");
            return (
              <article
                key={item.id}
                className="group relative flex flex-col bg-linen transition-transform duration-300 hover:z-10 hover:-translate-y-1"
              >
                <span
                  aria-hidden
                  className="absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100"
                />
                {item.image ? (
                  <div className="relative aspect-[4/5] overflow-hidden bg-linen-soft">
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover object-center"
                    />
                  </div>
                ) : (
                  <div className="aspect-[5/4] bg-[linear-gradient(145deg,#f5e6d3_0%,#e4d4ea_100%)]" />
                )}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-2xl leading-snug text-deep">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed font-light text-muted">
                    {item.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="text-[10px] tracking-[0.16em] text-accent uppercase"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={item.action.href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="mt-6 text-[11px] font-medium tracking-[0.2em] text-deep uppercase transition-colors group-hover:text-accent"
                  >
                    {item.action.label} →
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}