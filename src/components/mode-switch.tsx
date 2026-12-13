import { BriefcaseBusiness, UsersRound } from "lucide-react";
import Link from "next/link";
import { pageUrl, type Locale, type Mode } from "@/lib/locale";

const copy = {
  ka: { label: "მიზანი", hire: "დაქირავება", work: "მუშაობა" },
  en: { label: "I want to", hire: "Hire", work: "Work" },
};

export function ModeSwitch({ locale, mode }: { locale: Locale; mode: Mode }) {
  const t = copy[locale];
  return (
    <nav aria-label={t.label} className="mode-switch">
      {(["hire", "work"] as const).map((choice) => (
        <Link
          key={choice}
          aria-current={choice === mode ? "page" : undefined}
          href={pageUrl(locale, "home", choice)}
          scroll={false}
        >
          {choice === "hire" ? (
            <UsersRound size={17} />
          ) : (
            <BriefcaseBusiness size={17} />
          )}
          {t[choice]}
        </Link>
      ))}
    </nav>
  );
}
