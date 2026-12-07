import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLocale } from "@/lib/locale";
import { projects } from "@/data/content";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({ params }: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const locale = await getLocale();
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();
  const p = project[locale];

  return (
    <>
      <section className="bg-cla-navy pt-24 text-white lg:pt-28">
        <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wide text-cyan-300">{project.category[locale]}</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold md:text-4xl">{p.title}</h1>
          <p className="mt-4 max-w-2xl text-white/80">{p.short}</p>
          {project.demoUrl ? (
            <a href={project.demoUrl} className="cla-btn cla-btn--gradient mt-8" target="_blank" rel="noopener noreferrer">
              {locale === "id" ? "Lihat demo live" : "View live demo"}
            </a>
          ) : null}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
          <Image src={project.thumb} alt="" width={1200} height={675} className="h-auto w-full object-cover" priority />
        </div>
        <p className="mt-10 max-w-3xl leading-relaxed text-cla-muted">{p.overview}</p>
        {project.gallery.length > 0 ? (
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.gallery.map((img) => (
              <div key={img.src} className="overflow-hidden rounded-xl border border-slate-200">
                <Image src={img.src} alt={img.alt} width={600} height={400} className="h-auto w-full object-cover" />
              </div>
            ))}
          </div>
        ) : null}
        <Link href="/portfolio" className="mt-12 inline-flex font-semibold text-cla-primary hover:underline">
          ← {locale === "id" ? "Kembali ke portfolio" : "Back to portfolio"}
        </Link>
      </section>
    </>
  );
}