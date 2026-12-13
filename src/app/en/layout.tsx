import { SiteLayout, siteMetadata } from "../site-layout";

export { viewport } from "../site-layout";
export const metadata = siteMetadata("en");

export default function RootLayout({ children }: LayoutProps<"/en">) {
  return <SiteLayout locale="en">{children}</SiteLayout>;
}
