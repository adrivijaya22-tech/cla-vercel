"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/locale";
import { nav, navMenu } from "@/data/content";
import { services } from "@/data/services";

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-4 w-4 opacity-70 transition-transform duration-200 ease-out ${open ? "rotate-180" : ""}`}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
        clipRule="evenodd"
      />
    </svg>
  );
}

const DROPDOWN_CLOSE_MS = 160;

function ServicesDropdown({ locale, servicesActive }: { locale: Locale; servicesActive: boolean }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const labels = navMenu[locale];
  const serviceLabel = nav[locale].find((l) => l.href === "/layanan")?.label ?? "Layanan";

  const showMenu = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setOpen(true);
  };

  const hideMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), DROPDOWN_CLOSE_MS);
  };

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    },
    [],
  );

  return (
    <div className="relative" onMouseEnter={showMenu} onMouseLeave={hideMenu}>
      <Link
        href="/layanan"
        className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
          open || servicesActive
            ? "bg-cla-light text-cla-primary"
            : "text-cla-text hover:bg-slate-100 hover:text-cla-primary"
        }`}
        aria-expanded={open}
        aria-haspopup="true"
      >
        {serviceLabel}
        <Chevron open={open} />
      </Link>
      <div
        className={`cla-nav-dropdown__panel absolute left-1/2 top-full z-50 w-[min(22rem,calc(100vw-2rem))] ${
          open ? "cla-nav-dropdown__panel--open" : ""
        }`}
        role="menu"
        aria-hidden={!open}
      >
        <div className="cla-nav-dropdown__bridge" aria-hidden />
        <div className="cla-nav-dropdown__card overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-xl shadow-slate-900/10">
          <p className="border-b border-slate-100 bg-slate-50/90 px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-cla-muted">
            {labels.pickService}
          </p>
          <ul className="max-h-[70vh] overflow-y-auto py-1">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`/layanan/${service.slug}`}
                  className="block px-4 py-3 transition-colors duration-150 hover:bg-cla-light"
                  role="menuitem"
                  tabIndex={open ? 0 : -1}
                >
                  <span className="font-semibold text-cla-navy">{service[locale].name}</span>
                  <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-cla-muted">
                    {service[locale].short}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="border-t border-slate-100 bg-slate-50/80 px-4 py-2.5">
            <Link
              href="/layanan"
              className="text-sm font-semibold text-cla-primary transition-colors duration-150 hover:underline"
              tabIndex={open ? 0 : -1}
            >
              {labels.allServices}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MainNav({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const links = nav[locale];
  const labels = navMenu[locale];
  const consult = locale === "id" ? "Konsultasi Gratis" : "Free Consultation";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const servicesActive = isActive(pathname, "/layanan");

  return (
  <div className="flex min-w-0 flex-1 flex-col">
      <div className="flex flex-1 items-center justify-end lg:justify-center">
      <nav className="hidden items-center gap-1 lg:flex xl:gap-2" aria-label="Main">
        {links.map((item) =>
          item.href === "/layanan" ? (
            <ServicesDropdown key={item.href} locale={locale} servicesActive={servicesActive} />
          ) : (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                isActive(pathname, item.href)
                  ? "bg-cla-light text-cla-primary"
                  : "text-cla-text hover:bg-slate-100 hover:text-cla-primary"
              }`}
            >
              {item.label}
            </Link>
          ),
        )}
      </nav>

        <button
          type="button"
          className="rounded-lg p-1.5 text-cla-navy hover:bg-slate-100 lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Menu"
          aria-expanded={mobileOpen}
        >
          <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
            <path strokeLinecap="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>

      {mobileOpen ? (
        <div className="absolute inset-x-0 top-full border-t border-slate-200 bg-white lg:hidden">
          <div className="space-y-1 px-4 py-3">
            {links.map((item) =>
              item.href === "/layanan" ? (
                <div key={item.href} className="rounded-lg border border-slate-100">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left font-medium text-cla-text"
                    onClick={() => setMobileServicesOpen((v) => !v)}
                    aria-expanded={mobileServicesOpen}
                  >
                    {item.label}
                    <Chevron open={mobileServicesOpen} />
                  </button>
                  {mobileServicesOpen ? (
                    <div className="border-t border-slate-100 px-2 pb-2">
                      {services.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/layanan/${service.slug}`}
                          className="block rounded-md px-2 py-2 text-sm text-cla-muted hover:bg-slate-50"
                          onClick={() => setMobileOpen(false)}
                        >
                          {service[locale].name}
                        </Link>
                      ))}
                      <Link
                        href="/layanan"
                        className="mt-1 block rounded-md px-2 py-2 text-sm font-semibold text-cla-primary"
                        onClick={() => setMobileOpen(false)}
                      >
                        {labels.allServices}
                      </Link>
                    </div>
                  ) : null}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block rounded-lg px-3 py-2.5 font-medium ${
                    isActive(pathname, item.href) ? "bg-cla-light text-cla-primary" : "text-cla-text hover:bg-slate-50"
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ),
            )}
            <Link
              href="/kontak"
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-cla-navy px-4 py-2.5 font-semibold text-white"
              onClick={() => setMobileOpen(false)}
            >
              {consult}
            </Link>
          </div>
        </div>
      ) : null}
  </div>
  );
}