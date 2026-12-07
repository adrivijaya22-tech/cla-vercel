import Image from "next/image";
import Link from "next/link";
import { getLocale } from "@/lib/locale";
import { about, aboutExperiences, aboutSkills } from "@/data/content";
import { PageHero } from "@/components/page-hero";

export default async function AboutPage() {
  const locale = await getLocale();
  const a = about[locale];
  const eyebrow = locale === "id" ? "Tentang" : "About";
  const experiences = [...aboutExperiences].sort((x, y) => x.sort - y.sort);

  return (
    <>
      <PageHero
        title={a.headline}
        subtitle={a.bio}
        eyebrow={eyebrow}
        image="/images/cla/Blue-Lit Modern Coding Workspace-2.png"
        imageOpacity={0.32}
      />
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="reveal order-2 lg:order-1">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cla-primary">{eyebrow}</p>
            <p className="mt-5 leading-relaxed text-cla-muted">{a.bio}</p>
            <h2 className="mt-10 text-2xl font-bold text-cla-navy">{locale === "id" ? "Misi" : "Mission"}</h2>
            <p className="mt-4 leading-relaxed text-cla-muted">{a.mission}</p>
            <Link href="/kontak" className="cla-btn cla-btn--gradient mt-10">
              {locale === "id" ? "Mari berkolaborasi" : "Let's collaborate"}
            </Link>
          </div>
          <div className="order-1 lg:order-2">
            <div className="reveal overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
              <Image
                src="/images/cla/about-workspace.webp"
                alt=""
                width={800}
                height={600}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-16 lg:py-20">
        <MotionValues values={a.values} title={locale === "id" ? "Nilai & prinsip" : "Values"} />
      </section>

      {aboutSkills.length > 0 ? (
        <section className="bg-white py-16">
          <div className="mx-auto max-w-5xl px-4 text-center lg:px-8">
            <h2 className="text-2xl font-bold text-cla-navy md:text-3xl">
              {locale === "id" ? "Keahlian" : "Skills"}
            </h2>
            <ul className="mt-8 flex flex-wrap justify-center gap-2">
              {aboutSkills.map((skill) => (
                <li key={skill.name} className="cla-tech-pill">
                  {skill.name}
                  {skill.level ? ` · ${skill.level[locale]}` : ""}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {experiences.length > 0 ? (
        <section className="border-t border-slate-200 bg-slate-50 py-16">
          <div className="mx-auto max-w-3xl px-4 lg:px-8">
            <h2 className="text-2xl font-bold text-cla-navy">{locale === "id" ? "Perjalanan" : "Journey"}</h2>
            <ol className="cla-process-timeline mt-10">
              {experiences.map((experience, index) => {
                const e = experience[locale];
                return (
                  <li key={`${e.title}-${index}`} className="cla-process-timeline__item reveal">
                    <div className="cla-process-timeline__marker">
                      <span className="cla-process-timeline__number">{index + 1}</span>
                    </div>
                    <article className="cla-process-timeline__card">
                      <h3 className="font-bold text-cla-navy">{e.title}</h3>
                      {e.period ? (
                        <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-cla-primary">{e.period}</p>
                      ) : null}
                      <p className="mt-3 text-sm leading-relaxed text-cla-muted">{e.description}</p>
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      ) : null}
    </>
  );
}

function MotionValues({ values, title }: { values: { title: string; desc: string }[]; title: string }) {
  return (
    <div className="mx-auto max-w-7xl px-4 lg:px-8">
      <h2 className="reveal text-center text-3xl font-bold text-cla-navy">{title}</h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {values.map((v) => (
          <article key={v.title} className="cla-service-card reveal text-center">
            <span className="cla-value-icon mx-auto flex h-9 w-9 items-center justify-center rounded-full border border-cla-primary/20 text-cla-primary">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <path d="M5 13l4 4L19 7" />
              </svg>
            </span>
            <h3 className="mt-5 font-bold text-cla-navy">{v.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-cla-muted">{v.desc}</p>
          </article>
        ))}
      </div>
    </div>
  );
}