import Image from "next/image";
import {
  atelierStory,
  craftAndTraining,
  craftHighlights,
  craftRows,
} from "@/data/business";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function MeetRuvaniSection() {
  return (
    <section id="about" className="bg-linen py-24 md:py-28">
      <Container>
        <BrandLogo tone="dark" className="mx-auto mb-10 h-auto w-[148px]" />
        <SectionHeading
          eyebrow={atelierStory.eyebrow}
          title={atelierStory.title}
          emphasis={atelierStory.emphasis}
        />

        <blockquote className="mx-auto mt-12 max-w-3xl text-center font-serif text-2xl leading-snug text-deep italic sm:text-3xl">
          {atelierStory.quote}
        </blockquote>
        <p className="mt-5 text-center font-serif text-lg text-accent italic">
          {atelierStory.signature}
        </p>

        <figure className="mx-auto mt-12 max-w-3xl overflow-hidden border border-accent/40 bg-linen-soft">
          <Image
            src={atelierStory.portrait.src}
            alt={atelierStory.portrait.alt}
            width={atelierStory.portrait.width}
            height={atelierStory.portrait.height}
            sizes="(min-width: 768px) 768px, 100vw"
            className="h-auto w-full"
          />
        </figure>

        <div className="mt-16 grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <p className="text-[11px] font-medium tracking-[0.24em] text-muted uppercase">
              The practice
            </p>
            <div className="mt-4 space-y-4 text-base leading-relaxed font-light text-deep/90">
              {atelierStory.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <aside className="border border-accent/40 bg-linen-soft px-6 py-8 sm:px-8">
            <p className="text-[11px] font-medium tracking-[0.24em] text-muted uppercase">
              Craft & Training
            </p>
            <h3 className="mt-4 font-serif text-3xl leading-tight text-deep">
              Studied with{" "}
              <em className="text-accent italic">{craftAndTraining.mentor}</em>
            </h3>
            <dl className="mt-6 space-y-4 text-sm">
              <div>
                <dt className="text-[10px] tracking-[0.2em] text-muted uppercase">Mentor</dt>
                <dd className="mt-1 font-serif text-xl text-deep">{craftAndTraining.mentor}</dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-[0.2em] text-muted uppercase">Atelier</dt>
                <dd className="mt-1 text-deep">{craftAndTraining.school}</dd>
              </div>
            </dl>
            <p className="mt-6 text-sm leading-relaxed font-light text-deep/90">
              {craftAndTraining.summary}
            </p>
            <p className="mt-6 border-t border-accent/30 pt-4 font-serif text-lg text-deep italic">
              {craftAndTraining.highlightNote}
            </p>
          </aside>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px bg-accent/40 p-px sm:grid-cols-2 lg:grid-cols-4">
          {craftHighlights.map((item) => (
            <div key={item.label} className="bg-linen px-6 py-8">
              <p className="font-serif text-xl text-deep">{item.label}</p>
              <p className="mt-2 text-sm font-light text-muted">{item.detail}</p>
            </div>
          ))}
        </div>

        <ol className="mt-16 border-t border-accent/35">
          {craftRows.map((row) => (
            <li
              key={row.number}
              className="grid gap-3 border-b border-accent/35 py-8 md:grid-cols-12 md:items-baseline md:gap-6"
            >
              <span className="font-serif text-2xl text-accent italic md:col-span-2">
                {row.number}
              </span>
              <h3 className="font-serif text-2xl text-deep md:col-span-4">{row.title}</h3>
              <p className="leading-relaxed font-light text-muted md:col-span-6">{row.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
