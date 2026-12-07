import type { ReactNode } from "react";

export function PageHero({
  title,
  subtitle,
  eyebrow,
  image = "/images/cla/Blue-Lit Modern Coding Workspace-2.png",
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-cla-navy pt-24 text-white lg:pt-28">
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${image})` }}
        role="presentation"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-cla-navy/95 via-cla-navy/85 to-cla-navy/50" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-20">
        {eyebrow ? (
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300/90">{eyebrow}</p>
        ) : null}
        <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl">{title}</h1>
        {subtitle ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/82">{subtitle}</p> : null}
      </div>
    </section>
  );
}