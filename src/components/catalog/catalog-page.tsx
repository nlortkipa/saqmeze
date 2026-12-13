import { ChevronRight, SearchX } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceSearch } from "@/components/service-search";
import { SiteFooter } from "@/components/site-footer";
import { navigation, SiteHeader } from "@/components/site-header";
import { pageUrl, type Locale } from "@/lib/locale";
import {
  categories,
  categoryIds,
  findServices,
  isCategory,
  services,
  type CategoryId,
} from "@/lib/services";
import { CategoryList } from "./category-list";
import { ServiceGrid } from "./service-grid";
import "./catalog.css";

const copy = {
  ka: {
    home: "მთავარი",
    breadcrumb: "გვერდის მდებარეობა",
    services: "ყველა სერვისი",
    search: "ძიების შედეგები",
    empty: "სერვისი ვერ მოიძებნა",
    retry: "სცადე სხვა სიტყვა ან დაათვალიერე ყველა სერვისი.",
    loading: "იტვირთება სერვისები…",
    scripts:
      "ძიების შედეგების სანახავად ჩართე JavaScript ან დაათვალიერე ყველა სერვისი.",
  },
  en: {
    home: "Home",
    breadcrumb: "Breadcrumb",
    services: "All services",
    search: "Search results",
    empty: "No services found",
    retry: "Try another search or browse all services.",
    loading: "Loading services…",
    scripts: "Enable JavaScript to see search results or browse all services.",
  },
};

type CatalogSection = "categories" | "services" | "search" | CategoryId;

function catalogInfo(locale: Locale, section: CatalogSection) {
  if (section === "categories")
    return { page: section, title: navigation[locale].categories };
  if (section === "services" || section === "search")
    return { page: section, title: copy[locale][section] };
  return {
    page: `categories/${section}` as const,
    title: categories[section][locale],
  };
}

export function catalogMetadata(
  locale: Locale,
  section: CatalogSection,
): Metadata {
  const { page, title } = catalogInfo(locale, section);
  if (section === "search") return { title, robots: { index: false } };
  const ka = pageUrl("ka", page);
  return {
    title,
    alternates: {
      canonical: pageUrl(locale, page),
      languages: { ka, en: pageUrl("en", page), "x-default": ka },
    },
  };
}

export function generateStaticParams() {
  return categoryIds.map((slug) => ({ slug }));
}

export function getCategory(slug: string) {
  if (!isCategory(slug)) notFound();
  return slug;
}

type CatalogProps = { locale: Locale; section: CatalogSection; query?: string };

export function CatalogPage({ locale, section, query = "" }: CatalogProps) {
  const t = copy[locale];
  const { page, title } = catalogInfo(locale, section);
  const category = isCategory(section);
  const items =
    section === "search"
      ? findServices(query)
      : category
        ? services.filter((item) => item.category === section)
        : services;
  return (
    <>
      <SiteHeader page={page} mode="hire" locale={locale} query={query} />
      <main id={`hire-${page}`} className="site-width catalog-page">
        <nav className="breadcrumb" aria-label={t.breadcrumb}>
          <Link href={pageUrl(locale)}>{t.home}</Link>
          <ChevronRight size={15} />
          {category && (
            <>
              <Link href={pageUrl(locale, "categories")}>
                {navigation[locale].categories}
              </Link>
              <ChevronRight size={15} />
            </>
          )}
          <span aria-current="page">{title}</span>
        </nav>
        <div className="catalog-heading">
          <h1>{title}</h1>
          <ServiceSearch locale={locale} query={query} />
        </div>
        {section === "categories" ? (
          <CategoryList locale={locale} />
        ) : items.length === 0 ? (
          <section className="catalog-empty">
            <SearchX size={36} />
            <h2>{t.empty}</h2>
            <p>{t.retry}</p>
            <Link className="text-link" href={pageUrl(locale, "services")}>
              {t.services}
            </Link>
          </section>
        ) : (
          <ServiceGrid key={query} locale={locale} items={items} />
        )}
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}

type SearchProps = {
  locale: Locale;
  searchParams: Promise<{ q?: string | string[] }>;
};

export async function SearchResults({ locale, searchParams }: SearchProps) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.trim().slice(0, 100) ?? "";
  return <CatalogPage locale={locale} section="search" query={query} />;
}

export function CatalogLoading({
  locale,
  page,
}: {
  locale: Locale;
  page: "categories" | "search";
}) {
  return (
    <>
      <SiteHeader locale={locale} mode="hire" page={page} />
      <main id={`hire-${page}`} className="site-width catalog-page">
        <div
          className="catalog-placeholder h-5 w-44 rounded-md bg-slate-100"
          aria-hidden="true"
        />
        <div className="catalog-heading">
          <h1>
            {page === "search"
              ? copy[locale].search
              : navigation[locale].categories}
          </h1>
          <div
            className="catalog-placeholder service-search h-14"
            aria-hidden="true"
          />
        </div>
        {page === "search" && (
          <noscript>
            <p className="mb-4 text-muted">{copy[locale].scripts}</p>
            <Link className="text-link" href={pageUrl(locale, "services")}>
              {copy[locale].services}
            </Link>
          </noscript>
        )}
        <p role="status" className="catalog-placeholder sr-only">
          {copy[locale].loading}
        </p>
        <div className="catalog-placeholder" aria-hidden="true">
          <div className="service-toolbar">
            <div className="h-11 w-24 rounded-xl bg-slate-100" />
          </div>
          <div className="service-list catalog-results">
            {[0, 1, 2].map((id) => (
              <div
                className="aspect-[1.51] rounded-2xl bg-slate-100"
                key={id}
              />
            ))}
          </div>
        </div>
      </main>
    </>
  );
}

export function MissingCategory({ locale }: { locale: Locale }) {
  return (
    <>
      <SiteHeader locale={locale} mode="hire" page="categories" />
      <main
        id="hire-categories"
        className="site-width catalog-page grid place-content-center justify-items-center gap-6 text-center"
      >
        <h1 className="text-3xl font-bold">
          {locale === "ka" ? "კატეგორია ვერ მოიძებნა" : "Category not found"}
        </h1>
        <Link
          className="primary-button inline-flex"
          href={pageUrl(locale, "categories")}
        >
          {navigation[locale].categories}
        </Link>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
