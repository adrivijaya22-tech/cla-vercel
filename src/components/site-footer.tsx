import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/lib/locale";
import { nav, siteContact } from "@/data/content";

export function SiteFooter({ locale }: { locale: Locale }) {
  const links = nav[locale];
  const copy = siteContact.footerDescription[locale];

  return (
    <footer className="border-t border-slate-200 bg-cla-navy text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-3 lg:px-8">
        <div>
          <Image
            src="/images/cla/cla-web-developer-orbit-logo-white.png"
            alt={siteContact.brandName}
            width={160}
            height={48}
            className="h-10 w-auto"
          />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">{copy}</p>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wide text-white">
            {locale === "id" ? "Tautan" : "Links"}
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {links.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-slate-300 transition hover:text-cyan-300">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wide text-white">
            {locale === "id" ? "Kontak" : "Contact"}
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-300">
            <li>
              <a href={`mailto:${siteContact.email}`} className="hover:text-cyan-300">
                {siteContact.email}
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${siteContact.whatsapp}?text=${encodeURIComponent(siteContact.whatsappPrefill)}`}
                className="hover:text-cyan-300"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {siteContact.brandName}. {locale === "id" ? "Hak cipta dilindungi." : "All rights reserved."}
      </div>
    </footer>
  );
}