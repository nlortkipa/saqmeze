import { Search } from "lucide-react";
import Form from "next/form";
import { pageUrl, type Locale } from "@/lib/locale";
import "./service-search.css";

const copy = {
  ka: { prompt: "რა სერვისს ეძებ?", submit: "ძებნა" },
  en: { prompt: "What do you need?", submit: "Search" },
};

export function ServiceSearch({
  locale,
  query = "",
}: {
  locale: Locale;
  query?: string;
}) {
  const t = copy[locale];
  return (
    <Form
      className="service-search"
      action={pageUrl(locale, "search")}
      role="search"
    >
      <Search size={22} aria-hidden="true" />
      <input
        key={query}
        type="search"
        name="q"
        aria-label={t.prompt}
        placeholder={t.prompt}
        defaultValue={query}
        maxLength={100}
        enterKeyHint="search"
      />
      <button type="submit" className="primary-button">
        {t.submit}
      </button>
    </Form>
  );
}
