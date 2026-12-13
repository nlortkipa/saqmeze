import { SiteLayout, siteMetadata } from "../site-layout";

export { viewport } from "../site-layout";
export const metadata = siteMetadata("ka");

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <SiteLayout locale="ka">{children}</SiteLayout>;
}
