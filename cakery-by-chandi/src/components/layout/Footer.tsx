import { business, whatsappHref } from "@/data/business";

export function Footer() {
  return (
    <footer className="bg-deep text-linen">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 text-center md:grid-cols-3 md:items-center md:text-left">
        <p className="text-xs tracking-wide text-linen/70">© 2026 {business.name}</p>

        <div className="text-center">
          <p className="font-serif text-2xl">{business.name}</p>
          <p className="mt-2 text-[11px] tracking-[0.22em] text-accent uppercase">
            {business.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] tracking-[0.18em] uppercase md:justify-end">
          <a
            href={business.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            TikTok
          </a>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
