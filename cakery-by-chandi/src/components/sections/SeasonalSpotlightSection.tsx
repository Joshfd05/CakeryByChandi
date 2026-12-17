import { whatsappHref } from "@/data/business";
import { formatLkr, seasonal } from "@/data/seasonal";
import { whatsappButtonClass } from "@/components/ui/button-styles";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function SeasonalSpotlightSection() {
  if (!seasonal.isActive) return null;

  return (
    <section id="christmas" className="bg-linen-soft py-24 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Seasonal"
          title="Christmas"
          emphasis="Collection"
          subtitle={seasonal.subtitle}
        />

        <div className="mt-14 grid grid-cols-1 gap-px bg-accent/40 p-px sm:grid-cols-2 lg:grid-cols-4">
          {seasonal.packages.map((item) => (
            <article key={item.id} className="flex flex-col bg-linen px-6 py-7">
              <h3 className="font-serif text-xl leading-snug text-deep">{item.name}</h3>
              <p className="mt-4 font-serif text-2xl text-deep">{formatLkr(item.priceLkr)}</p>
              <a
                href={whatsappHref(
                  `Hello Chandi, I would like to inquire about ${item.name}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 text-[11px] font-medium tracking-[0.18em] text-deep uppercase transition-colors hover:text-accent"
              >
                Inquire →
              </a>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={whatsappHref(
              "Hello Chandi, I would like to inquire about the Christmas Collection.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className={whatsappButtonClass}
          >
            Inquire on WhatsApp
          </a>
        </div>
      </Container>
    </section>
  );
}
