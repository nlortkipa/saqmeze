import {
  SearchResults,
  catalogMetadata,
} from "@/components/catalog/catalog-page";

export const metadata = catalogMetadata("ka", "search");

export default function Search({ searchParams }: PageProps<"/search">) {
  return <SearchResults locale="ka" searchParams={searchParams} />;
}
