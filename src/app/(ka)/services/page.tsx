import {
  CatalogPage,
  catalogMetadata,
} from "@/components/catalog/catalog-page";

export const metadata = catalogMetadata("ka", "services");

export default function Page() {
  return <CatalogPage locale="ka" section="services" />;
}
