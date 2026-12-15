export const SITE_THEMES = ["light", "dark"] as const;
export type SiteTheme = (typeof SITE_THEMES)[number];
export const DEFAULT_SITE_THEME: SiteTheme = "dark";

export function isSiteTheme(value: unknown): value is SiteTheme {
  return value === "light" || value === "dark";
}
