const icons: Record<string, string> = {
  "company-profile": "M4 5a2 2 0 012-2h12a2 2 0 012 2v14H4V5zm4 8h8M8 9h8",
  "landing-page": "M4 6h16M4 12h10M4 18h6",
  "custom-web-app": "M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M3 11v6a2 2 0 002 2h14",
  "website-maintenance": "M14.7 6.3a1 1 0 000 1.4l-6 6a1 1 0 11-1.4-1.4l6-6a1 1 0 011.4 0zm2.8-2.8a8 8 0 11-11.3 11.3 8 8 0 0111.3-11.3z",
  default: "M12 6v12m6-6H6",
};

function pathForSlug(slug: string): string {
  const s = slug.toLowerCase();
  if (s.includes("company") || s.includes("profile")) return icons["company-profile"];
  if (s.includes("landing")) return icons["landing-page"];
  if (s.includes("custom") || s.includes("application")) return icons["custom-web-app"];
  if (s.includes("maintenance")) return icons["website-maintenance"];
  return icons.default;
}

export function ServiceIcon({ slug, className = "h-6 w-6" }: { slug: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d={pathForSlug(slug)} />
    </svg>
  );
}