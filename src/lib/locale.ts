import { cookies } from "next/headers";

export type Locale = "id" | "en";

export const defaultLocale: Locale = "id";

export async function getLocale(): Promise<Locale> {
  const cookie = (await cookies()).get("cla_locale")?.value;

  return cookie === "en" ? "en" : "id";
}