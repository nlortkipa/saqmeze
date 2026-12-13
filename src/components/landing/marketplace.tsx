import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CategoryList } from "@/components/catalog/category-list";
import { ServiceGrid } from "@/components/catalog/service-grid";
import { navigation } from "@/components/site-header";
import { pageUrl, type Locale } from "@/lib/locale";
import { services } from "@/lib/services";

const copy = {
  ka: {
    popular: "პოპულარული კატეგორიები",
    more: "ყველას ნახვა",
    featured: "რჩეული სერვისები",
  },
  en: {
    popular: "Popular categories",
    more: "View all",
    featured: "Featured services",
  },
};

export function Marketplace({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <>
      <section
        className="site-width market-section"
        aria-labelledby="category-title"
      >
        <div className="section-heading">
          <h2 id="category-title">
            <span className="hidden min-[37.5rem]:inline">{t.popular}</span>
            <span className="min-[37.5rem]:hidden">
              {navigation[locale].categories}
            </span>
          </h2>
          <Link className="section-action" href={pageUrl(locale, "categories")}>
            {t.more}
            <ArrowRight size={18} />
          </Link>
        </div>
        <CategoryList locale={locale} popular />
      </section>
      <section
        className="site-width market-section"
        aria-labelledby="service-title"
      >
        <div className="section-heading">
          <h2 id="service-title">{t.featured}</h2>
          <Link className="section-action" href={pageUrl(locale, "services")}>
            {t.more}
            <ArrowRight size={18} />
          </Link>
        </div>
        <ServiceGrid locale={locale} items={services.slice(0, 4)} featured />
      </section>
    </>
  );
}
