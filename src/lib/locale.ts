export type Locale = "ka" | "en";
export type Mode = "hire" | "work";
export type AccountPage = "login" | "signup" | "forgot-password";
export type CatalogPage =
  "services" | "search" | "categories" | `categories/${string}`;
export type Page = "home" | AccountPage | CatalogPage;

export function pageUrl(
  locale: Locale,
  page: Page = "home",
  mode: Mode = "hire",
) {
  const prefix = locale === "en" ? "/en" : "";
  const section = mode === "work" ? "/work" : "";
  const path = page === "home" ? "" : `/${page}`;
  return prefix + section + path || "/";
}

export function searchUrl(locale: Locale, query: string) {
  const path = pageUrl(locale, "search");
  return query ? path + "?" + new URLSearchParams({ q: query }) : path;
}
