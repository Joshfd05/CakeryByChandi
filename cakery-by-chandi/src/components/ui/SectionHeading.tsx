type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  emphasis: string;
  subtitle?: string;
  tone?: "light" | "dark";
};

export function SectionHeading({
  eyebrow,
  title,
  emphasis,
  subtitle,
  tone = "light",
}: SectionHeadingProps) {
  const dark = tone === "dark";

  return (
    <header className="mx-auto max-w-3xl text-center">
      <p
        className={`text-[11px] font-medium uppercase tracking-[0.28em] ${
          dark ? "text-accent" : "text-muted"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-4 font-serif text-4xl leading-[1.12] font-medium sm:text-5xl ${
          dark ? "text-linen" : "text-deep"
        }`}
      >
        {title} <em className="font-medium text-accent italic">{emphasis}</em>
      </h2>
      {subtitle ? (
        <p
          className={`mt-5 text-base leading-relaxed font-light ${
            dark ? "text-linen/80" : "text-muted"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}
