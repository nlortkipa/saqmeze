import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, navigation } from "@/components/site-header";
import {
  pageUrl,
  type AccountPage,
  type Locale,
  type Mode,
} from "@/lib/locale";
import { AccountForm } from "./account-form";
import "./account.css";

const copy = {
  ka: {
    login: "ანგარიშზე შესვლა",
    signup: "შექმენი ანგარიში",
    "forgot-password": "პაროლის აღდგენა",
    recovery: "მიუთითე შენი ანგარიშის ელფოსტა პაროლის აღსადგენად.",
    newHere: "არ გაქვს ანგარიში?",
    member: "უკვე გაქვს ანგარიში?",
    back: "შესვლაზე დაბრუნება",
  },
  en: {
    login: "Welcome back",
    signup: "Create an account",
    "forgot-password": "Reset your password",
    recovery:
      "Enter the email address you use for saqmeze to reset your password.",
    newHere: "Don’t have an account?",
    member: "Already have an account?",
    back: "Back to log in",
  },
};

export function accountMetadata(locale: Locale, page: AccountPage): Metadata {
  return {
    title:
      page === "forgot-password"
        ? copy[locale][page]
        : navigation[locale][page],
    robots: { index: false },
  };
}

export function Account({
  locale,
  page,
  mode,
}: {
  locale: Locale;
  page: AccountPage;
  mode: Mode;
}) {
  const t = copy[locale];
  const alternate = page === "login" ? "signup" : "login";

  return (
    <>
      <SiteHeader locale={locale} page={page} mode={mode} />
      <main id={`${mode}-${page}`} className="site-width account-layout">
        <div className="account-content">
          <h1>{t[page]}</h1>
          {page === "forgot-password" && (
            <p className="mt-4 text-muted">{t.recovery}</p>
          )}
          <AccountForm locale={locale} page={page} mode={mode} />
          <p className="mt-7 text-center text-[0.95rem] text-muted">
            {page === "forgot-password" ? (
              <Link
                className="text-link inline-flex items-center gap-2"
                href={pageUrl(locale, "login", mode)}
              >
                <ArrowLeft size={17} />
                {t.back}
              </Link>
            ) : (
              <>
                {page === "login" ? t.newHere : t.member}{" "}
                <Link
                  className="text-link"
                  href={pageUrl(locale, alternate, mode)}
                >
                  {navigation[locale][alternate]}
                </Link>
              </>
            )}
          </p>
        </div>
        <div className="account-photo" aria-hidden="true" />
      </main>
    </>
  );
}
