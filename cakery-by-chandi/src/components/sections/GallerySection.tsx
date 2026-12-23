"use client";

import { useState } from "react";
import Image from "next/image";
import { business } from "@/data/business";
import {
  galleryAspectClass,
  galleryCategories,
  galleryItems,
  type GalleryCategory,
} from "@/data/gallery";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function GallerySection() {
  const [category, setCategory] = useState<GalleryCategory>("All");
  const visible = galleryItems.filter(
    (item) => category === "All" || item.category === category,
  );

  return (
    <section id="gallery" className="border-t border-accent/25 bg-linen-soft py-24 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Gallery"
          title="Recent"
          emphasis="work"
          subtitle="Photographs of cakes, wedding structures, Holy Communion cakes, and the sweet table."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {galleryCategories.map((item) => {
            const active = item === category;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(item)}
                className={`rounded-full border px-4 py-2 text-[10px] tracking-[0.16em] uppercase transition-colors ${
                  active
                    ? "border-dolphin bg-dolphin text-linen"
                    : "border-accent/50 text-muted hover:border-accent hover:text-deep"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {visible.map((item) => (
            <figure
              key={item.id}
              className="mb-4 break-inside-avoid border border-accent/40 bg-linen"
            >
              {item.image ? (
                <div className={`relative overflow-hidden ${galleryAspectClass[item.aspect]}`}>
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-center"
                  />
                </div>
              ) : (
                <div
                  className={`${galleryAspectClass[item.aspect]} bg-[linear-gradient(160deg,#f5e6d3_0%,#e7d5ec_55%,#fdf1e2_100%)]`}
                />
              )}
              <figcaption className="px-4 py-4">
                <p className="text-[10px] tracking-[0.18em] text-accent uppercase">
                  {item.category}
                </p>
                <p className="mt-1 font-serif text-lg text-deep">{item.title}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {visible.length === 0 ? (
          <p className="mt-8 text-center text-sm text-muted">
            Nothing in this category yet.
          </p>
        ) : null}

        <p className="mt-12 text-center text-sm font-light text-muted">
          More of the atelier on{" "}
          <a
            href={business.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tracking-[0.12em] text-deep uppercase underline decoration-accent underline-offset-4"
          >
            {business.tiktokHandle}
          </a>
        </p>
      </Container>
    </section>
  );
}
