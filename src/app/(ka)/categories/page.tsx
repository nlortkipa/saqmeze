import {
  CatalogPage,
  catalogMetadata,
} from "@/components/catalog/catalog-page";

export const metadata = catalogMetadata("ka", "categories");

export default function Page() {
  return <CatalogPage locale="ka" section="categories" />;
}
