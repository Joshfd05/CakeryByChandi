import { MapPin } from "lucide-react";
import { business, whatsappHref } from "@/data/business";
import { whatsappButtonClass } from "@/components/ui/button-styles";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-accent/25 bg-linen py-24 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Inquire on"
          emphasis="WhatsApp"
          subtitle="Share the occasion, the date, and what you would like made. Ruvani replies directly."
        />

        <div className="mx-auto mt-12 max-w-xl border border-accent/40 bg-linen-soft px-6 py-10 text-center sm:px-10">
          <p className="text-[11px] font-medium tracking-[0.22em] text-muted uppercase">
            Wennappuwa, Sri Lanka
          </p>
          <a
            href={`tel:+${business.phoneE164}`}
            className="mt-4 block font-serif text-4xl text-deep sm:text-5xl"
          >
            {business.phoneDisplay}
          </a>
          <p className="mt-5 flex items-center justify-center gap-2 text-sm text-muted">
            <MapPin className="h-4 w-4 text-accent" aria-hidden />
            {business.location}
          </p>
          <p className="mt-4 text-sm leading-relaxed font-light text-muted">
            Orders and inquiries are arranged on WhatsApp. Service is based in
            Wennappuwa, and home deliveries are also possible.
          </p>
          <a
            href={whatsappHref("Hello Ruvani, I would like to make an inquiry.")}
            target="_blank"
            rel="noopener noreferrer"
            className={`${whatsappButtonClass} mt-8 gap-2`}
          >
            <WhatsAppIcon className="h-4 w-4" />
            Send message
          </a>
          <SocialLinks
            className="mt-6 text-sm text-deep"
            linkClassName="underline decoration-accent underline-offset-4"
          />
        </div>
      </Container>
    </section>
  );
}
