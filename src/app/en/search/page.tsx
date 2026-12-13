import {
  SearchResults,
  catalogMetadata,
} from "@/components/catalog/catalog-page";

export const metadata = catalogMetadata("en", "search");

export default function Search({ searchParams }: PageProps<"/en/search">) {
  return <SearchResults locale="en" searchParams={searchParams} />;
}
