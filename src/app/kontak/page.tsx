import { getLocale } from "@/lib/locale";
import { siteContact } from "@/data/content";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";

export default async function ContactPage() {
  const locale = await getLocale();
  const title = locale === "id" ? "Mari Diskusikan Proyek Anda" : "Let's Discuss Your Project";
  const subtitle =
    locale === "id"
      ? "Ceritakan kebutuhan website atau aplikasi web—saya akan membalas secepatnya."
      : "Tell me about your website or web app needs—I will reply as soon as possible.";

  return (
    <>
      <PageHero title={title} subtitle={subtitle} eyebrow={locale === "id" ? "Kontak" : "Contact"} image="/images/cla/contact-illustration.webp" />
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 lg:grid-cols-2 lg:px-8">
        <div className="reveal space-y-4 text-sm text-cla-muted">
          <p>
            <strong className="text-cla-navy">Email:</strong>{" "}
            <a href={`mailto:${siteContact.email}`} className="text-cla-primary hover:underline">
              {siteContact.email}
            </a>
          </p>
          <p>
            <strong className="text-cla-navy">WhatsApp:</strong>{" "}
            <a
              href={`https://wa.me/${siteContact.whatsapp}?text=${encodeURIComponent(siteContact.whatsappPrefill)}`}
              className="text-cla-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {locale === "id" ? "Chat langsung" : "Chat on WhatsApp"}
            </a>
          </p>
          <p>{locale === "id" ? "Remote — seluruh Indonesia" : "Remote — Indonesia-wide"}</p>
        </div>
        <ContactForm locale={locale} whatsapp={siteContact.whatsapp} />
      </section>
    </>
  );
}