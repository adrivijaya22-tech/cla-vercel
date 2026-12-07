import Image from "next/image";
import Link from "next/link";
import { getLocale } from "@/lib/locale";
import { about } from "@/data/content";
import { PageHero } from "@/components/page-hero";

export default async function AboutPage() {
  const locale = await getLocale();
  const a = about[locale];
  const eyebrow = locale === "id" ? "Tentang" : "About";

  return (
    <>
      <PageHero title={a.headline} subtitle={a.bio} eyebrow={eyebrow} />
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 lg:grid-cols-2 lg:px-8">
          <div className="reveal">
            <h2 className="text-2xl font-bold text-cla-navy">{locale === "id" ? "Misi" : "Mission"}</h2>
            <p className="mt-4 leading-relaxed text-cla-muted">{a.mission}</p>
            <Link href="/kontak" className="cla-btn cla-btn--gradient mt-10">
              {locale === "id" ? "Mari berkolaborasi" : "Let's collaborate"}
            </Link>
          </div>
          <MotionRevealImage />
        </div>
      </section>
      <section className="border-t border-slate-200 bg-slate-50 py-16">
        <MotionValues values={a.values} title={locale === "id" ? "Nilai & prinsip" : "Values"} />
      </section>
    </>
  );
}

function MotionRevealImage() {
  return (
    <div className="reveal overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
      <Image src="/images/cla/about-workspace.webp" alt="" width={800} height={600} className="h-auto w-full object-cover" />
    </div>
  );
}

function MotionValues({ values, title }: { values: { title: string; desc: string }[]; title: string }) {
  return (
    <div className="mx-auto max-w-7xl px-4 lg:px-8">
      <h2 className="reveal text-center text-3xl font-bold text-cla-navy">{title}</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {values.map((v) => (
          <article key={v.title} className="cla-service-card reveal text-center">
            <h3 className="font-bold text-cla-navy">{v.title}</h3>
            <p className="mt-2 text-sm text-cla-muted">{v.desc}</p>
          </article>
        ))}
      </div>
    </div>
  );
}