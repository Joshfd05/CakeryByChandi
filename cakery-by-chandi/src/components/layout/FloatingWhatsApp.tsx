import Image from "next/image";
import { whatsappHref } from "@/data/business";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappHref("Hello Chandi, I would like to inquire about a cake.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Cakery by Chandi"
      className="fixed right-5 bottom-5 z-40 block h-14 w-14 overflow-hidden rounded-full shadow-[0_8px_24px_rgba(45,38,56,0.18)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep"
    >
      <Image
        src="/whatsapp-icon.png"
        alt=""
        width={56}
        height={56}
        className="h-full w-full object-cover"
        priority
      />
    </a>
  );
}
