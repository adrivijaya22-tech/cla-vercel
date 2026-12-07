import Link from "next/link";
import { notFound } from "next/navigation";
import { getLocale } from "@/lib/locale";
import { services } from "@/data/services";
import { PageHero } from "@/components/page-hero";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

const headings = {
  id: {
    benefits: "Manfaat untuk bisnis Anda",
    deliverables: "Yang Anda dapatkan",
    examples: "Contoh use case",
    faqs: "Pertanyaan umum",
    cta: "Konsultasi proyek ini",
  },
  en: {
    benefits: "Benefits for your business",
    deliverables: "What you get",
    examples: "Example use cases",
    faqs: "Common questions",
    cta: "Discuss this service",
  },
};

export default async function ServiceDetailPage({ params }: PageProps<"/layanan/[slug]">) {
  const { slug } = await params;
  const locale = await getLocale();
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const s = service[locale];
  const h = headings[locale];

  return (
    <>
      <PageHero
        title={s.name}
        subtitle={s.short}
        eyebrow={locale === "id" ? "Layanan" : "Service"}
        image="/images/cla/Glossy Blue Tech Illustration Grid-3.png"
        imageOpacity={0.3}
      />
      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-3 lg:gap-14 lg:px-8">
          <article className="lg:col-span-2">
            <div className="space-y-4 leading-relaxed text-cla-muted">
              {s.description.split("\n\n").map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>

            {s.benefits.length > 0 ? (
              <div className="mt-14">
                <h2 className="text-2xl font-bold text-cla-navy">{h.benefits}</h2>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {s.benefits.map((benefit) => (
                    <li key={benefit.title} className="cla-service-card !p-5">
                      <h3 className="font-bold text-cla-navy">{benefit.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-cla-muted">{benefit.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {s.deliverables.length > 0 ? (
              <div className="mt-14">
                <h2 className="text-2xl font-bold text-cla-navy">{h.deliverables}</h2>
                <ul className="mt-6 space-y-3">
                  {s.deliverables.map((row) => (
                    <li key={row.item} className="flex gap-3 text-cla-muted">
                      <span className="cla-value-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cla-primary/20 text-cla-primary">
                        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
                          <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <span className="pt-1">{row.item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {s.examples.length > 0 ? (
              <div className="mt-14">
                <h2 className="text-2xl font-bold text-cla-navy">{h.examples}</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.examples.map((example) => (
                    <li key={example} className="cla-tech-pill">
                      {example}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {s.faqs.length > 0 ? (
              <div className="mt-14">
                <h2 className="text-2xl font-bold text-cla-navy">{h.faqs}</h2>
                <dl className="mt-6 space-y-6">
                  {s.faqs.map((faq) => (
                    <div key={faq.question} className="rounded-xl border border-slate-200 bg-white p-5">
                      <dt className="font-semibold text-cla-navy">{faq.question}</dt>
                      <dd className="mt-2 text-sm leading-relaxed text-cla-muted">{faq.answer}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
          </article>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <p className="text-sm text-cla-muted">{s.short}</p>
              <Link href="/kontak" className="cla-btn cla-btn--gradient mt-6 w-full">
                {h.cta}
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}