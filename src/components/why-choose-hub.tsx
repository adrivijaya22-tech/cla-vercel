import { WhyChooseIcon } from "@/components/why-choose-icon";

const slots = ["top", "right", "bottom", "left"] as const;

export function WhyChooseHub({ items }: { items: { title: string; desc: string }[] }) {
  return (
    <div className="cla-why-hub reveal mt-8 lg:mt-10">
      <div className="cla-why-hub__ring" aria-hidden />
      <div className="cla-why-hub__core">
        <span className="cla-why-hub__core-icon" aria-hidden>
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
            <path d="M12 3l1.9 5.8H20l-4.8 3.5 1.8 5.7L12 14.8 7 17.9l1.8-5.7L4 8.8h6.1L12 3z" strokeLinejoin="round" />
          </svg>
        </span>
        <p className="mt-1 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-cla-navy">CLA Web</p>
      </div>

      {items.map((item, index) => {
        const slot = slots[index % 4];
        return (
          <article key={item.title} className={`cla-why-hub__node cla-why-hub__node--${slot}`}>
            <div className="cla-why-pill">
              <span className="cla-why-pill__icon shrink-0">
                <WhyChooseIcon name={item.title} className="h-5 w-5" />
              </span>
              <div className="cla-why-pill__text min-w-0">
                <h3 className="text-xs font-bold leading-snug text-cla-navy sm:text-sm">{item.title}</h3>
                <p className="mt-0.5 line-clamp-2 text-[0.7rem] leading-snug text-cla-muted sm:text-xs">{item.desc}</p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}