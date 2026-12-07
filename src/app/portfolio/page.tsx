import Image from "next/image";
import Link from "next/link";
import { getLocale } from "@/lib/locale";
import { pageHero, projects } from "@/data/content";
import { PageHero } from "@/components/page-hero";
import { CircleArrow } from "@/components/circle-arrow";

export default async function PortfolioPage() {
  const locale = await getLocale();
  const h = pageHero[locale];

  return (
    <>
      <PageHero
        title={h.portfolioTitle}
        subtitle={h.portfolioSubtitle}
        eyebrow={locale === "id" ? "Portfolio" : "Portfolio"}
        image="/images/cla/Modern Blue UI Dashboard Collage-4.png"
        imageOpacity={0.32}
      >
        {projects.length > 0 ? (
          <p className="mt-6 text-sm font-medium text-cyan-200/90">{h.portfolioCount(projects.length)}</p>
        ) : null}
      </PageHero>
      <section className="bg-slate-50 pb-20 pt-12 lg:pt-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {projects.map((project) => (
            <Link key={project.slug} href={`/portfolio/${project.slug}`} className="cla-portfolio-card group overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <Image
                  src={project.thumb}
                  alt=""
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(max-width:768px) 100vw, 33vw"
                />
              </div>
              <div className="p-5">
                {project.isSample ? (
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[0.65rem] font-bold uppercase text-amber-800">Demo</span>
                ) : null}
                <h2 className="mt-2 font-bold text-cla-navy group-hover:text-cla-primary">{project[locale].title}</h2>
                <p className="mt-2 line-clamp-2 text-sm text-cla-muted">{project[locale].short}</p>
                <div className="mt-4">
                  <CircleArrow />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}