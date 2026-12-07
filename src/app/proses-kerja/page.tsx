import { getLocale } from "@/lib/locale";
import { processSteps } from "@/data/content";
import { PageHero } from "@/components/page-hero";

export default async function ProcessPage() {
  const locale = await getLocale();
  const steps = processSteps[locale];
  const title = locale === "id" ? "Proses Pengembangan yang Jelas & Kolaboratif" : "Clear, Collaborative Process";

  return (
    <>
      <PageHero title={title} eyebrow={locale === "id" ? "Proses Kerja" : "Process"} />
      <section className="mx-auto max-w-3xl px-4 py-16 lg:px-8">
        <ol className="space-y-10" data-count-group>
          {steps.map((step) => (
            <li key={step.n} className="reveal flex gap-6">
              <span
                className="cla-count-up flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-cla-primary/30 bg-white text-lg font-bold text-cla-primary tabular-nums transition-[box-shadow,border-color] duration-700"
                data-count-value={step.n}
              >
                0
              </span>
              <div>
                <h2 className="text-xl font-bold text-cla-navy">{step.title}</h2>
                <p className="mt-2 text-cla-muted">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}