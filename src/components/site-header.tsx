import { Check, ChevronDown, Globe } from "lucide-react";
import Link from "next/link";
import { Dropdown } from "@/components/dropdown";
import { HeaderFrame } from "./header-frame";
import { Logo } from "@/components/logo";
import {
  pageUrl,
  searchUrl,
  type Locale,
  type Mode,
  type Page,
} from "@/lib/locale";

export const navigation = {
  ka: {
    skip: "გადასვლა მთავარ შინაარსზე",
    nav: "მთავარი მენიუ",
    categories: "კატეგორიები",
    createService: "სერვისის დამატება",
    how: "როგორ მუშაობს",
    freelancer: "გახდი ფრილანსერი",
    client: "იპოვე ფრილანსერი",
    code: "ქარ",
    language: "ენის შეცვლა",
    login: "შესვლა",
    signup: "რეგისტრაცია",
  },
  en: {
    skip: "Skip to content",
    nav: "Main menu",
    categories: "Categories",
    createService: "Create a service",
    how: "How it works",
    freelancer: "Become a freelancer",
    client: "Find a freelancer",
    code: "EN",
    language: "Change language",
    login: "Log in",
    signup: "Sign up",
  },
};

type HeaderProps = { locale: Locale; page: Page; mode: Mode; query?: string };

function LanguagePicker({ locale, page, mode, query }: HeaderProps) {
  const t = navigation[locale];
  return (
    <Dropdown
      label={`${t.code}, ${t.language}`}
      trigger={
        <>
          <Globe size={18} />
          {t.code}
          <ChevronDown className="hidden sm:block" size={15} />
        </>
      }
    >
      {(["ka", "en"] as const).map((language) => (
        <Link
          key={language}
          href={
            page === "search"
              ? searchUrl(language, query ?? "")
              : pageUrl(language, page, mode)
          }
          hrefLang={language}
          lang={language}
          aria-current={language === locale ? "page" : undefined}
        >
          {language === "ka" ? "ქართული" : "English"}
          {language === locale && <Check size={17} />}
        </Link>
      ))}
    </Dropdown>
  );
}

export function SiteHeader({ locale, page, mode, query }: HeaderProps) {
  const t = navigation[locale];
  const showNavigation =
    page !== "login" && page !== "signup" && page !== "forgot-password";
  const signup = pageUrl(locale, "signup", mode);

  return (
    <HeaderFrame>
      <a href={`#${mode}-${page}`} className="skip-link">
        {t.skip}
      </a>
      <Link href={pageUrl(locale, "home", mode)} className="shrink-0">
        <Logo className="site-logo" />
      </Link>
      <div className="ml-auto flex items-center gap-3 sm:gap-4 xl:gap-6">
        <LanguagePicker locale={locale} page={page} mode={mode} query={query} />
        {showNavigation && (
          <>
            <span
              aria-hidden="true"
              className="hidden h-5 w-px bg-line sm:block"
            />
            <Link className="login-link" href={pageUrl(locale, "login", mode)}>
              {t.login}
            </Link>
            <Link className="primary-button" href={signup}>
              {t.signup}
            </Link>
          </>
        )}
      </div>
    </HeaderFrame>
  );
}
