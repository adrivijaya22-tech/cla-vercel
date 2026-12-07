import Link from "next/link";
import { notFound } from "next/navigation";
import { getLocale } from "@/lib/locale";
import { services } from "@/data/content";
import { PageHero } from "@/components/page-hero";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({ params }: PageProps<"/layanan/[slug]">) {
  const { slug } = await params;
  const locale = await getLocale();
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <PageHero title={service[locale].name} subtitle={service[locale].short} eyebrow={locale === "id" ? "Layanan" : "Service"} />
      <section className="mx-auto max-w-3xl px-4 py-16 lg:px-8">
        <p className="leading-relaxed text-cla-muted">{service[locale].short}</p>
        <Link href="/kontak" className="cla-btn cla-btn--gradient mt-10">
          {locale === "id" ? "Konsultasi proyek ini" : "Discuss this service"}
        </Link>
      </section>
    </>
  );
}