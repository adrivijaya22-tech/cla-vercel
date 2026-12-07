"use client";

import type { Locale } from "@/lib/locale";

export function ContactForm({ locale, whatsapp }: { locale: Locale; whatsapp: string }) {
  const labels =
    locale === "id"
      ? { name: "Nama", email: "Email", message: "Pesan", submit: "Kirim via WhatsApp" }
      : { name: "Name", email: "Email", message: "Message", submit: "Send via WhatsApp" };

  return (
    <form
      className="reveal rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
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
      <label className="block text-sm font-medium text-cla-navy">
        {labels.name}
        <input name="name" required className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
      </label>
      <label className="mt-4 block text-sm font-medium text-cla-navy">
        {labels.email}
        <input name="email" type="email" required className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
      </label>
      <label className="mt-4 block text-sm font-medium text-cla-navy">
        {labels.message}
        <textarea name="message" required rows={5} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2" />
      </label>
      <button type="submit" className="cla-btn cla-btn--gradient mt-6 w-full sm:w-auto">
        {labels.submit}
      </button>
    </form>
  );
}