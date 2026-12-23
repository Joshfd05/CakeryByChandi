import Image from "next/image";
import { business } from "@/data/business";

type BrandLogoProps = {
  variant?: "full" | "mark";
  className?: string;
  priority?: boolean;
};

export function BrandLogo({
  variant = "full",
  className,
  priority = false,
}: BrandLogoProps) {
  if (variant === "mark") {
    return (
      <Image
        src={business.logoMark}
        alt=""
        width={88}
        height={82}
        className={className}
        priority={priority}
      />
    );
  }

  return (
    <Image
      src={business.logo}
      alt={business.name}
      width={580}
      height={770}
      className={className}
      priority={priority}
    />
  );
}
