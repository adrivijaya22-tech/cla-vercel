import Image from "next/image";
import Link from "next/link";
import { getLocale } from "@/lib/locale";
import { pageHero, processPage, processSteps, technologies } from "@/data/content";
import { PageHero } from "@/components/page-hero";

export default async function ProcessPage() {
  const locale = await getLocale();
  const h = pageHero[locale];
  const p = processPage[locale];
  const steps = processSteps[locale];

  return (
    <>
      <PageHero
        title={h.processTitle}
        subtitle={h.processSubtitle}
        eyebrow={locale === "id" ? "Proses Kerja" : "Process"}
        image="/images/cla/Futuristic Blue Digital Communication Hub-6.png"
        imageOpacity={0.3}
      />
      <section className="border-b border-slate-200 bg-white py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="reveal">
            <h2 className="text-2xl font-bold text-cla-navy md:text-3xl">{p.introTitle}</h2>
            <p className="mt-4 leading-relaxed text-cla-muted">{p.introBody}</p>
            <ul className="mt-8 space-y-4 text-sm text-cla-muted">
              {p.introBullets.map((bullet) => (
                <li key={bullet.title} className="flex gap-3">
                  <span className="cla-value-icon flex !h-9 !w-9 shrink-0 items-center justify-center">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span>
                    <strong className="text-cla-navy">{bullet.title}</strong> — {bullet.body}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="cla-about-frame reveal">
            <Image
              src="/images/cla/Futuristic Blue Digital Communication Hub-6.png"
              alt=""
              width={800}
              height={500}
              className="h-auto w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <header className="reveal mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-cla-navy">{p.stepsTitle}</h2>
            <p className="mt-3 text-cla-muted">{p.stepsSubtitle}</p>
          </header>
          <ol className="cla-process-timeline mt-14" data-count-group>
            {steps.map((step) => (
              <li key={step.n} className="cla-process-timeline__item reveal">
                <div className="cla-process-timeline__marker" aria-hidden>
                  <span className="cla-count-up cla-process-timeline__number tabular-nums" data-count-value={step.n}>
                    0
                  </span>
                </div>
                <article className="cla-process-timeline__card">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-bold text-cla-navy">{step.title}</h3>
                    <span className="text-xs font-semibold uppercase tracking-wide text-cla-primary">
                      {locale === "id" ? "Tahap" : "Step"} {String(step.n).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-3 leading-relaxed text-cla-muted">{step.desc}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="reveal text-center text-2xl font-bold text-cla-navy md:text-3xl">{p.expectTitle}</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {p.expectCards.map((card) => (
              <article key={card.title} className="cla-service-card reveal text-center">
                <h3 className="font-bold text-cla-navy">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cla-muted">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-cla-light py-14">
        <div className="mx-auto max-w-5xl px-4 text-center lg:px-8">
          <h2 className="text-xl font-bold text-cla-navy">{p.techTitle}</h2>
          <p className="mt-2 text-sm text-cla-muted">{p.techSubtitle}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {technologies.map((tech) => (
              <span key={tech} className="cla-tech-pill">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 lg:px-8">
        <div className="cla-prefooter mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 text-center text-white lg:flex-row lg:text-left lg:px-12">
          <div>
            <h2 className="text-2xl font-bold">{p.ctaTitle}</h2>
            <p className="mt-2 text-sm text-white/80">{p.ctaBody}</p>
          </div>
          <Link href="/kontak" className="cla-btn cla-btn--gradient shrink-0">
            {p.ctaBtn}
          </Link>
        </div>
      </section>
    </>
  );
}