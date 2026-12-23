import { business } from "@/data/business";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Footer() {
  return (
    <footer className="bg-deep text-linen">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 text-center md:grid-cols-3 md:items-center md:text-left">
        <p className="text-xs tracking-wide text-linen/70">© 2026 {business.name}</p>

        <div className="text-center">
          <BrandLogo className="mx-auto h-auto w-[132px]" />
          <p className="mt-3 text-[11px] tracking-[0.22em] text-accent uppercase">
            {business.tagline}
          </p>
        </div>

        <SocialLinks
          includeWhatsApp
          className="text-[11px] tracking-[0.18em] uppercase md:flex-col md:items-end md:gap-y-2.5"
          linkClassName="transition-colors hover:text-accent"
        />
      </div>
    </footer>
  );
}
