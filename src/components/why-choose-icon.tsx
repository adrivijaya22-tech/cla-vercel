function slugify(name: string): string {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "-");
}

const paths = {
  custom:
    "M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4",
  design: "M4 5a2 2 0 012-2h12a2 2 0 012 2v2H4V5zm0 4h16v2H4V9zm2 4h12l-1 8H7l-1-8z",
  performance: "M13 10V3L4 14h7v7l9-11h-7z",
  communication:
    "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
  default:
    "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
};

function iconPath(name: string): string {
  const slug = slugify(name);
  if (slug.includes("solusi") || slug.includes("disesuaikan") || slug.includes("custom") || slug.includes("tailored")) {
    return paths.custom;
  }
  if (slug.includes("desain") || slug.includes("modern") || slug.includes("design")) {
    return paths.design;
  }
  if (slug.includes("performa") || slug.includes("optimal") || slug.includes("speed") || slug.includes("solid")) {
    return paths.performance;
  }
  if (slug.includes("komunikasi") || slug.includes("langsung") || slug.includes("communication") || slug.includes("direct")) {
    return paths.communication;
  }
  return paths.default;
}

export function WhyChooseIcon({ name, className }: { name: string; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d={iconPath(name)} />
    </svg>
  );
}