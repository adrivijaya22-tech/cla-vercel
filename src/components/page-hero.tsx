import type { ReactNode } from "react";

export function PageHero({
  title,
  subtitle,
  eyebrow,
  image = "/images/cla/Futuristic Blue Orbital Glow-5.png",
  imageOpacity = 0.28,
  align = "left",
  compact = false,
  children,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  image?: string;
  imageOpacity?: number;
  align?: "left" | "center";
  compact?: boolean;
  children?: ReactNode;
}) {
  const imageUrl = image.replace(/ /g, "%20");
  const alignClass = align === "center" ? "mx-auto text-center" : "text-left";
  const maxW = align === "center" ? "max-w-3xl" : "max-w-2xl";
  const pb = compact ? "pb-12 lg:pb-14" : "pb-14 lg:pb-16";

  return (
    <section className={`cla-page-hero relative overflow-hidden bg-cla-navy pt-24 text-white lg:pt-28 ${pb}`}>
      <div
        className="cla-page-hero__art pointer-events-none absolute inset-0 bg-no-repeat"
        style={{ backgroundImage: `url("${imageUrl}")`, opacity: imageOpacity }}
        role="presentation"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-cla-navy/95 via-cla-navy/88 to-cla-royal/45" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,200,255,0.12),transparent_55%)]" role="presentation" />
      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <div className={`${maxW} ${alignClass}`}>
          {eyebrow ? <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">{eyebrow}</p> : null}
          <h1 className="mt-3 text-4xl font-extrabold leading-tight text-white md:text-5xl">{title}</h1>
          {subtitle ? <p className="mt-5 text-lg leading-relaxed text-white/82">{subtitle}</p> : null}
          {children}
        </div>
      </div>
    </section>
  );
}