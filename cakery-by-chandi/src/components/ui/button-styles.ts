const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const pill =
  "inline-flex items-center justify-center rounded-full font-medium transition-[transform,box-shadow,background-color,color,border-color] duration-300";

export const whatsappButtonClass = `${pill} bg-whatsapp px-8 py-3.5 text-[13px] tracking-[0.06em] text-white shadow-[0_6px_18px_rgba(37,211,102,0.28)] hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(37,211,102,0.42)] ${focusRing}`;

export const whatsappButtonCompactClass = `${pill} bg-whatsapp px-5 py-2 text-[11px] uppercase tracking-[0.14em] text-white shadow-[0_6px_18px_rgba(37,211,102,0.28)] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(37,211,102,0.4)] ${focusRing}`;

export const outlineOnDarkClass = `${pill} border border-white/60 bg-white/10 px-8 py-3.5 text-[13px] tracking-[0.06em] text-white backdrop-blur-sm hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-deep ${focusRing}`;

export const linenButtonClass = `${pill} bg-linen px-8 py-3.5 text-[13px] tracking-[0.06em] text-deep hover:-translate-y-0.5 hover:bg-linen-soft ${focusRing}`;
