import {
  CatalogPage,
  catalogMetadata,
} from "@/components/catalog/catalog-page";

export const metadata = catalogMetadata("en", "services");

export default function Page() {
  return <CatalogPage locale="en" section="services" />;
}
