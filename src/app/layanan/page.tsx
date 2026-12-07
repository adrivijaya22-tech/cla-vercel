import Link from "next/link";
import { getLocale } from "@/lib/locale";
import { pageHero, services } from "@/data/content";
import { PageHero } from "@/components/page-hero";
import { ServiceIcon } from "@/components/service-icon";

export default async function ServicesPage() {
  const locale = await getLocale();
  const h = pageHero[locale];
  const learnMore = locale === "id" ? "Pelajari layanan" : "Learn more";

  return (
    <>
      <PageHero
        title={h.servicesTitle}
        subtitle={h.servicesSubtitle}
        eyebrow={locale === "id" ? "Layanan" : "Services"}
        image="/images/cla/Glossy Blue Tech Illustration Grid-3.png"
        imageOpacity={0.3}
      />
      <section className="py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-2 lg:px-8">
          {services.map((service) => (
            <article key={service.slug} className="cla-service-card group overflow-hidden !p-0">
              <div className="flex h-44 items-center justify-center bg-gradient-to-br from-cla-light to-white px-6 text-center">
                <ServiceIcon slug={service.slug} className="h-12 w-12 text-cla-primary opacity-90" />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h2 className="text-xl font-bold text-cla-navy">{service[locale].name}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-cla-muted">{service[locale].short}</p>
                <Link
                  href={`/layanan/${service.slug}`}
                  className="mt-6 inline-flex items-center gap-1 font-semibold text-cla-primary transition-colors duration-200 hover:underline"
                >
                  {learnMore}
                  <span aria-hidden>&rarr;</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}