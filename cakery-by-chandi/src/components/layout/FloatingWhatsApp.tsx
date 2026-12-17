import { whatsappHref } from "@/data/business";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappHref("Hello Chandi, I would like to inquire about a cake.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Cakery by Chandi"
      className="fixed right-5 bottom-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-deep shadow-[0_8px_24px_rgba(45,38,56,0.18)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
