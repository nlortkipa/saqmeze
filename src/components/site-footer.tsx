import Link from "next/link";
import { Logo } from "./logo";
import { navigation } from "./site-header";
import { pageUrl, type Locale, type Mode } from "@/lib/locale";

export function SiteFooter({
  locale,
  mode = "hire",
}: {
  locale: Locale;
  mode?: Mode;
}) {
  const nav = navigation[locale];
  const home = pageUrl(locale, "home", mode);
  return (
    <footer className="site-width site-footer">
      <Link href={home}>
        <Logo className="w-32" />
      </Link>
      <nav aria-label={locale === "ka" ? "ქვედა მენიუ" : "Footer"}>
        <Link href={pageUrl(locale, "categories")}>{nav.categories}</Link>
        <Link href={`${home}#${mode}-how`}>{nav.how}</Link>
        <Link href={pageUrl(locale, "login", mode)}>{nav.login}</Link>
        <Link href={pageUrl(locale, "signup", mode)}>{nav.signup}</Link>
      </nav>
    </footer>
  );
}
