import { Plus } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader, navigation } from "@/components/site-header";
import type { Locale, Mode } from "@/lib/locale";
import { hireCopy, workCopy } from "./content";
import { Hero } from "./hero";
import { Marketplace } from "./marketplace";
import "./landing.css";

export function LandingPage({ locale, mode }: { locale: Locale; mode: Mode }) {
  const hiring = mode === "hire";
  const shared = hireCopy[locale];
  const work = workCopy[locale];
  const t = hiring ? shared : work;
  const nav = navigation[locale];

  return (
    <>
      <SiteHeader locale={locale} page="home" mode={mode} />
      <main id={`${mode}-home`}>
        <Hero locale={locale} mode={mode} />
        {hiring && <Marketplace locale={locale} />}
        <section
          id={`${mode}-how`}
          className="site-width how-it-works"
          aria-labelledby={`${mode}-how-title`}
        >
          <h2 id={`${mode}-how-title`}>{nav.how}</h2>
          <ol>
            {t.steps.map(([title, body], index) => (
              <li key={title}>
                <span aria-hidden="true">{index + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </section>
        <section
          className="site-width questions"
          aria-labelledby={`${mode}-faq-title`}
        >
          <h2 id={`${mode}-faq-title`}>{shared.faq}</h2>
          <div>
            {t.questions.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <Plus size={21} />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter locale={locale} mode={mode} />
    </>
  );
}
