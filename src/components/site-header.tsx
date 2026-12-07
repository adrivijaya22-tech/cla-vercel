import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/locale";
import { nav, siteContact } from "@/data/content";
import { LocaleSwitch } from "@/components/locale-switch";

export function SiteHeader({ locale }: { locale: Locale }) {
  const links = nav[locale];
  const consult = locale === "id" ? "Konsultasi Gratis" : "Free Consultation";

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/90 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 lg:h-[4.25rem] lg:px-8">
        <Link href="/" className="shrink-0">
          <Image
            src="/images/cla/cla-web-developer-logo.png"
            alt={siteContact.brandName}
            width={168}
            height={48}
            className="cla-media-fade h-8 w-auto sm:h-9 lg:h-10"
            priority
          />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-cla-text transition hover:bg-cla-light hover:text-cla-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LocaleSwitch locale={locale} />
          <Link href="/kontak" className="cla-btn cla-btn--gradient hidden !py-2.5 !px-5 text-sm sm:inline-flex">
            {consult}
          </Link>
        </div>
      </div>
    </header>
  );
}