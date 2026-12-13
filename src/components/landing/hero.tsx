import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ModeSwitch } from "@/components/mode-switch";
import { ServiceSearch } from "@/components/service-search";
import { navigation } from "@/components/site-header";
import { pageUrl, type Locale, type Mode } from "@/lib/locale";
import { workCopy } from "./content";
import "./hero.css";

const copy = {
  ka: {
    hire: ["იპოვე ფრილანსერი", "შენი პროექტისთვის"],
    work: ["შესთავაზე სხვებს", "შენი სერვისი"],
  },
  en: {
    hire: ["Find a freelancer", "for your project"],
    work: ["Sell your services", "on your terms"],
  },
};

export function Hero({ locale, mode }: { locale: Locale; mode: Mode }) {
  const t = copy[locale];
  const headline = t[mode];
  return (
    <section className="hero" aria-labelledby={`${mode}-title`}>
      <div className="hero-content">
        <ModeSwitch locale={locale} mode={mode} />
        <h1 id={`${mode}-title`}>
          {headline[0]} <br />
          {headline[1]}
        </h1>
        {mode === "hire" ? (
          <ServiceSearch locale={locale} />
        ) : (
          <>
            <p>{workCopy[locale].summary}</p>
            <Link
              className="primary-button create-link"
              href={pageUrl(locale, "signup", mode)}
            >
              {navigation[locale].createService}
              <ArrowRight size={19} />
            </Link>
          </>
        )}
      </div>
    </section>
  );
}
