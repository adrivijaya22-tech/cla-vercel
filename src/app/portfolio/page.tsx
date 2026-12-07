import Image from "next/image";
import Link from "next/link";
import { getLocale } from "@/lib/locale";
import { projects } from "@/data/content";
import { PageHero } from "@/components/page-hero";
import { CircleArrow } from "@/components/circle-arrow";

export default async function PortfolioPage() {
  const locale = await getLocale();
  const title = locale === "id" ? "Project yang Telah Saya Kerjakan" : "Selected Projects";
  const subtitle =
    locale === "id"
      ? "Cuplikan website dan aplikasi web—termasuk demo yang ditandai jelas."
      : "Website and web app work—including clearly marked demos.";

  return (
    <>
      <PageHero title={title} subtitle={subtitle} eyebrow={locale === "id" ? "Portfolio" : "Portfolio"} />
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {projects.map((project) => (
            <Link key={project.slug} href={`/portfolio/${project.slug}`} className="cla-portfolio-card group">
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <Image src={project.thumb} alt="" fill className="object-cover transition duration-500 group-hover:scale-105" sizes="(max-width:768px) 100vw, 33vw" />
              </div>
              <div className="border border-t-0 border-slate-200 bg-white p-5">
                {project.isSample ? (
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[0.65rem] font-bold uppercase text-amber-800">Demo</span>
                ) : null}
                <h2 className="mt-2 font-bold text-cla-navy group-hover:text-cla-primary">{project[locale].title}</h2>
                <CircleArrow />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}