import { business, whatsappHref } from "@/data/business";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
} from "@/components/ui/SocialIcons";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const socials = [
  {
    name: "Instagram",
    href: business.instagramUrl,
    Icon: InstagramIcon,
  },
  {
    name: "Facebook",
    href: business.facebookUrl,
    Icon: FacebookIcon,
  },
  {
    name: "TikTok",
    href: business.tiktokUrl,
    Icon: TikTokIcon,
  },
] as const;

type SocialLinksProps = {
  includeWhatsApp?: boolean;
  className?: string;
  linkClassName?: string;
};

export function SocialLinks({
  includeWhatsApp = false,
  className = "",
  linkClassName = "",
}: SocialLinksProps) {
  return (
    <div className={`flex flex-wrap items-center justify-center gap-x-5 gap-y-3 ${className}`}>
      {socials.map(({ name, href, Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 ${linkClassName}`}
        >
          <Icon className="h-3.5 w-3.5" />
          {name}
        </a>
      ))}
      {includeWhatsApp ? (
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 ${linkClassName}`}
        >
          <WhatsAppIcon className="h-3.5 w-3.5" />
          WhatsApp
        </a>
      ) : null}
    </div>
  );
}
