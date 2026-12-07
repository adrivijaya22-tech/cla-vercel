import Image from "next/image";
import Link from "next/link";
import { getLocale } from "@/lib/locale";
import {
  home,
  services,
  projects,
  processSteps,
  whyChoose,
  technologies,
  testimonials,
} from "@/data/content";
import { CircleArrow } from "@/components/circle-arrow";

export default async function HomePage() {
  const locale = await getLocale();
  const h = home[locale];
  const featured = projects.filter((p) => p.featured).slice(0, 3);
  const steps = processSteps[locale];
  const why = whyChoose[locale];
  const testimonialList = testimonials[locale];

  return (
    <>
      <section className="cla-hero relative min-h-[30rem] overflow-hidden bg-cla-navy pt-24 pb-20 text-white lg:min-h-[36rem] lg:pb-28">
        <div className="absolute inset-0">
          <Image
            src="/images/cla/Futuristic Laptop Dashboard Interface-1.png"
            alt=""
            fill
            className="cla-hero__img cla-media-fade object-cover"
            priority
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-cla-navy/96 via-cla-navy/82 to-cla-navy/25" />
        <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
          <div className="cla-hero-stagger max-w-2xl">
            <h1 className="cla-hero-stagger__item text-4xl font-extrabold leading-tight md:text-5xl">
              {h.heroTitle}
              <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-sky-300 to-cla-primary bg-clip-text text-transparent">
                {h.heroGradient}
              </span>
            </h1>
            <p className="cla-hero-stagger__item mt-6 text-lg leading-relaxed text-white/82">{h.heroSubtitle}</p>
            <div className="cla-hero-stagger__item mt-9 flex flex-wrap gap-4">
              <Link href="/kontak" className="cla-btn cla-btn--gradient">
                {h.ctaPrimary}
              </Link>
              <Link href="/portfolio" className="cla-btn cla-btn--ghost">
                {h.ctaSecondary}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="reveal text-center text-3xl font-bold text-cla-navy md:text-4xl">
            {h.servicesTitle}{" "}
            <span className="text-cla-primary">{h.servicesHighlight}</span> {h.servicesSuffix}
          </h2>
          <p className="reveal mx-auto mt-4 max-w-2xl text-center text-cla-muted">{h.servicesSubtitle}</p>
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <article key={service.slug} className="cla-service-card reveal group">
                <h3 className="text-lg font-bold text-cla-navy">{service[locale].name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-cla-muted">{service[locale].short}</p>
                <CircleArrow
                  href={`/layanan/${service.slug}`}
                  label={service[locale].name}
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-[16rem_1fr] lg:px-8">
          <div className="reveal lg:sticky lg:top-28">
            <h2 className="text-3xl font-bold text-cla-navy">{h.portfolioTitle}</h2>
            <p className="mt-4 text-sm text-cla-muted">{h.portfolioSubtitle}</p>
            <Link href="/portfolio" className="cla-btn cla-btn--outline mt-8">
              {h.portfolioAll}
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((project) => (
              <Link key={project.slug} href={`/portfolio/${project.slug}`} className="cla-portfolio-card reveal group">
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <Image src={project.thumb} alt="" fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(max-width:768px) 100vw, 33vw" />
                </div>
                <div className="border border-t-0 border-slate-200 bg-white p-4">
                  <p className="text-xs font-semibold uppercase text-cla-primary">{project.category[locale]}</p>
                  <h3 className="mt-1 font-bold text-cla-navy group-hover:text-cla-primary">{project[locale].title}</h3>
                  <div className="mt-3">
                    <CircleArrow />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl font-bold text-cla-navy md:text-3xl">{h.processTitle}</h2>
            <Link href="/proses-kerja" className="text-sm font-semibold text-cla-primary hover:underline">
              {h.processDetail} →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-4" data-count-group>
            {steps.map((step) => (
              <div key={step.n} className="reveal text-center md:text-left">
                <span
                  className="cla-count-up mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-cla-primary/25 bg-white text-lg font-bold text-cla-primary tabular-nums transition-[box-shadow,border-color] duration-700 md:mx-0"
                  data-count-value={step.n}
                >
                  0
                </span>
                <h3 className="mt-4 font-bold text-cla-navy">{step.title}</h3>
                <p className="mt-2 text-sm text-cla-muted">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-white to-cla-light/80 py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="reveal text-center text-2xl font-bold text-cla-navy">{h.whyTitle}</h2>
          <p className="reveal mx-auto mt-2 max-w-lg text-center text-sm text-cla-muted">{h.whySubtitle}</p>
          <MotionWhy items={why} />
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="reveal text-3xl font-bold text-cla-navy">{h.testimonialsTitle}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {testimonialList.map((t) => (
              <blockquote key={t.name} className="reveal rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <p className="leading-relaxed">“{t.quote}”</p>
                <footer className="mt-6 border-t border-slate-100 pt-4 text-sm font-semibold text-cla-navy">
                  {t.name}
                  <span className="mt-1 block font-normal text-cla-muted">{t.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="text-xl font-bold text-cla-navy">{h.techTitle}</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {technologies.map((tech) => (
              <span key={tech} className="rounded-full border border-cla-primary/20 bg-cla-light/90 px-3 py-1.5 text-sm font-medium text-cla-primary">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function MotionWhy({ items }: { items: { title: string; desc: string }[] }) {
  return (
    <div className="relative mx-auto mt-10 max-w-md pt-12 lg:max-w-3xl lg:pt-0">
      <div className="cla-why-hub__ring pointer-events-none absolute left-1/2 top-0 h-24 w-24 -translate-x-1/2 rounded-full border border-dashed border-cla-primary/35 bg-cla-light/50 lg:relative lg:col-span-1 lg:mx-auto" />
      <div className="relative z-[1] grid gap-3 lg:grid-cols-2">
        {items.map((item) => (
          <article key={item.title} className="reveal rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <h3 className="font-bold text-cla-navy">{item.title}</h3>
            <p className="mt-1 text-sm text-cla-muted">{item.desc}</p>
          </article>
        ))}
      </div>
    </div>
  );
}