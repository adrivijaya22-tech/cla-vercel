import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { getLocale } from "@/lib/locale";
import { SiteShell } from "@/components/site-shell";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://cla.deardale.web.id"),
  title: {
    default: "CLA Web Developer",
    template: "%s — CLA Web Developer",
  },
  description:
    "Layanan pengembangan website dan aplikasi web profesional oleh CLA Web Developer.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "CLA Web Developer",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-icon.svg", type: "image/svg+xml" }],
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();

  return (
    <html lang={locale} className={`${plusJakarta.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <SiteShell locale={locale}>{children}</SiteShell>
      </body>
    </html>
  );
}