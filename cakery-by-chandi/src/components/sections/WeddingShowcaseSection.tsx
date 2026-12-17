import { whatsappHref } from "@/data/business";
import { weddingShowcase } from "@/data/offerings";
import { linenButtonClass } from "@/components/ui/button-styles";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WeddingShowcaseSection() {
  return (
    <section id="weddings" className="bg-dolphin py-24 text-linen md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Weddings"
          title="Structures for"
          emphasis="the day"
          subtitle="Tiered cakes, wedding structures, and handmade sugar florals, composed for the celebration."
          tone="dark"
        />

        <div className="mt-14 grid grid-cols-1 gap-px bg-accent/35 p-px md:grid-cols-3">
          {weddingShowcase.map((point) => (
            <article key={point.title} className="bg-dolphin px-6 py-10">
              <h3 className="font-serif text-2xl text-linen">{point.title}</h3>
              <p className="mt-3 text-sm leading-relaxed font-light text-linen/75">
                {point.text}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={whatsappHref(
              "Hello Chandi, I would like to inquire about a wedding cake.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className={linenButtonClass}
          >
            Inquire about a wedding
          </a>
        </div>
      </Container>
    </section>
  );
}
