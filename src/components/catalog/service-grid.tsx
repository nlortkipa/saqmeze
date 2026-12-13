"use client";

import { ArrowUpRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import { useId, useState } from "react";
import type { Locale } from "@/lib/locale";
import { servicePrice, deliveryTime, type Service } from "@/lib/services";
import { DetailDialog } from "./detail-dialog";
import "./listings.css";

const copy = {
  ka: {
    sort: "დალაგება",
    default: "რეკომენდებული",
    price: "ფასის ზრდით",
    days: "უმოკლესი ვადით",
  },
  en: {
    sort: "Sort by",
    default: "Recommended",
    price: "Lowest price",
    days: "Fastest delivery",
  },
};

type ServiceGridProps = {
  locale: Locale;
  items: readonly Service[];
  featured?: boolean;
};

export function ServiceGrid({
  locale,
  items,
  featured = false,
}: ServiceGridProps) {
  const t = copy[locale];
  const listId = useId();
  const [selected, setSelected] = useState<Service | null>(null);
  const [sort, setSort] = useState("default");
  const ordered =
    sort === "price" || sort === "days"
      ? [...items].sort((a, b) => a[sort] - b[sort])
      : items;

  return (
    <>
      {!featured && (
        <div className="service-toolbar">
          <p>
            {items.length}{" "}
            {locale === "ka"
              ? "სერვისი"
              : items.length === 1
                ? "service"
                : "services"}
          </p>
          {items.length > 1 && (
            <label>
              <span className="sr-only">{t.sort}</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
              >
                <option value="default">{t.default}</option>
                <option value="price">{t.price}</option>
                <option value="days">{t.days}</option>
              </select>
              <ChevronDown size={17} />
            </label>
          )}
        </div>
      )}
      <ul
        className={featured ? "service-list" : "service-list catalog-results"}
      >
        {ordered.map((service, index) => (
          <li key={service.id} className="service-card">
            <Image
              src={`/images/services/${service.id}.webp`}
              alt=""
              width={508}
              height={337}
              loading={!featured && index < 3 ? "eager" : "lazy"}
              unoptimized
            />
            <button
              className="service-title"
              type="button"
              aria-haspopup="dialog"
              aria-describedby={`${listId}-${service.id}`}
              onClick={() => setSelected(service)}
            >
              {service.title[locale]}
              <ArrowUpRight size={19} />
            </button>
            {items.length === 1 && (
              <span className="service-description">
                {service.description[locale]}
              </span>
            )}
            <span className="service-info" id={`${listId}-${service.id}`}>
              <span>
                {service.freelancer[locale]} ·{" "}
                {deliveryTime(locale, service.days)}
              </span>
              <strong>{servicePrice(locale, service.price)}</strong>
            </span>
          </li>
        ))}
      </ul>
      <DetailDialog
        locale={locale}
        service={selected}
        onDismiss={() => setSelected(null)}
      />
    </>
  );
}
