"use client";

import type { Locale } from "@/lib/locale";

export function ContactForm({ locale, whatsapp }: { locale: Locale; whatsapp: string }) {
  const labels =
    locale === "id"
      ? { name: "Nama lengkap", email: "Email", message: "Ceritakan proyek Anda", submit: "Kirim via WhatsApp" }
      : { name: "Full name", email: "Email", message: "Tell me about your project", submit: "Send via WhatsApp" };

  return (
    <form
      className="reveal space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const name = String(data.get("name") ?? "");
        const email = String(data.get("email") ?? "");
        const message = String(data.get("message") ?? "");
        const text = `Halo CLA Web Developer, saya ${name} (${email}). ${message}`;
        window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
      }}
    >
      <label className="block text-sm font-semibold text-cla-navy">
        {labels.name}
        <input name="name" required className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm" />
      </label>
      <label className="block text-sm font-semibold text-cla-navy">
        {labels.email}
        <input name="email" type="email" required className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm" />
      </label>
      <label className="block text-sm font-semibold text-cla-navy">
        {labels.message}
        <textarea name="message" required rows={5} className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm" />
      </label>
      <button type="submit" className="cla-btn cla-btn--gradient mt-2 w-full sm:w-auto">
        {labels.submit}
      </button>
    </form>
  );
}