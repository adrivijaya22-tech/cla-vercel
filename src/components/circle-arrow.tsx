import Link from "next/link";

export function CircleArrow({ href, label }: { href?: string; label?: string }) {
  const inner = (
    <span className="cla-circle-arrow cla-circle-arrow--md cla-circle-arrow--outline">
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
        <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );

  if (href) {
    return (
      <Link href={href} aria-label={label} className="mt-6 self-end">
        {inner}
      </Link>
    );
  }

  return inner;
}