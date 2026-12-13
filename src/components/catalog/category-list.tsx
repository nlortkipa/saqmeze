import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { pageUrl, type Locale } from "@/lib/locale";
import { categories, categoryIds } from "@/lib/services";
import "./listings.css";

export function CategoryList({
  locale,
  popular = false,
}: {
  locale: Locale;
  popular?: boolean;
}) {
  const ids = popular ? categoryIds.slice(0, 6) : categoryIds;
  return (
    <ul className={popular ? "category-list" : "category-list category-index"}>
      {ids.map((id) => (
        <li key={id}>
          <Link
            className={`category category-${id}`}
            href={pageUrl(locale, `categories/${id}`)}
          >
            <Image
              src={`/images/categories/${id}.webp`}
              alt=""
              width={100}
              height={100}
              unoptimized
            />
            {categories[id][locale]}
            {!popular && <ArrowUpRight size={20} />}
          </Link>
        </li>
      ))}
    </ul>
  );
}
