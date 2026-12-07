import Link from "next/link";
import { getLocale } from "@/lib/locale";
import { contactPage, pageHero, siteContact } from "@/data/content";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";

export default async function ContactPage() {
  const locale = await getLocale();
  const h = pageHero[locale];
  const c = contactPage[locale];
  const waUrl = `https://wa.me/${siteContact.whatsapp}?text=${encodeURIComponent(siteContact.whatsappPrefill)}`;

  return (
    <>
      <PageHero
        title={h.contactTitle}
        subtitle={h.contactSubtitle}
        eyebrow={locale === "id" ? "Kontak" : "Contact"}
        image="/images/cla/contact-illustration.webp"
        imageOpacity={0.35}
      >
        <Link href={waUrl} target="_blank" rel="noopener noreferrer" className="cla-btn cla-btn--gradient mt-8 inline-flex">
          {c.chatWhatsapp}
        </Link>
      </PageHero>
      <section className="bg-slate-50 py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <aside className="space-y-5 lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <div>
              <h2 className="text-xl font-bold text-cla-navy">{c.channels}</h2>
              <p className="mt-2 text-sm leading-relaxed text-cla-muted">{c.channelsHint}</p>
            </div>
            <a href={`mailto:${siteContact.email}`} className="cla-contact-card group block">
              <span className="cla-contact-card__icon" aria-hidden>
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold uppercase tracking-wide text-cla-muted">Email</span>
                <span className="mt-1 block truncate font-semibold text-cla-navy group-hover:text-cla-primary">{siteContact.email}</span>
              </span>
            </a>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="cla-contact-card cla-contact-card--whatsapp group block">
              <span className="cla-contact-card__icon cla-contact-card__icon--wa" aria-hidden>
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                </svg>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-semibold uppercase tracking-wide text-emerald-800/80">WhatsApp</span>
                <span className="mt-1 block font-semibold text-cla-navy">{siteContact.whatsapp}</span>
                <span className="mt-1 block text-xs text-cla-muted">{c.response}</span>
              </span>
            </a>
            <div className="cla-contact-card !cursor-default !shadow-none">
              <span className="cla-contact-card__icon" aria-hidden>
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-cla-muted">{c.locationTitle}</span>
                <span className="mt-1 block text-sm font-medium text-cla-navy">{c.location}</span>
                <span className="mt-1 block text-xs text-cla-muted">{c.meeting}</span>
              </span>
            </div>
          </aside>
          <div className="lg:col-span-8">
            <div className="cla-contact-form-panel">
              <header className="border-b border-slate-100 px-6 py-5 sm:px-8 sm:py-6">
                <h2 className="text-xl font-bold text-cla-navy">{c.formTitle}</h2>
                <p className="mt-1 text-sm text-cla-muted">{c.formHint}</p>
              </header>
              <div className="px-6 py-6 sm:px-8 sm:py-8">
                <ContactForm locale={locale} whatsapp={siteContact.whatsapp} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}