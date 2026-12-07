import { getLocale } from "@/lib/locale";
import { services } from "@/data/content";
import { PageHero } from "@/components/page-hero";
import { CircleArrow } from "@/components/circle-arrow";

export default async function ServicesPage() {
  const locale = await getLocale();
  const title = locale === "id" ? "Layanan Pengembangan Website" : "Web Development Services";
  const subtitle =
    locale === "id"
      ? "Solusi digital untuk bisnis, UMKM, dan profesional."
      : "Digital solutions for businesses and professionals.";

  return (
    <>
      <PageHero title={title} subtitle={subtitle} eyebrow={locale === "id" ? "Layanan" : "Services"} image="/images/cla/Glossy Blue Tech Illustration Grid-3.png" />
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 md:grid-cols-2 lg:px-8">
          {services.map((service) => (
            <article key={service.slug} className="cla-service-card group">
              <h2 className="text-xl font-bold text-cla-navy">{service[locale].name}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-cla-muted">{service[locale].short}</p>
              <CircleArrow href={`/layanan/${service.slug}`} label={service[locale].name} />
            </article>
          ))}
        </div>
      </section>
    </>
  );
}