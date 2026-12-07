import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/locale";
import { siteContact } from "@/data/content";
import { LocaleSwitch } from "@/components/locale-switch";
import { MainNav } from "@/components/main-nav";

export function SiteHeader({ locale }: { locale: Locale }) {
  const consult = locale === "id" ? "Konsultasi Gratis" : "Free Consultation";

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/90 bg-white/95 shadow-sm backdrop-blur">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 lg:h-[4.25rem] lg:px-8">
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
        <MainNav locale={locale} />
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <LocaleSwitch locale={locale} />
          <Link href="/kontak" className="cla-btn cla-btn--gradient !px-5 !py-2.5 text-sm">
            {consult}
          </Link>
        </div>
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <LocaleSwitch locale={locale} />
        </div>
      </div>
    </header>
  );
}