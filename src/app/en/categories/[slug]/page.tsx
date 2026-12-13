import {
  CatalogPage,
  catalogMetadata,
  getCategory,
} from "@/components/catalog/catalog-page";

export { generateStaticParams } from "@/components/catalog/catalog-page";

type Props = PageProps<"/en/categories/[slug]">;

export async function generateMetadata({ params }: Props) {
  return catalogMetadata("en", getCategory((await params).slug));
}

export default async function Category({ params }: Props) {
  return <CatalogPage locale="en" section={getCategory((await params).slug)} />;
}
