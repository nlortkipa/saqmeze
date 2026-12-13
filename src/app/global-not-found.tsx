import Link from "next/link";
import { Logo } from "@/components/logo";
import { siteUrl } from "@/lib/site-url";
import { SiteLayout } from "./site-layout";

export { viewport } from "./site-layout";
export const metadata = { title: "404 | saqmeze", metadataBase: siteUrl() };

export default function GlobalNotFound() {
  return (
    <SiteLayout locale="ka">
      <main className="site-width flex min-h-svh flex-col items-center justify-center gap-5 text-center">
        <Logo className="w-40" />
        <h1 className="mt-5 text-3xl font-bold">გვერდი ვერ მოიძებნა</h1>
        <p className="text-muted" lang="en">
          Page not found (404)
        </p>
        <div className="mt-3 flex items-center gap-6">
          <Link href="/" className="primary-button inline-flex">
            მთავარი
          </Link>
          <Link href="/en" lang="en" className="text-link">
            Home in English
          </Link>
        </div>
      </main>
    </SiteLayout>
  );
}
