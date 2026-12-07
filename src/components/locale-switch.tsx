"use client";

import { useRouter } from "next/navigation";
import type { Locale } from "@/lib/locale";

export function LocaleSwitch({ locale }: { locale: Locale }) {
  const router = useRouter();

  const set = (next: Locale) => {
    document.cookie = `cla_locale=${next};path=/;max-age=31536000;SameSite=Lax`;
    router.refresh();
  };

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2 py-1 text-xs font-bold">
      <button
        type="button"
        onClick={() => set("id")}
        className={`rounded-full px-2 py-0.5 ${locale === "id" ? "bg-cla-light text-cla-primary" : "text-cla-muted"}`}
      >
        ID
      </button>
      <span className="text-slate-300">|</span>
      <button
        type="button"
        onClick={() => set("en")}
        className={`rounded-full px-2 py-0.5 ${locale === "en" ? "bg-cla-light text-cla-primary" : "text-cla-muted"}`}
      >
        EN
      </button>
    </div>
  );
}