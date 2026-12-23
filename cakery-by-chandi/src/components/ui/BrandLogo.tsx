import Image from "next/image";
import { business } from "@/data/business";

type BrandLogoProps = {
  variant?: "full" | "mark";
  tone?: "light" | "dark";
  className?: string;
  priority?: boolean;
};

export function BrandLogo({
  variant = "full",
  tone = "light",
  className,
  priority = false,
}: BrandLogoProps) {
  if (variant === "mark") {
    return (
      <Image
        src={business.logoMark}
        alt=""
        width={381}
        height={543}
        className={className}
        priority={priority}
      />
    );
  }

  return (
    <Image
      src={tone === "dark" ? business.logoDark : business.logo}
      alt={business.name}
      width={635}
      height={823}
      className={className}
      priority={priority}
    />
  );
}
